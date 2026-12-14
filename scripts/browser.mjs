import { chromium } from 'playwright-core';
import { preview } from 'vite';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const { paths, redirects, staging } = JSON.parse(readFileSync('dist/routes.json'));
const site = await preview({ preview: { host: '127.0.0.1', port: 4175, strictPort: true } });
const baseURL = 'http://127.0.0.1:4175';
let browser;
try {
  for (const [from, to] of Object.entries(redirects)) {
    const r = await fetch(baseURL + from, { redirect: 'manual' });
    assert.equal(r.status, 301, from);
    assert.equal(r.headers.get('location'), to);
  }
  for (const path of paths) {
    const r = await fetch(baseURL + path);
    assert.equal(r.status, 200, path);
    assert.equal(r.headers.get('x-robots-tag'), staging ? 'noindex' : null, path + ' robots header');
    assert((await r.text()).includes('<h1'), path);
  }
  for (const path of ['/absent-page', '/login', '/dashboard', '/locations/uttar-pradesh/saharanpur'])
    assert.equal((await fetch(baseURL + path)).status, 404);
  const token = 'google375971aa549f584b.html';
  assert.equal(await (await fetch(baseURL + '/' + token)).text(), 'google-site-verification: ' + token);
  console.log('HTTP routes, redirects, private/unknown 404s and verification passed');
  browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome', headless: true });
  const page = await browser.newPage({ baseURL });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  await page.route('**/*', (route) => {
    const r = route.request();
    if (!r.url().startsWith(baseURL + '/') || r.method() !== 'GET') {
      errors.push('unexpected network request');
      return route.abort();
    }
    return route.continue();
  });
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 840 });
    for (const path of [
      '/',
      '/features',
      '/about',
      '/pricing',
      '/request-demo',
      '/qr-code-ordering',
      ...paths.filter((p) => p === '/compare' || p.startsWith('/compare/')),
      '/tools/restaurant-profit-calculator',
      ...paths.filter((p) => p.startsWith('/blog') || p === '/locations'),
    ]) {
      await page.goto(path);
      await page.locator('main h1').waitFor();
      if (path.startsWith('/compare')) {
        await page.getByLabel('Trademark disclosure').waitFor();
        assert.equal(
          await page.locator('article img, article picture, article iframe, article video').count(),
          0,
        );
      }
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        await page.locator('link[rel=canonical]').getAttribute('href'),
        'https://tapnbite.com' + path,
      );
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        width + ' overflow ' + path,
      );
      assert(await page.locator('footer a[href^="https://wa.me/919"]').count());
    }
    console.log('layout', width);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Toggle menu' }).click();
  await page.locator('#mobile-nav a[href="/features"]').click();
  await page.waitForURL('**/features');
  await page.reload();
  await page.locator('main h1').waitFor();
  await page.getByLabel('Ask about Tap N Bite').click();
  await page.getByPlaceholder('Type your question…').fill('Test');
  await page.getByLabel('Send message').click();
  await page.getByText(/Local test only/).waitFor();
  page.on('dialog', (d) => d.dismiss());
  await page.locator('a[title="Chat with us on WhatsApp"]').click();
  for (const fail of [true, false]) {
    await page.goto('/request-demo' + (fail ? '?testFailure=1' : ''));
    await page.locator('#restaurantName').fill('Test');
    await page.locator('#email').fill('test@example.invalid');
    await page.locator('#phone').fill('0000000000');
    await page.locator('form button[type=submit]').first().click();
    if (fail) await page.getByRole('alert').waitFor();
    else await page.getByText(/Local test complete/).waitFor();
  }
  if (paths.includes('/locations')) {
    await page.goto('/locations');
    await page.locator('main input').fill('Bangalore');
    await page.locator('main summary').filter({ hasText: 'Karnataka' }).click();
    await page.locator('main li').filter({ hasText: 'Bengaluru' }).first().waitFor();
    await page.goto('/blog');
    await page.getByText('Next articles').click();
    await page.getByText('Previous').click();
    await page.getByLabel('Search articles').fill('QR menu');
    await page.locator('main a[href="/blog/menu-check"]').click();
    await page.locator('section[lang=hi]').waitFor();
  }
  await page.goto('/tools/qr-code-generator');
  await page.locator('input[type=url]').fill('https://example.org/menu');
  await page.getByText('Generate QR code', { exact: true }).click();
  await page.locator('a[download]').waitFor();
  await page.goto('/tools/food-cost-calculator');
  const inputs = page.locator('main input');
  for (const [i, v] of ['10', '30', '10', '100'].entries()) await inputs.nth(i).fill(v);
  await page.getByRole('button', { name: 'Calculate', exact: true }).click();
  assert.equal(await page.locator('output').textContent(), '30 %');
  assert.deepEqual([...new Set(errors)], []);
  console.log(
    'Menu, refresh, chat, mock forms, WhatsApp guard, QR, calculator, console and network checks passed',
  );
} finally {
  await browser?.close();
  site.httpServer.close();
}
