// Preview refreshes newsletter sources only. It never subscribes anyone or sends email.
require('dotenv').config({
  path: require('node:path').join(__dirname, '..', '.env'),
  quiet: true
});
const fs = require('node:fs/promises');
const path = require('node:path');
const { periodFor, refreshEdition } = require('./monthly-data');
const { readContent, createPdf } = require('./newsletter');
(async () => {
  const edition = await refreshEdition(periodFor(new Date()), {
    guardianKey: process.env.GUARDIAN_API_KEY
  });
  edition.changeNote =
    'Preview generated from the latest available sources. Annual data may be unchanged since last month.';
  const pdf = await createPdf(
    await readContent(process.argv[2] || 'gb', edition)
  );
  const directory =
    process.env.NEWSLETTER_STORAGE_DIR ||
    path.join(__dirname, '..', '.newsletter-private');
  await fs.mkdir(directory, { recursive: true, mode: 0o700 });
  const filename = path.join(directory, `preview-${edition.period.id}.pdf`);
  await fs.writeFile(filename, pdf, { mode: 0o600 });
  console.log('Preview saved:', filename, 'No email sent.');
})().catch(() => {
  console.error(
    'Preview failed. Check GUARDIAN_API_KEY, internet access and data-source availability.'
  );
  process.exitCode = 1;
});
