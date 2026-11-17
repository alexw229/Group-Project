const express = require('express');

function isValidToken(token) {
  return typeof token === 'string' && /^[a-zA-Z0-9.-]{32,160}$/.test(token);
}

function confirmationPage(action, token) {
  const isConfirmation = action === 'confirm';
  const explanation = isConfirmation
    ? 'Confirm your monthly PDF subscription. You can unsubscribe at any time.'
    : 'Stop future monthly newsletters.';
  const buttonText = isConfirmation ? 'Confirm subscription' : 'Unsubscribe';

  // Tokens are checked before being inserted into this small form.
  return `<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width">
        <title>ClimaFlo newsletter</title>
      </head>
      <body>
        <h1>ClimaFlo newsletter</h1>
        <p>${explanation}</p>
        <form method="post">
          <input type="hidden" name="token" value="${token}">
          <button>${buttonText}</button>
        </form>
      </body>
    </html>`;
}

function createSubscriptionRoutes(store, websiteOrigin, now) {
  const router = express.Router();
  router.use((req, res, next) => {
    res.set({
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex',
      'Content-Security-Policy':
        "default-src 'none'; form-action 'self'; frame-ancestors 'none'"
    });
    next();
  });
  router.use(express.urlencoded({ extended: false, limit: '2kb' }));

  for (const action of ['confirm', 'unsubscribe']) {
    router.get('/' + action, (req, res) => {
      if (!isValidToken(req.query.token)) {
        return res.status(400).send('Invalid newsletter link.');
      }

      // Opening a link must not change anything: email scanners also open links.
      res.type('html').send(confirmationPage(action, req.query.token));
    });

    router.post('/' + action, (req, res) => {
      const token = req.body?.token;
      if (req.get('origin') !== websiteOrigin || !isValidToken(token)) {
        return res
          .status(403)
          .send('Invalid request. Open the link in your email.');
      }

      let completed;
      let message;
      if (action === 'confirm') {
        completed = store.confirm(token, now());
        message =
          'Subscription confirmed. Your first newsletter is due at the next scheduled run on the 1st at 09:00 UK time.';
      } else {
        completed = store.unsubscribe(token);
        message =
          'You have unsubscribed. No further monthly newsletters will be scheduled. A message already being sent may still arrive.';
      }

      if (!completed) {
        return res
          .status(400)
          .type('text')
          .send('This link is invalid, expired or already used.');
      }
      res.type('text').send(message);
    });
  }

  return router;
}

module.exports = { createSubscriptionRoutes };
