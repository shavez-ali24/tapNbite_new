import test from 'node:test';
import assert from 'node:assert/strict';

test('Chat stays closed outside production and repeated save calls produce one confirmed lead', async (t) => {
  const before = { ...process.env };
  t.after(() => {
    for (const k of ['CONTEXT', 'DEEPSEEK_API_KEY', 'SHEET_WEBHOOK_URL']) {
      if (before[k] === undefined) delete process.env[k];
      else process.env[k] = before[k];
    }
  });
  process.env.CONTEXT = 'deploy-preview';
  process.env.DEEPSEEK_API_KEY = 'local-test-only';
  process.env.SHEET_WEBHOOK_URL = 'https://example.invalid/test';
  let saves = 0,
    turn = 0;
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    if (url === process.env.SHEET_WEBHOOK_URL) {
      saves++;
      assert.equal(opts.body.get('source'), 'chatbot');
      return Response.json({ result: 'success' });
    }
    assert.equal(new URL(url).hostname, 'api.deepseek.com');
    const call = {
      id: 'example',
      type: 'function',
      function: {
        name: 'save_lead',
        arguments: JSON.stringify({
          restaurantName: 'Test cafe',
          city: 'Test',
          email: 'owner@example.invalid',
          phone: '0000000000',
        }),
      },
    };
    const message =
      turn++ === 0
        ? { role: 'assistant', tool_calls: [call, { ...call, id: 'second' }] }
        : { role: 'assistant', content: 'Confirmed test' };
    return Response.json({ choices: [{ message }] });
  });
  const { default: handler } = await import('../netlify/functions/chat.mjs');
  const request = () =>
    new Request('https://tapnbite.com/api/chat', {
      method: 'POST',
      headers: { Origin: 'https://tapnbite.com', 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [{ role: 'user', content: 'Test only' }] }),
    });
  const context = { ip: '127.0.0.1' };
  assert.equal((await handler(request(), context)).status, 403);
  process.env.CONTEXT = 'production';
  const response = await handler(request(), context);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { reply: 'Confirmed test', leadSaved: true });
  assert.equal(saves, 1);
});
