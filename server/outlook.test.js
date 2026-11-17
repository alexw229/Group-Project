const test = require('node:test');
const assert = require('node:assert/strict');
const { createOutlookTransport } = require('./outlook');
const id = '11111111-1111-1111-1111-111111111111';
const message = {
  to: 'test@example.com',
  subject: 'ClimaFlo',
  text: 'Newsletter',
  attachments: [
    {
      filename: 'ClimaFlo-newsletter.pdf',
      contentType: 'application/pdf',
      content: Buffer.from('%PDF-test')
    }
  ]
};
function mock(status = 202) {
  const calls = [];
  const client = {
    async acquireTokenByDeviceCode(options) {
      options.deviceCodeCallback({ message: 'Mock sign-in instructions' });
      assert.deepEqual(options.scopes, [
        'https://graph.microsoft.com/Mail.Send'
      ]);
      return { account: { homeAccountId: 'test' } };
    },
    async acquireTokenSilent() {
      return { accessToken: 'TEST_TOKEN_NOT_REAL' };
    }
  };
  const transport = createOutlookTransport({
    clientId: id,
    tenantId: id,
    client,
    fetchImpl: async (url, request) => {
      calls.push({ url, request });
      return { status };
    }
  });
  return { transport, client, calls };
}
test('Outlook requires app IDs and a completed sign-in', async () => {
  assert.throws(() => createOutlookTransport({ clientId: '', tenantId: '' }));
  await assert.rejects(mock().transport.sendMail(message), /NOT_CONNECTED/);
});
test('Outlook sends a PDF attachment through Graph after sign-in', async () => {
  const { transport, calls } = mock();
  let prompt;
  await transport.connect((text) => (prompt = text));
  assert.equal(prompt, 'Mock sign-in instructions');
  assert.equal(transport.isReady(), true);
  assert.deepEqual((await transport.sendMail(message)).accepted, [
    'test@example.com'
  ]);
  assert.equal(calls[0].url, 'https://graph.microsoft.com/v1.0/me/sendMail');
  const body = JSON.parse(calls[0].request.body);
  assert.equal(body.message.toRecipients[0].emailAddress.address, message.to);
  assert.equal(
    Buffer.from(body.message.attachments[0].contentBytes, 'base64').toString(),
    '%PDF-test'
  );
  assert.equal(body.saveToSentItems, true);
  assert.equal(body.message.from, undefined);
});
test('Outlook rejects provider errors without exposing their contents', async () => {
  for (const status of [400, 401, 403, 429, 500]) {
    const { transport, calls } = mock(status);
    await transport.connect(() => {});
    await assert.rejects(transport.sendMail(message), /SEND_NOT_ACCEPTED/);
    assert.equal(
      calls.length,
      1,
      'No automatic resend after an uncertain result'
    );
    if ([401, 403].includes(status)) assert.equal(transport.isReady(), false);
  }
});
test('An expired sign-in disables sending until reconnected', async () => {
  const { transport, client, calls } = mock();
  await transport.connect(() => {});
  client.acquireTokenSilent = async () => {
    throw new Error('Sensitive provider error');
  };
  await assert.rejects(
    transport.sendMail(message),
    /^Error: OUTLOOK_SIGN_IN_REQUIRED$/
  );
  assert.equal(transport.isReady(), false);
  assert.equal(calls.length, 0);
});
