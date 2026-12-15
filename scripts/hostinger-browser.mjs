// Fulfil every request locally, including simulated Apps Script responses.
import { chromium } from 'playwright-core';
import { extname } from 'node:path';
import assert from 'node:assert/strict';
const dir = '.seo/hostinger';
const origin = 'https://tapnbite.com';
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  let calls = 0,
    ok = false;
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await context.route('**/*', async (route) => {
    const request = route.request(),
      url = new URL(request.url());
    if (url.origin === origin && url.pathname === '/demo-config.json')
      return route.fulfill({ json: { enabled: true } });
    if (url.origin === origin && url.pathname === '/api/demo' && request.method() === 'POST') {
      calls++;
      assert.equal(request.postDataJSON().restaurantName, 'Review only');
      return route.fulfill({ status: ok ? 201 : 502, json: { accepted: ok } });
    }
    if (url.origin !== origin || request.method() !== 'GET') return route.abort();
    const file =
      dir +
      (url.pathname === '/'
        ? '/index.html'
        : extname(url.pathname)
          ? decodeURI(url.pathname)
          : url.pathname + '.html');
    return route.fulfill({ path: file });
  });
  for (const [width, path] of [
    [390, '/'],
    [1280, '/request-demo'],
  ]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(origin + path);
    calls = 0;
    ok = false;
    await page.locator('#restaurantName').fill('Review only');
    await page.locator('#email').fill('test@example.invalid');
    await page.locator('#phone').fill('0000000000');
    const submit = page.locator('main form button[type=submit]');
    await submit.click();
    await page.getByRole('alert').waitFor();
    assert.equal(calls, 1);
    ok = true;
    await submit.click();
    await page.waitForURL(origin + '/thank-you');
    await page.getByText('Demo request received').waitFor();
    assert.equal(calls, 2);
  }
  const wa = await page.locator('a[title="Chat with us on WhatsApp"]').getAttribute('href');
  assert(/^https:\/\/wa\.me\/\d+\?/.test(wa));
  const permitted = await page.evaluate(() => {
    let blocked;
    document.addEventListener(
      'click',
      (e) => {
        blocked = e.defaultPrevented;
        e.preventDefault();
      },
      { once: true },
    );
    document.querySelector('a[title="Chat with us on WhatsApp"]').click();
    return blocked === false;
  });
  assert(permitted);
  assert.deepEqual(errors, []);
  console.log(
    'Hostinger release passed simulated failure, retry, confirmation and WhatsApp click checks. No external traffic.',
  );
} finally {
  await browser.close();
}

const { execFileSync } = await import('node:child_process');
const { mkdtempSync, readFileSync } = await import('node:fs');
const { resolve } = await import('node:path');
const { pathToFileURL } = await import('node:url');
const dirNode = mkdtempSync(resolve('.seo/check-node-'));
execFileSync('unzip', ['-q', 'release/tapnbite-hostinger-node.zip', '-d', dirNode]);
const { host } = await import(pathToFileURL(dirNode + '/server.mjs'));
const { demoHandler } = await import(pathToFileURL(dirNode + '/server/demo.js'));
const app = host(demoHandler(() => false));
await new Promise((resolve) => app.listen(0, '127.0.0.1', resolve));
try {
  const base = 'http://127.0.0.1:' + app.address().port;
  const manifest = JSON.parse(readFileSync(dirNode + '/manifest.json'));
  assert.deepEqual(await (await fetch(base + '/demo-config.json')).json(), { enabled: false });
  assert.equal((await fetch(base + '/api/demo', { method: 'POST' })).status, 503);
  for (const path of manifest.paths) {
    const r = await fetch(base + path);
    assert.equal(r.status, 200);
    assert((await r.text()).includes('<h1'));
  }
  for (const [path, to] of Object.entries(manifest.redirects)) {
    const r = await fetch(base + path + '?ref=demo', { redirect: 'manual' });
    assert.equal(r.status, 301);
    assert.equal(r.headers.get('location'), origin + to + '?ref=demo');
  }
  for (const path of ['/manifest.json', '/server.mjs', '/.env', '/missing-route'])
    assert.equal((await fetch(base + path)).status, 404);
  assert.equal(
    await (await fetch(base + '/google375971aa549f584b.html')).text(),
    'google-site-verification: google375971aa549f584b.html',
  );
  console.log('Node archive passed all routes, redirects, verification and 404 tests');
} finally {
  app.close();
}
