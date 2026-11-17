// Microsoft sign-in is performed by the project owner in the terminal.
// Tokens stay in memory and are never sent to the website or written to disk.
const GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const scopes = ['https://graph.microsoft.com/Mail.Send'];

function createOutlookTransport({
  clientId,
  tenantId,
  client,
  fetchImpl = fetch
} = {}) {
  if (!GUID.test(clientId || '') || !GUID.test(tenantId || '')) {
    throw new Error(
      'Set MICROSOFT_CLIENT_ID and MICROSOFT_TENANT_ID in your local .env file.'
    );
  }
  if (!client) {
    const { PublicClientApplication } = require('@azure/msal-node');
    client = new PublicClientApplication({
      auth: {
        clientId,
        authority: `https://login.microsoftonline.com/${tenantId}`
      },
      system: {
        loggerOptions: { piiLoggingEnabled: false, loggerCallback: () => {} }
      }
    });
  }
  let account = null;
  return {
    isReady: () => account !== null,
    async connect(showCode = console.log) {
      account = null;
      const result = await client.acquireTokenByDeviceCode({
        scopes,
        deviceCodeCallback(response) {
          // Only the login instructions, never tokens or the account object.
          showCode(response.message);
        }
      });
      if (!result?.account)
        throw new Error('Microsoft sign-in did not complete.');
      account = result.account;
    },
    async sendMail(message) {
      if (!account) throw new Error('OUTLOOK_NOT_CONNECTED');
      let result;
      try {
        result = await client.acquireTokenSilent({ scopes, account });
      } catch (error) {
        account = null;
        throw new Error('OUTLOOK_SIGN_IN_REQUIRED');
      }
      if (!result?.accessToken) {
        account = null;
        throw new Error('OUTLOOK_SIGN_IN_REQUIRED');
      }
      const response = await fetchImpl(
        'https://graph.microsoft.com/v1.0/me/sendMail',
        {
          method: 'POST',
          signal: AbortSignal.timeout(25000),
          headers: {
            Authorization: `Bearer ${result.accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: {
              subject: message.subject,
              body: { contentType: 'Text', content: message.text },
              toRecipients: [{ emailAddress: { address: message.to } }],
              attachments: message.attachments.map((file) => ({
                '@odata.type': '#microsoft.graph.fileAttachment',
                name: file.filename,
                contentType: file.contentType,
                contentBytes: file.content.toString('base64')
              }))
            },
            saveToSentItems: true
          })
        }
      );
      if (response.status === 401 || response.status === 403) account = null;
      // Graph's 202 means accepted for processing, not confirmed inbox delivery.
      if (response.status !== 202) throw new Error('OUTLOOK_SEND_NOT_ACCEPTED');
      return { accepted: [message.to] };
    }
  };
}
module.exports = { createOutlookTransport };
