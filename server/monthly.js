const { Subscribers } = require('./subscribers');
const { periodFor, refreshEdition } = require('./monthly-data');
const { readContent, createPdf } = require('./newsletter');
const { createSubscriptionRoutes } = require('./subscription-routes');

const ONE_MINUTE = 60 * 1000;
const ONE_HOUR = 60 * ONE_MINUTE;

function validateWebsiteUrl(baseUrl) {
  const website = new URL(baseUrl);
  const isLocal = ['localhost', '127.0.0.1'].includes(website.hostname);
  if (website.protocol !== 'https:' && !isLocal) {
    throw new Error('PUBLIC_URL_REQUIRES_HTTPS');
  }
  if (
    website.pathname !== '/' ||
    website.search ||
    website.hash ||
    website.username ||
    website.password
  ) {
    throw new Error('PUBLIC_URL_MUST_BE_ORIGIN');
  }
  return website;
}

function describeDataChange(edition, previousEdition) {
  if (!previousEdition) {
    return 'First refreshed edition. Annual figures may be unchanged next month; publication years are shown.';
  }
  if (previousEdition.signature === edition.signature) {
    return 'No changes to the downloaded country figures since the previous edition.';
  }
  return 'The downloaded country figures differ from the previous edition; this can include revisions to earlier years.';
}

function createMonthly({
  key,
  directory,
  transport,
  baseUrl,
  guardianKey,
  refresh = refreshEdition,
  pdf = createPdf,
  now = () => new Date()
}) {
  // Tests can supply a fixed date and a fake sender without emailing anyone.
  const website = validateWebsiteUrl(baseUrl);
  const store = new Subscribers(directory, key);
  const router = createSubscriptionRoutes(store, website.origin, now);
  let jobRunning = false;

  function ready() {
    if (!transport || !guardianKey) return false;
    return !transport.isReady || transport.isReady();
  }

  function subscriptionLink(action, token) {
    return `${website.origin}/newsletter/${action}?token=${encodeURIComponent(token)}`;
  }

  async function sendConfirmation(email, token) {
    const result = await transport.sendMail({
      to: email,
      subject: 'Confirm your monthly ClimaFlo newsletter',
      text: `You requested a monthly PDF covering the previous month, sent on the 1st at 09:00 UK time. Confirm within 24 hours:\n${subscriptionLink('confirm', token)}\n\nIf you did not request this, ignore the message. No monthly mail will be sent without confirmation.`,
      disableFileAccess: true,
      disableUrlAccess: true
    });
    if (!result.accepted?.length) throw new Error('CONFIRMATION_FAILED');
  }

  async function subscribe(email, country, ip) {
    if (!ready()) throw new Error('MONTHLY_NOT_CONFIGURED');
    if (!store.throttle(ip, now().getTime())) throw new Error('RATE_LIMIT');

    await readContent(country);
    const request = store.request(email, country, now());
    if (request) {
      try {
        await sendConfirmation(email, request.token);
      } catch (error) {
        // Provider errors can contain addresses, so do not return them to visitors.
        throw new Error('CONFIRMATION_FAILED');
      }
    }

    return {
      maskedEmail: 'xxxxxx',
      message:
        'If confirmation is needed, a link has been sent to xxxxxx. Open it within 24 hours. Monthly newsletters start with the next scheduled edition after confirmation.'
    };
  }

  async function getMonthlyEdition(period, currentTime) {
    const savedEdition = store.getEdition(period.id);
    if (savedEdition) return savedEdition;

    const edition = await refresh(period, { guardianKey, now: currentTime });
    edition.changeNote = describeDataChange(
      edition,
      store.getPreviousEdition(period.id)
    );

    // Everyone receives the same saved edition, even if sending spans several runs.
    return store.saveEdition(period.id, edition);
  }

  async function sendMonthlyEmail(subscriber, period, attachment) {
    const unsubscribeLink = subscriptionLink(
      'unsubscribe',
      store.unsubscribeToken(subscriber.id)
    );
    const result = await transport.sendMail({
      to: store.decrypt(subscriber.encrypted),
      subject: `ClimaFlo monthly newsletter | ${period.label}`,
      text: `Your ${period.label} climate roundup is attached. News covers ${period.start} to ${period.end}. Country statistics use the latest available annual releases.\n\nUnsubscribe: ${unsubscribeLink}`,
      messageId: `<${subscriber.id}.${period.id}@${website.hostname}>`,
      attachments: [
        {
          filename: `ClimaFlo-${period.id}.pdf`,
          content: attachment,
          contentType: 'application/pdf'
        }
      ],
      disableFileAccess: true,
      disableUrlAccess: true
    });
    if (!result.accepted?.length) throw new Error('NOT_ACCEPTED');
  }

  async function deliverEdition(subscribers, period, edition, currentTime) {
    const countryPdfs = new Map();
    let accepted = 0;
    let uncertain = 0;

    for (const subscriber of subscribers) {
      if (!countryPdfs.has(subscriber.country)) {
        const content = await readContent(subscriber.country, edition);
        countryPdfs.set(subscriber.country, await pdf(content));
      }

      // Save the attempt first. If a send times out, it may already have arrived.
      const canSend = store.claim(
        subscriber.id,
        period.id,
        currentTime.toISOString()
      );
      if (!canSend) continue;

      try {
        await sendMonthlyEmail(
          subscriber,
          period,
          countryPdfs.get(subscriber.country)
        );
        store.finish(subscriber.id, period.id, 'accepted');
        accepted++;
      } catch (error) {
        store.finish(subscriber.id, period.id, 'uncertain');
        uncertain++;
      }
    }

    return {
      status: uncertain ? 'needs-review' : 'complete',
      period: period.id,
      accepted,
      uncertain
    };
  }

  async function run() {
    if (jobRunning) return { status: 'busy' };

    const currentTime = now();
    const period = periodFor(currentTime);
    if (!period.ready) return { status: 'not-due' };
    if (!ready()) return { status: 'not-configured' };

    jobRunning = true;
    try {
      store.cleanup(currentTime);
      const subscribers = store.active(period.due).filter((subscriber) => {
        return !store.hasDeliveryAttempt(subscriber.id, period.id);
      });
      if (subscribers.length === 0)
        return { status: 'nothing-due', accepted: 0 };

      const edition = await getMonthlyEdition(period, currentTime);
      if (transport.verify) await transport.verify();
      return await deliverEdition(subscribers, period, edition, currentTime);
    } finally {
      jobRunning = false;
    }
  }

  function start() {
    let nextAttempt = 0;

    async function checkSchedule() {
      if (Date.now() < nextAttempt || !periodFor(now()).ready) return;
      nextAttempt = Date.now() + ONE_HOUR;

      try {
        const result = await run();
        if (!['nothing-due', 'not-due'].includes(result.status)) {
          console.log('Monthly newsletter:', JSON.stringify(result));
        }
      } catch (error) {
        console.error(
          'Monthly newsletter refresh/generation failed. No automatic retry of uncertain email deliveries. Check provider configuration; source failures will retry in one hour.'
        );
      }
    }

    checkSchedule();
    const timer = setInterval(checkSchedule, ONE_MINUTE);
    timer.unref();
    return () => clearInterval(timer);
  }

  return { store, router, subscribe, run, start, ready };
}

module.exports = { createMonthly };
