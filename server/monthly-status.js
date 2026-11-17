require('dotenv').config({
  path: require('node:path').join(__dirname, '..', '.env'),
  quiet: true
});
const path = require('node:path');
const { Subscribers } = require('./subscribers');
try {
  if (!/^[a-f0-9]{64}$/i.test(process.env.NEWSLETTER_KEY || ''))
    throw Error('key');
  const store = new Subscribers(
    process.env.NEWSLETTER_STORAGE_DIR ||
      path.join(__dirname, '..', '.newsletter-private'),
    Buffer.from(process.env.NEWSLETTER_KEY, 'hex')
  );
  const counts = store.statusCounts();
  console.log('Subscriptions:', counts.subscriptions);
  console.log('Monthly delivery attempts:', counts.deliveries);
  console.log(
    'accepted = provider accepted; uncertain/attempting = inspect provider logs before taking any action; never automatically retried.'
  );
  store.close();
} catch (error) {
  console.error(
    'Could not read monthly status. Check the existing encryption key and storage directory.'
  );
  process.exitCode = 1;
}
