const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');
const file = path.join(__dirname, '..', '.env');
let contents = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
// Never replace a key that may already protect stored addresses.
if (!/^NEWSLETTER_KEY=/m.test(contents))
  contents +=
    '\nNEWSLETTER_KEY=' + crypto.randomBytes(32).toString('hex') + '\n';
for (const name of [
  'MICROSOFT_CLIENT_ID',
  'MICROSOFT_TENANT_ID',
  'GUARDIAN_API_KEY',
  'SMTP_HOST',
  'SMTP_USER',
  'SMTP_PASS',
  'SMTP_FROM'
]) {
  if (!new RegExp('^' + name + '=', 'm').test(contents))
    contents += name + '=\n';
}
for (const [name, value] of Object.entries({
  MONTHLY_ENABLED: 'false',
  PUBLIC_URL: 'http://localhost:3000',
  PORT: '3000',
  BIND_HOST: '127.0.0.1',
  SMTP_PORT: '587'
})) {
  if (!new RegExp('^' + name + '=', 'm').test(contents))
    contents += name + '=' + value + '\n';
}
fs.writeFileSync(file, contents, { mode: 0o600 });
console.log(
  'Local .env prepared. Keep the encryption key private. PDF preview is ready with npm start. Use the setup instructions in the chat.'
);
