require('dotenv').config({
  path: require('node:path').join(__dirname, '.env'),
  quiet: true
});
const express = require('express');
const path = require('node:path');
const nodemailer = require('nodemailer');
const {
  readContent,
  createPdf,
  storeEncrypted
} = require('./server/newsletter');

function createApp({
  transport,
  key,
  monthly = null,
  publicUrl = null,
  storageDirectory = path.join(__dirname, '.newsletter-private')
} = {}) {
  const app = express();
  const publicOrigin = publicUrl ? new URL(publicUrl).origin : null;
  app.disable('x-powered-by');
  const recent = new Map();
  const ready = () =>
    Boolean(key && transport && (!transport.isReady || transport.isReady()));
  let generating = 0;
  app.use((req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Referrer-Policy', 'same-origin');
    const host = req.headers.host || '';
    if (
      !/^(localhost|127\.0\.0\.1):\d+$/.test(host) &&
      (!publicOrigin || host !== new URL(publicOrigin).host)
    )
      return res.status(403).json({ error: 'Open this project on localhost.' });
    next();
  });
  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    if (
      req.method === 'POST' &&
      req.get('origin') !== (publicOrigin || `http://${req.headers.host}`)
    )
      return res
        .status(403)
        .json({ error: 'Please submit the form from this website.' });
    next();
  });
  app.use(express.json({ limit: '2kb' }));
  if (monthly) app.use('/newsletter', monthly.router);
  app.get('/api/newsletter/status', (req, res) =>
    res.json({
      pdfReady: true,
      emailReady: ready(),
      monthlyReady: Boolean(monthly?.ready())
    })
  );
  app.get('/api/newsletter/pdf', async (req, res) => {
    if (generating >= 2)
      return res
        .status(429)
        .json({ error: 'Please wait for the current PDF to finish.' });
    generating++;
    try {
      const content = await readContent(
        String(req.query.country || 'gb').toLowerCase()
      );
      const pdf = await createPdf(content);
      res
        .set({
          'Content-Type': 'application/pdf',
          'Content-Disposition':
            'attachment; filename="ClimaFlo-newsletter.pdf"'
        })
        .send(pdf);
    } catch (error) {
      res
        .status(error.message === 'COUNTRY_NOT_FOUND' ? 400 : 500)
        .json({ error: 'Could not create the newsletter for this country.' });
    } finally {
      generating--;
    }
  });
  app.post('/api/newsletter', async (req, res) => {
    const { email, country, consent } = req.body || {};
    if (
      typeof email !== 'string' ||
      email.length > 254 ||
      !/^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/.test(
        email.trim()
      ) ||
      typeof country !== 'string' ||
      !/^[a-z]{2,3}$/i.test(country) ||
      consent !== true
    )
      return res.status(400).json({
        error: 'Enter a valid email, choose a country and confirm consent.'
      });
    if (req.body.monthly === true) {
      if (!monthly?.ready())
        return res
          .status(503)
          .json({
            error:
              'Monthly subscriptions are not configured yet. PDF downloads still work.'
          });
      try {
        return res.json(
          await monthly.subscribe(email.trim(), country.toLowerCase(), req.ip)
        );
      } catch (error) {
        return res
          .status(error.message === 'RATE_LIMIT' ? 429 : 502)
          .json({
            error:
              error.message === 'RATE_LIMIT'
                ? 'Please wait one minute before trying again.'
                : 'Confirmation could not be sent. Check your inbox before retrying; a pending request may already exist.'
          });
      }
    }
    if (
      publicOrigin &&
      !['localhost', '127.0.0.1'].includes(new URL(publicOrigin).hostname)
    )
      return res
        .status(400)
        .json({
          error:
            'Please select the monthly subscription and confirm your email first.'
        });
    if (!ready())
      return res.status(503).json({
        error:
          'Email delivery is not configured yet. You can download the PDF below.'
      });
    try {
      await readContent(country.toLowerCase());
    } catch (error) {
      return res
        .status(error.message === 'COUNTRY_NOT_FOUND' ? 400 : 500)
        .json({
          error: 'Country data is unavailable. Choose another country.'
        });
    }
    const now = Date.now();
    for (const [ip, time] of recent) if (now - time > 60000) recent.delete(ip);
    if (recent.has(req.ip))
      return res.status(429).json({
        error: 'Please wait one minute before requesting another email.'
      });
    recent.set(req.ip, now);
    try {
      const content = await readContent(country.toLowerCase());
      const pdf = await createPdf(content);
      await storeEncrypted(
        email.trim(),
        country.toLowerCase(),
        key,
        storageDirectory
      );
      const result = await transport.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: email.trim(),
        subject: 'Your ClimaFlo newsletter',
        text: 'Here is your requested ClimaFlo newsletter, with country data, an emissions chart and stories from our News page. Any sample articles are labelled in the PDF.',
        attachments: [
          {
            filename: 'ClimaFlo-newsletter.pdf',
            content: pdf,
            contentType: 'application/pdf'
          }
        ],
        disableFileAccess: true,
        disableUrlAccess: true
      });
      if (!result.accepted?.length) throw new Error('MAIL_REJECTED');
      res.json({
        maskedEmail: 'xxxxxx',
        message:
          'Newsletter accepted by the mail server for xxxxxx. Check your inbox and spam folder.'
      });
    } catch (error) {
      // Never log recipient addresses or SMTP error text containing them.
      res.status(502).json({
        error:
          'The newsletter could not be confirmed as sent. Your address may have been saved encrypted. Check your inbox before retrying.'
      });
    }
  });
  // Serve only public assets. Private storage, .env and server source are excluded.
  for (const folder of ['HTML', 'CSS', 'js', 'assets', 'images'])
    app.use(
      '/' + folder,
      express.static(path.join(__dirname, folder), {
        dotfiles: 'deny',
        index: false
      })
    );
  app.get('/', (req, res) => res.redirect('/HTML/Mainpage.html'));
  app.use((error, req, res, next) =>
    res.status(400).json({ error: 'Invalid request.' })
  );
  return app;
}
if (require.main === module) {
  let key;
  if (process.env.NEWSLETTER_KEY) {
    if (!/^[0-9a-f]{64}$/i.test(process.env.NEWSLETTER_KEY))
      throw new Error('NEWSLETTER_KEY must be 64 hexadecimal characters.');
    key = Buffer.from(process.env.NEWSLETTER_KEY, 'hex');
  }
  let transport = null;
  const useOutlook = process.argv.includes('--outlook');
  if (useOutlook) {
    if (!key) {
      console.error('Run npm run newsletter:setup first.');
      process.exit(1);
    }
    try {
      transport = require('./server/outlook').createOutlookTransport({
        clientId: process.env.MICROSOFT_CLIENT_ID,
        tenantId: process.env.MICROSOFT_TENANT_ID
      });
    } catch (error) {
      console.error(
        'Outlook setup is incomplete. Check MICROSOFT_CLIENT_ID and MICROSOFT_TENANT_ID in .env, and run npm install. Use the setup instructions in the chat.'
      );
      process.exit(1);
    }
  } else if (
    ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM'].every(
      (name) => process.env[name]
    )
  ) {
    const port = Number(process.env.SMTP_PORT || 587);
    transport = nodemailer.createTransport(
      {
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        requireTLS: port !== 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        connectionTimeout: 10000,
        socketTimeout: 20000
      },
      { from: process.env.SMTP_FROM }
    );
  }
  let monthly = null;
  if (process.env.MONTHLY_ENABLED === 'true') {
    if (useOutlook || !key || !transport || !process.env.GUARDIAN_API_KEY) {
      console.error(
        'Monthly mode requires NEWSLETTER_KEY, SMTP_HOST/USER/PASS/FROM and GUARDIAN_API_KEY. Interactive Outlook cannot run unattended.'
      );
      process.exit(1);
    }
    monthly = require('./server/monthly').createMonthly({
      key,
      directory:
        process.env.NEWSLETTER_STORAGE_DIR ||
        path.join(__dirname, '.newsletter-private'),
      transport,
      baseUrl: process.env.PUBLIC_URL || 'http://localhost:3000',
      guardianKey: process.env.GUARDIAN_API_KEY
    });
  }
  if (process.argv.includes('--monthly-once')) {
    if (!monthly) {
      console.error('Enable and configure monthly mode first.');
      process.exitCode = 1;
    } else
      monthly
        .run()
        .then((result) => {
          console.log(JSON.stringify(result));
          if (result.status === 'needs-review') process.exitCode = 1;
        })
        .catch(() => {
          console.error(
            'Monthly job failed. Check source access and settings.'
          );
          process.exitCode = 1;
        })
        .finally(() => monthly.store.close());
  } else {
    const port = Number(process.env.PORT || 3000);
    const server = createApp({
      transport,
      key,
      monthly,
      publicUrl: process.env.PUBLIC_URL || null,
      storageDirectory:
        process.env.NEWSLETTER_STORAGE_DIR ||
        path.join(__dirname, '.newsletter-private')
    }).listen(port, process.env.BIND_HOST || '127.0.0.1', () => {
      if (monthly) monthly.start();
      console.log(
        `ClimaFlo ready at ${process.env.PUBLIC_URL || 'http://localhost:' + port}. PDF downloads are available.`
      );
      if (useOutlook) {
        console.log(
          'Sign in as the mailbox owner. Request a newsletter only after the connection is ready.'
        );
        transport
          .connect()
          .then(() =>
            console.log(
              'Outlook connected. You can now request an email from the contact form.'
            )
          )
          .catch(() =>
            console.error(
              'Outlook sign-in failed or was blocked. Check your app registration/permissions with university IT. PDFs still work. Restart with npm run start:outlook to retry.'
            )
          );
      } else
        console.log(
          transport && key
            ? 'SMTP settings loaded.'
            : 'Email is not connected yet. Use the setup instructions in the chat.'
        );
    });
    server.on('error', (error) => {
      console.error(
        error.code === 'EADDRINUSE'
          ? 'Port 3000 is busy. Stop the other server and try again.'
          : 'The local server could not start.'
      );
      process.exitCode = 1;
    });
  }
}
module.exports = { createApp };
