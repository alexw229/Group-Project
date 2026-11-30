// Denver Hepburn – newsletter endpoints and Gmail setup contribution.
const express = require('express');
const path = require('node:path');
const nodemailer = require('nodemailer');
const { readContent, createPdf } = require('./server/newsletter');


function createApp({
  transport,
  publicUrl = null,
  mailFrom = process.env.SMTP_FROM || process.env.SMTP_USER
} = {}) {
  const app = express();
  const publicOrigin = publicUrl ? new URL(publicUrl).origin : null;
  app.disable('x-powered-by');
  const recent = new Map();
  const ready = () => Boolean(transport);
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
  // Denver Hepburn – newsletter availability status.
  app.get('/api/newsletter/status', (req, res) =>
    res.json({
      pdfReady: true,
      emailReady: ready()
    })
  );
  // Denver Hepburn – PDF download endpoint.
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
  // Denver Hepburn – email the generated newsletter to the recipient.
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
    if (!ready())
      return res.status(503).json({
        error:
          'Gmail is not connected. Check the server terminal.'
      });
    let content;
    try {
      content = await readContent(country.toLowerCase());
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
      const pdf = await createPdf(content);
      // Denver Hepburn – send the PDF attachment through Gmail.
      const result = await transport.sendMail({
        from: mailFrom,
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
      // Denver Hepburn – mask the recipient email in the response.
      res.json({
        maskedEmail: 'xxxxxx',
        message:
          'Newsletter accepted by the mail server for xxxxxx. Check your inbox and spam folder.'
      });
    } catch (error) {
      // Safe diagnostic fields only. Never print passwords, addresses or SMTP reply text.
      console.error('Newsletter sending failed:', {
        code: error.code || 'UNKNOWN',
        timeoutType: error.timeoutType || 'none',
        command: error.command || 'none',
        smtpCode: error.responseCode || 'none'
      });
      recent.delete(req.ip); // Allow another attempt if Gmail rejected the email.
      res.status(502).json({
        error: 'The email could not be sent. Check the ClimaFlo terminal for the error code.'
      });
    }
  });
  // Serve only public website assets, never .env or server source.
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
// Denver Hepburn – local newsletter server and Gmail setup contribution.
async function startServer() {
  // Read the local Gmail settings. No extra unlock code is needed.
  // Keep .env private; it is excluded from Git using .gitignore.
  try {
    process.loadEnvFile(path.join(__dirname, '.env'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }

  const config = process.env;
  const mailPort = Number(config.SMTP_PORT || 587);
  const transport = config.SMTP_HOST && config.SMTP_USER && config.SMTP_PASS
    ? nodemailer.createTransport({
        host: config.SMTP_HOST,
        port: mailPort,
        secure: mailPort === 465,
        requireTLS: mailPort !== 465,
        auth: { user: config.SMTP_USER, pass: config.SMTP_PASS },
        connectionTimeout: 30000,
        greetingTimeout: 20000,
        socketTimeout: 45000,
        dnsTimeout: 15000,
        tls: { servername: config.SMTP_HOST }
      })
    : null;
  const port = Number(config.PORT || 3000);
  const server = createApp({
    transport,
    mailFrom: config.SMTP_FROM || config.SMTP_USER,
    publicUrl: config.PUBLIC_URL || null
  }).listen(port, config.BIND_HOST || '127.0.0.1', () => {
    console.log(`ClimaFlo ready at ${config.PUBLIC_URL || 'http://localhost:' + port}.`);
    console.log('Newsletter email and PDF download endpoints are running.');
    if (!transport) {
      console.log('Gmail not configured. PDF downloads remain available.');
      return;
    }
    transport.verify()
      .then(() => console.log('Gmail authentication verified.'))
      .catch(error => console.error('Gmail verification failed:', {
        code: error.code || 'UNKNOWN',
        timeoutType: error.timeoutType || 'none',
        command: error.command || 'none',
        smtpCode: error.responseCode || 'none'
      }));
  });
  server.on('error', (error) => {
    console.error(
      error.code === 'EADDRINUSE'
        ? `Port ${port} is busy. Stop the other server and try again.`
        : 'The local server could not start.'
    );
    process.exitCode = 1;
  });
}

if (require.main === module) startServer();
module.exports = { createApp };
