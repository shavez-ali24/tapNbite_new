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
  for (const agent of [
    'Googlebot',
    'bingbot',
    'OAI-SearchBot',
    'PerplexityBot',
    'Claude-SearchBot',
    'ChatGPT-User',
    'Perplexity-User',
    'Claude-User',
  ]) {
    for (const path of [
      '/robots.txt',
      '/help/first-service',
      '/product.json',
      '/help.xml',
      '/faq',
      '/pricing',
    ]) {
      const r = await fetch(baseURL + path, { headers: { 'User-Agent': agent } });
      assert.equal(r.status, 200, agent + ' ' + path);
      const text = await r.text();
      if (!path.includes('.'))
        assert(text.includes('<h1') && (staging || !text.includes('content="noindex')));
    }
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
  const quickLinks = page
    .locator('footer ul')
    .filter({ has: page.locator('a[href="/help"]') })
    .locator('a');
  async function checkQuickLinks() {
    // Playwright considers zero-opacity elements visible, so check the entire ancestor chain.
    const visible = await quickLinks.evaluateAll((links) =>
      links
        .filter((a) => a.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
        .map((a) => a.getAttribute('href')),
    );
    assert.deepEqual(
      visible,
      [
        '/help',
        '/resources',
        '/tools',
        '/compare',
        '/request-demo',
        '/features',
        '/pricing',
        '/about',
        '/#contact',
      ],
      page.url() + ' footer links',
    );
  }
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
      '/help',
      '/help/first-service',
      '/faq',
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
      await checkQuickLinks();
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
  await checkQuickLinks();
  for (const path of ['/resources', '/help', '/features']) {
    await page.locator(`footer a[href="${path}"]`).first().click();
    await page.waitForURL('**' + path);
    await checkQuickLinks();
  }
  await page.getByLabel('Ask about Tap N Bite').click();
  await page.getByPlaceholder('Type your question…').fill('Test');
  await page.getByLabel('Send message').click();
  await page.getByText(/Chat is unavailable/).waitFor();
  // Observe default handling after app listeners, then cancel in the test before opening external apps.
  for (const path of [
    '/',
    '/features',
    '/pricing',
    '/request-demo',
    '/resources',
    '/qr-menu',
    '/thank-you',
    '/help',
  ]) {
    await page.goto(path);
    await page.locator('main h1').waitFor();
    const checked = await page.evaluate(() => {
      const anchors = [
        ...document.querySelectorAll('a[href^="tel:"],a[href^="mailto:"],a[href^="https://wa.me/"]'),
      ];
      return anchors.map((a) => {
        let allowed = false;
        window.addEventListener(
          'click',
          (e) => {
            allowed = !e.defaultPrevented;
            e.preventDefault();
          },
          { once: true },
        );
        a.click();
        return [a.href, allowed];
      });
    });
    assert(
      checked.length >= 3 &&
        checked.every(
          ([href, allowed]) =>
            allowed &&
            /^(tel:\+919286617017$|mailto:Contact@tapnbite\.com$|https:\/\/wa\.me\/919286617017)/.test(href),
        ),
      path + ' contact links',
    );
  }
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/qr-menu');
    const actions = page.locator('.guide-actions a');
    await actions.first().waitFor();
    assert.equal(await actions.count(), 6);
    for (const a of await actions.all()) {
      await a.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await a.click({ trial: true, timeout: 4000 });
    }
    await actions.first().click();
    await page.locator('main a[data-demo]').waitFor();
  }
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of [
      '/',
      '/features',
      '/pricing',
      '/about',
      '/qr-code-ordering',
      '/request-demo',
      ...paths.filter((p) => p.startsWith('/compare/')),
    ]) {
      for (const navigate of [() => page.goto(path), () => page.reload()]) {
        assert.equal((await navigate()).status(), 200);
        await page.locator('main h1').waitFor();
        assert.equal(
          await page.locator('link[rel=canonical]').getAttribute('href'),
          'https://tapnbite.com' + path,
        );
        assert.equal(await page.locator('#restaurantName').count(), 0);
        if (['/', '/pricing', '/request-demo', '/qr-code-ordering'].includes(path)) {
          const links = page.locator('main a[data-demo]');
          assert.equal(await links.count(), path === '/' ? 2 : 1);
          for (const link of await links.all()) {
            const url = new URL(await link.getAttribute('href'));
            assert.equal(url.origin + url.pathname, 'https://wa.me/919286617017');
            assert.match(url.searchParams.get('text'), /demo/);
            await link.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
            await link.click({ trial: true, timeout: 4000 });
          }
        }
      }
      if (path === '/qr-code-ordering') {
        await page.getByText('Simulate QR scan').click();
        await page.getByText('Place sample order').click();
        await page.getByText('New order · Table 7').waitFor();
      }
    }
  }
  console.log('Mobile and desktop direct pages, refresh, WhatsApp fallback and table demo passed');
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
    'Menu, refresh, chat, demo links, contact links, QR, calculator, console and network checks passed',
  );
} finally {
  await browser?.close();
  site.httpServer.close();
}
