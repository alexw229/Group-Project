const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { Subscribers } = require('./subscribers');
const { periodFor, refreshEdition } = require('./monthly-data');
const { createMonthly } = require('./monthly');
const { createApp } = require('../server');
const { readContent, createPdf } = require('./newsletter');
async function fixture(t) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'cf-monthly-'));
  t.after(() => fs.rm(directory, { recursive: true, force: true }));
  return { directory, key: crypto.randomBytes(32) };
}
function fakeFetch(url) {
  if (String(url).includes('co2-data.csv'))
    return Promise.resolve(
      new Response(
        'iso_code,year,co2,co2_per_capita,land_use_change_co2,population\nGBR,2024,300,4.4,-1,68000000\nGBR,2025,290,4.2,,69000000\n'
      )
    );
  if (String(url).includes('owid_energy.csv'))
    return Promise.resolve(
      new Response(
        'iso_code,year,total_energy_twh,renewables_energy_share_pct\nGBR,2024,1700,20\nGBR,2025,1650,22\n'
      )
    );
  const u = new URL(url);
  assert.equal(u.searchParams.get('from-date'), '2026-10-01');
  assert.equal(u.searchParams.get('to-date'), '2026-10-31');
  return Promise.resolve(
    Response.json({
      response: {
        status: 'ok',
        results: [
          {
            id: 'a',
            webTitle: 'Climate update',
            webPublicationDate: '2026-10-12T10:00:00Z',
            webUrl: 'https://www.theguardian.com/environment/example',
            fields: { trailText: '<b>Real</b> summary from the test fixture.' }
          },
          {
            id: 'b',
            webTitle: 'Out of period',
            webPublicationDate: '2026-11-01T00:00:00Z',
            webUrl: 'https://www.theguardian.com/environment/other'
          },
          {
            id: 'c',
            webTitle: 'Bad link',
            webPublicationDate: '2026-10-10',
            webUrl: 'javascript:alert(1)'
          }
        ]
      }
    })
  );
}
test('London schedule: first day, DST, January rollover and catch-up', () => {
  assert.equal(periodFor(new Date('2027-01-01T08:59:00Z')).ready, false);
  assert.equal(periodFor(new Date('2027-01-01T09:00:00Z')).id, '2026-12');
  assert.equal(periodFor(new Date('2027-07-01T07:59:00Z')).ready, false);
  assert.equal(periodFor(new Date('2027-07-01T08:00:00Z')).ready, true);
  assert.equal(periodFor(new Date('2027-07-04T08:00:00Z')).id, '2027-06');
  assert.equal(periodFor(new Date('2028-03-01T09:00:00Z')).end, '2028-02-29');
});
test('Encrypted persistence, confirmation expiry, invalid tokens, unsubscribe and key mismatch', async (t) => {
  const f = await fixture(t),
    store = new Subscribers(f.directory, f.key);
  t.after(() => store.close());
  const r = store.request('person@example.com', 'gb', new Date('2026-10-01'));
  const row = store.db.prepare('SELECT * FROM subscribers').get();
  assert(!row.encrypted.includes('person@example.com'));
  assert.equal(store.decrypt(row.encrypted), 'person@example.com');
  assert.equal(store.active('2026-11-01').length, 0);
  assert.equal(store.confirm('bad', new Date('2026-10-01')), false);
  assert.equal(store.confirm(r.token, new Date('2026-10-03')), false);
  const next = store.request(
    'person@example.com',
    'gb',
    new Date('2026-10-04')
  );
  assert(store.confirm(next.token, new Date('2026-10-04T01:00Z')));
  assert.equal(store.confirm(next.token, new Date('2026-10-04T01:00Z')), false);
  assert.equal(
    store.request('person@example.com', 'us', new Date('2026-10-05')),
    null
  );
  assert.equal(store.unsubscribe('forged.token'), false);
  assert(store.unsubscribe(store.unsubscribeToken(next.id)));
  assert.equal(
    store.db.prepare('SELECT encrypted FROM subscribers').get().encrypted,
    null
  );
  assert.equal(store.active('2026-11-01').length, 0);
  assert.throws(
    () => new Subscribers(f.directory, crypto.randomBytes(32)),
    /KEY_CHANGED/
  );
});
test('Source refresh separates months, strips HTML and preserves missing values; valid PDF', async () => {
  const period = periodFor(new Date('2026-11-01T09:00Z'));
  const edition = await refreshEdition(period, {
    guardianKey: 'fixture',
    fetcher: fakeFetch,
    now: new Date('2026-11-01T09:00Z')
  });
  assert.equal(edition.stories.length, 1);
  assert.equal(
    edition.stories[0].summary,
    'Real summary from the test fixture.'
  );
  assert.equal(edition.data.emission[1].land_use_co2, null);
  assert.equal(edition.data.energy[1].primary_energy, 1650);
  const content = await readContent('gb', {
    ...edition,
    changeNote: 'Test edition.'
  });
  assert.equal(content.energy.primary_energy, 1650);
  assert.equal(content.emission.co2_total, 290);
  const pdf = await createPdf(content);
  assert.equal(pdf.subarray(0, 4).toString(), '%PDF');
  await assert.rejects(
    refreshEdition(period, {
      guardianKey: 'fixture',
      fetcher: async () => new Response('wrong,headers\n1,2\n')
    }),
    /SCHEMA/
  );
  await assert.rejects(
    refreshEdition(period, {
      guardianKey: 'fixture',
      fetcher: async () => new Response('', { status: 503 })
    }),
    /UNAVAILABLE/
  );
});
test('Monthly delivery: confirmed only, persisted duplicate prevention, unknown outcomes not retried', async (t) => {
  const f = await fixture(t);
  let sent = 0,
    refreshed = 0;
  const now = () => new Date('2026-11-01T09:00Z');
  const transport = {
    sendMail: async (mail) => {
      sent++;
      assert.match(mail.text, /Unsubscribe/);
      assert(mail.attachments[0].content);
      return { accepted: [mail.to] };
    }
  };
  const options = {
    ...f,
    transport,
    baseUrl: 'http://localhost:3000',
    guardianKey: 'fixture',
    now,
    refresh: async (period) => {
      refreshed++;
      return refreshEdition(period, {
        guardianKey: 'fixture',
        fetcher: fakeFetch,
        now: now()
      });
    },
    pdf: async () => Buffer.from('%PDF fixture')
  };
  const m = createMonthly(options);
  const r = m.store.request('one@example.com', 'gb', new Date('2026-10-20'));
  m.store.confirm(r.token, new Date('2026-10-20T01:00Z'));
  m.store.request('pending@example.com', 'gb', new Date('2026-10-20'));
  await Promise.all([m.run(), m.run()]);
  assert.equal(sent, 1);
  assert.equal(refreshed, 1);
  m.store.close();
  const restarted = createMonthly(options);
  t.after(() => restarted.store.close());
  await restarted.run();
  assert.equal(sent, 1);
  const second = restarted.store.request(
    'two@example.com',
    'gb',
    new Date('2026-10-25')
  );
  restarted.store.confirm(second.token, new Date('2026-10-25T01:00Z'));
  transport.sendMail = async () => {
    sent++;
    throw Error('timeout after provider may accept');
  };
  await restarted.run();
  await restarted.run();
  assert.equal(sent, 2);
  assert.equal(
    restarted.store.db
      .prepare('SELECT status FROM deliveries WHERE subscriber=?')
      .get(second.id).status,
    'uncertain'
  );
  const late = restarted.store.request('late@example.com', 'gb', now());
  restarted.store.confirm(late.token, new Date('2026-11-01T10:00Z'));
  await restarted.run();
  assert.equal(sent, 2);
});
test('Failed refresh does not claim a delivery; unsubscribe before job prevents delivery', async (t) => {
  const f = await fixture(t),
    m = createMonthly({
      ...f,
      transport: {
        sendMail: async () => {
          throw Error('must not send');
        }
      },
      baseUrl: 'http://localhost:3000',
      guardianKey: 'fixture',
      now: () => new Date('2026-11-01T09:00Z'),
      refresh: async () => {
        throw Error('offline');
      }
    });
  t.after(() => m.store.close());
  const r = m.store.request('one@example.com', 'gb', new Date('2026-10-20'));
  m.store.confirm(r.token, new Date('2026-10-20T01:00Z'));
  await assert.rejects(m.run(), /offline/);
  assert.equal(
    m.store.db.prepare('SELECT COUNT(*) n FROM deliveries').get().n,
    0
  );
  m.store.unsubscribe(m.store.unsubscribeToken(r.id));
  assert.equal((await m.run()).status, 'nothing-due');
});
test('Confirmation links are GET-safe, POST origin checked; signup rate limit survives service use', async (t) => {
  const f = await fixture(t),
    mails = [];
  const now = () => new Date('2026-10-20T09:00Z');
  const m = createMonthly({
    ...f,
    transport: {
      sendMail: async (mail) => {
        mails.push(mail);
        return { accepted: [mail.to] };
      }
    },
    baseUrl: 'http://localhost:3000',
    guardianKey: 'fixture',
    now
  });
  t.after(() => m.store.close());
  await m.subscribe('hello@example.com', 'gb', 'test-ip');
  await assert.rejects(
    m.subscribe('hello@example.com', 'gb', 'test-ip'),
    /RATE_LIMIT/
  );
  assert.equal(mails.length, 1);
  const token = new URL(
    mails[0].text.match(/http:\/\/\S+/)[0]
  ).searchParams.get('token');
  const server = createApp({ monthly: m, key: f.key }).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  assert.equal(
    (await fetch(base + '/newsletter/confirm?token=' + token)).status,
    200
  );
  assert.equal(m.store.active('2026-11-01').length, 0);
  const post = (origin) =>
    fetch(base + '/newsletter/confirm', {
      method: 'POST',
      headers: { origin, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'token=' + token
    });
  assert.equal((await post('https://evil.example')).status, 403);
  assert.equal((await post('http://localhost:3000')).status, 200);
  assert.equal(m.store.active('2026-11-01').length, 1);
});
test('Two database connections cannot both claim the same subscriber edition', async (t) => {
  const f = await fixture(t),
    a = new Subscribers(f.directory, f.key),
    b = new Subscribers(f.directory, f.key);
  t.after(() => {
    a.close();
    b.close();
  });
  const r = a.request('test@example.com', 'gb', new Date('2026-10-20'));
  a.confirm(r.token, new Date('2026-10-20T01:00Z'));
  assert.equal(a.claim(r.id, '2026-10', '2026-11-01T09:00:00Z'), true);
  assert.equal(b.claim(r.id, '2026-10', '2026-11-01T09:00:00Z'), false);
});
test('SMTP verification failure happens before a send is claimed', async (t) => {
  const f = await fixture(t),
    now = () => new Date('2026-11-01T09:00Z');
  const m = createMonthly({
    ...f,
    transport: {
      verify: async () => {
        throw Error('bad SMTP settings');
      },
      sendMail: async () => {
        throw Error('should not send');
      }
    },
    baseUrl: 'http://localhost:3000',
    guardianKey: 'fixture',
    now,
    refresh: (period) =>
      refreshEdition(period, {
        guardianKey: 'fixture',
        fetcher: fakeFetch,
        now: now()
      })
  });
  t.after(() => m.store.close());
  const r = m.store.request('test@example.com', 'gb', new Date('2026-10-20'));
  m.store.confirm(r.token, new Date('2026-10-20T01:00Z'));
  await assert.rejects(m.run(), /bad SMTP/);
  assert.equal(
    m.store.db.prepare('SELECT COUNT(*) n FROM deliveries').get().n,
    0
  );
});
