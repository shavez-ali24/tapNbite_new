import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { demoHandler } from '../server/demo.js';
import { submitDemo } from '../src/lib/leads.js';

const sample = { restaurantName: 'Demo only', email: 'test@example.invalid', phone: '+91 00000 00000' };
async function post(handler, input, origin = 'https://tapnbite.com') {
  const request = Object.assign(Readable.from([Buffer.from(JSON.stringify(input))]), {
    method: 'POST',
    url: '/api/demo',
    socket: { remoteAddress: '127.0.0.1' },
    headers: { 'content-type': 'application/json', origin },
  });
  let status, body;
  await handler(request, {
    writeHead(code) {
      status = code;
    },
    end(data) {
      body = JSON.parse(data);
    },
  });
  assert.equal(body.accepted, status === 201);
  assert(!JSON.stringify(body).includes(sample.email));
  return status;
}
test('No delivery without server configuration, trusted origin and valid fields', async () => {
  const rows = [];
  const handler = demoHandler(
    () => true,
    async (lead) => {
      rows.push(lead);
      return true;
    },
  );
  assert.equal(
    await post(
      demoHandler(() => false),
      sample,
    ),
    503,
  );
  assert.equal(await post(handler, sample, 'https://example.invalid'), 403);
  for (const invalid of [
    { restaurantName: ' ' },
    { email: 'abc' },
    { phone: '123' },
    { company: 'spam' },
    { source: 'forged' },
    { city: 'x'.repeat(121) },
  ])
    assert.equal(await post(handler, { ...sample, ...invalid }), 422);
  assert.equal(await post(handler, { ...sample, city: 'x'.repeat(4500) }), 413);
  assert.equal(rows.length, 0);
  assert.equal(await post(handler, sample), 201);
  assert.equal(rows[0].source, 'contact-form');
  assert.equal(rows[0].phone, sample.phone);
});
test('Delivery failures and throttled submissions never count as accepted', async () => {
  const denied = demoHandler(
    () => true,
    async () => false,
  );
  for (let n = 0; n < 10; n++) assert.equal(await post(denied, sample), 502);
  assert.equal(await post(denied, sample), 429);
  assert.equal(
    await post(
      demoHandler(
        () => true,
        async () => {
          throw Error('offline');
        },
      ),
      sample,
    ),
    502,
  );
});
test('Only the explicit server acknowledgement completes a callback', async (t) => {
  for (const [status, body, expected] of [
    [200, '{}', false],
    [201, '{}', false],
    [201, '<html>', false],
    [502, '{"accepted":true}', false],
    [201, '{"accepted":true}', true],
  ]) {
    t.mock.method(globalThis, 'fetch', async (url) => {
      assert.equal(url, '/api/demo');
      return new Response(body, { status });
    });
    assert.equal(await submitDemo(sample), expected);
    t.mock.restoreAll();
  }
});
