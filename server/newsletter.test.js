const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const crypto = require('node:crypto');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const { createApp } = require(root + '/server');
const {
  readContent,
  createPdf,
  storeEncrypted,
  changeSummary,
  buildSpotlight
} = require(root + '/server/newsletter');
(async () => {
  // Trend wording must distinguish missing values, zero baselines and percentage points.
  const trend = (a, b, points = false) =>
    changeSummary(
      [
        { recorded_year: 2020, value: a },
        { recorded_year: 2024, value: b }
      ],
      'value',
      'Test measure',
      points
    );
  assert.match(trend(10, 15, true), /increased by 5 percentage points/);
  assert.match(trend(100, 80), /decreased by 20%/);
  assert.match(trend(0, 12), /cannot be calculated from zero/);
  assert.match(trend(null, 12), /at least two recorded years/);
  assert.match(trend(12, 12), /was unchanged/);
  const detailed = await readContent('gb');
  assert(detailed.population.population > 0);
  assert(detailed.energyHistory.length >= 5);
  assert(detailed.emissionHistory.length >= 5);
  assert(detailed.stories.every((story) => story.title && story.summary));
  assert.deepEqual(
    detailed.spotlight.countries.map((c) => c.code),
    ['dk', 'gb', 'cn', 'us', 'in']
  );
  assert.deepEqual(detailed.spotlight.years, [2020, 2021, 2022, 2023, 2024]);
  const uk = detailed.spotlight.countries.find((c) => c.code === 'gb');
  assert(Math.abs(uk.change - ((312.906 - 326.263) / 326.263) * 100) < 0.0001);
  const fake = {
    country: [
      { iso2: 'AA', iso_code: 'AAA' },
      { iso2: 'BB', iso_code: 'BBB' }
    ],
    emission: [
      { iso_code: 'AAA', recorded_year: 2020, co2_total: 0 },
      { iso_code: 'AAA', recorded_year: 2021, co2_total: 2 },
      { iso_code: 'BBB', recorded_year: 2020, co2_total: 4 },
      { iso_code: 'BBB', recorded_year: 2021, co2_total: 2 }
    ],
    energy: []
  };
  const research = {
    countries: [
      { code: 'aa', label: 'A' },
      { code: 'bb', label: 'B' }
    ]
  };
  const comparison = buildSpotlight(fake, research);
  assert.equal(comparison.countries[0].change, null);
  assert.equal(comparison.countries[1].change, -50);
  assert.equal(comparison.energyYear, undefined);
  fake.emission.pop();
  assert(
    buildSpotlight(fake, research).countries.every((c) => c.change === null)
  );

  const directory = await fs.mkdtemp(
    path.join(require('node:os').tmpdir(), 'climaflo-test-')
  );
  const key = crypto.randomBytes(32);
  await storeEncrypted('test@example.com', 'gb', key, directory);
  const record = JSON.parse(
    await fs.readFile(
      path.join(directory, (await fs.readdir(directory))[0]),
      'utf8'
    )
  );
  assert(!JSON.stringify(record).includes('test@example.com'));
  const decipher = crypto.createDecipheriv(
    'aes-256-gcm',
    key,
    Buffer.from(record.iv, 'base64')
  );
  decipher.setAuthTag(Buffer.from(record.tag, 'base64'));
  assert.equal(
    JSON.parse(
      Buffer.concat([
        decipher.update(Buffer.from(record.ciphertext, 'base64')),
        decipher.final()
      ])
    ).email,
    'test@example.com'
  );
  const broken = crypto.createDecipheriv(
    'aes-256-gcm',
    key,
    Buffer.from(record.iv, 'base64')
  );
  broken.setAuthTag(Buffer.alloc(16));
  broken.update(Buffer.from(record.ciphertext, 'base64'));
  assert.throws(() => broken.final());
  let sent;
  const app = createApp({
    key,
    storageDirectory: directory,
    transport: {
      async sendMail(message) {
        sent = message;
        return { accepted: ['test@example.com'] };
      }
    }
  });
  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const post = (data, origin = base) =>
    fetch(base + '/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: origin },
      body: JSON.stringify(data)
    });
  try {
    for (const route of [
      '/.env',
      '/.newsletter-private',
      '/server.js',
      '/server/newsletter.js',
      '/.git/config'
    ])
      assert.equal((await fetch(base + route)).status, 404);
    assert.equal(
      (
        await post(
          { email: 'test@example.com', country: 'gb', consent: true },
          'https://other.example'
        )
      ).status,
      403
    );
    for (const email of [
      'bad',
      'test@example.com\r\nBcc:evil@example.com',
      '<test@example.com>'
    ])
      assert.equal(
        (await post({ email, country: 'gb', consent: true })).status,
        400
      );
    assert.equal(
      (await post({ email: 'test@example.com', country: 'gb', consent: false }))
        .status,
      400
    );
    for (const code of ['gb', 'br', 'aq']) {
      const response = await fetch(
        base + '/api/newsletter/pdf?country=' + code
      );
      assert.equal(response.status, 200);
      const buffer = Buffer.from(await response.arrayBuffer());
      assert.equal(buffer.subarray(0, 4).toString(), '%PDF');
      await fs.writeFile(
        path.join(directory, 'climaflo-' + code + '.pdf'),
        buffer
      );
    }
    assert.equal(
      (await fetch(base + '/api/newsletter/pdf?country=zzz')).status,
      400
    );
    assert.equal(
      (await post({ email: 'test@example.com', country: 'zz', consent: true }))
        .status,
      400
    );
    assert.deepEqual(
      await (await fetch(base + '/api/newsletter/status')).json(),
      { pdfReady: true, emailReady: true, monthlyReady: false }
    );
    const response = await post({
      email: 'test@example.com',
      country: 'gb',
      consent: true
    });
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.maskedEmail, 'xxxxxx');
    assert(!JSON.stringify(result).includes('test@example.com'));
    assert.equal(sent.attachments[0].content.subarray(0, 4).toString(), '%PDF');
    assert.equal(
      (await post({ email: 'test@example.com', country: 'gb', consent: true }))
        .status,
      429
    );
    console.log(
      'PASS encryption/decryption, tamper rejection, private-file blocking, origin checks, email validation, consent, PDF for UK/Brazil/missing data, masked response, mock mail attachment, rate limiting.'
    );
  } finally {
    server.close();
  }
  const unconfigured = createApp().listen(0, '127.0.0.1');
  await new Promise((r) => unconfigured.once('listening', r));
  const address = 'http://127.0.0.1:' + unconfigured.address().port;
  assert.equal(
    (
      await fetch(address + '/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: address },
        body: JSON.stringify({
          email: 'test@example.com',
          country: 'gb',
          consent: true
        })
      })
    ).status,
    503
  );
  assert.deepEqual(
    await (await fetch(address + '/api/newsletter/status')).json(),
    { pdfReady: true, emailReady: false, monthlyReady: false }
  );
  unconfigured.close();
  for (const transport of [
    {
      async sendMail() {
        throw new Error('test@example.com provider failure');
      }
    },
    {
      async sendMail() {
        return { accepted: [] };
      }
    }
  ]) {
    const failing = createApp({
      key,
      storageDirectory: directory,
      transport
    }).listen(0, '127.0.0.1');
    await new Promise((r) => failing.once('listening', r));
    try {
      const origin = 'http://127.0.0.1:' + failing.address().port;
      const response = await fetch(origin + '/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: origin },
        body: JSON.stringify({
          email: 'test@example.com',
          country: 'gb',
          consent: true
        })
      });
      assert.equal(response.status, 502);
      assert(!(await response.text()).includes('test@example.com'));
    } finally {
      failing.close();
    }
  }
  await fs.rm(directory, { recursive: true, force: true });
  console.log('PASS unconfigured SMTP fails honestly. No email was sent.');
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
