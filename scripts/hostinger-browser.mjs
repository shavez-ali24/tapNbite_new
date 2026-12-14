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
    if (url.hostname === 'script.google.com' && request.method() === 'POST') {
      calls++;
      const body = new URLSearchParams(request.postData());
      assert.equal(body.get('source'), 'contact-form');
      assert.equal(body.get('restaurantName'), 'Review only');
      return route.fulfill({
        headers: { 'access-control-allow-origin': origin },
        json: { result: ok ? 'success' : 'error' },
      });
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
  await page.goto(origin + '/request-demo');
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
  assert.equal(calls, 2);
  assert(!(await page.locator('main').innerText()).includes('Local test'));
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
const app = host();
await new Promise((resolve) => app.listen(0, '127.0.0.1', resolve));
try {
  const base = 'http://127.0.0.1:' + app.address().port;
  const manifest = JSON.parse(readFileSync(dirNode + '/manifest.json'));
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
