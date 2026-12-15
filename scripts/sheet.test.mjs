import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeSheet } from '../src/lib/sheet.js';
test('Only affirmative Sheet responses count as leads', async (t) => {
  for (const [response, status, result] of [
    ['{"result":"success"}', 200, true],
    ['<html>sign in', 200, false],
    ['error', 200, false],
    ['{"ok":true,"status":"pending"}', 200, false],
    ['{"result":"success","status":"error"}', 200, false],
    ['{"ok":false}', 200, false],
    ['ok', 500, false],
    ['ok', 200, true],
  ]) {
    t.mock.method(globalThis, 'fetch', async (url, { body }) => {
      assert.equal(body.get('restaurantName'), "'=1+1");
      return new Response(response, { status });
    });
    assert.equal(await writeSheet('https://example.invalid', { restaurantName: '=1+1' }), result);
    t.mock.restoreAll();
  }
});
