import { checkDiscovery } from './geo-check.mjs';
import { verifiedComparisons } from './comparisons.mjs';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { parse } from 'parse5';
import { XMLValidator, XMLParser } from 'fast-xml-parser';
import assert from 'node:assert/strict';
const output = process.env.TNB_HOSTINGER_BUILD === '1' ? '.seo/hostinger' : 'dist';
checkDiscovery(output);
const read = (f) => readFileSync(output + '/' + f, 'utf8');
const { paths, redirects, staging } = JSON.parse(read('routes.json'));
const comparisons = verifiedComparisons();
assert.deepEqual(
  paths.filter((path) => path.startsWith('/compare/')).sort(),
  comparisons.map((p) => p.path).sort(),
);
assert(!Object.keys(redirects).some((path) => path.startsWith('/alternatives/')));
const base = 'https://tapnbite.com',
  errors = [],
  titles = new Set(),
  descriptions = new Set(),
  edges = new Map(),
  ids = new Map(),
  anchors = [];
const check = (ok, why) => {
  if (!ok) errors.push(why);
};
const token = 'google375971aa549f584b.html';
assert.equal(read(token), 'google-site-verification: ' + token);
assert.equal(read(token), readFileSync('public/' + token, 'utf8'));
const robots = read('robots.txt');
assert(
  robots.includes('Allow: /') &&
    robots.includes('User-agent: *\nAllow: /') &&
    (staging || robots.includes('Sitemap: ' + base + '/sitemap.xml')),
);
for (const xml of ['sitemap.xml', 'feed.xml']) assert.equal(XMLValidator.validate(read(xml)), true);
const sitemap = new XMLParser().parse(read('sitemap.xml')).urlset.url.map((row) => row.loc);
assert.equal(new Set(sitemap).size, sitemap.length);
for (const loc of sitemap) assert(paths.includes(new URL(loc).pathname) && loc.startsWith(base + '/'));
for (const [from, to] of Object.entries(redirects))
  assert(
    paths.includes(to) &&
      !redirects[to] &&
      read('_redirects').includes(from + ' ' + to + ' 301!') &&
      read('.htaccess').includes(from.slice(1).replaceAll('.', '\\.')),
    from,
  );
function flatten(n) {
  return [n, ...(n.childNodes || []).flatMap(flatten)];
}
function asset(url) {
  if (!url) return;
  const file = output + decodeURI(url);
  check(existsSync(file) && statSync(file).isFile() && statSync(file).size, 'Missing asset ' + url);
}
for (const path of paths) {
  const html = read(path === '/' ? 'index.html' : path.slice(1) + '.html');
  if (!['/', '/404'].includes(path)) assert.equal(read(path.slice(1) + '/index.html'), html, path);
  assert(
    !/Test only|No enquiry will be sent|free during launch|no monthly fee|one-time setup charge|Sevenz Restaurant|Winterland Hotel|Flame N Dough|https?:\/\/(localhost|127\.0\.0\.1)/i.test(
      html,
    ),
    path,
  );
  assert(html.includes('₹9,999 per year or ₹999 per month per restaurant'), path);
  if (['/', '/request-demo', '/qr-code-ordering'].includes(path)) {
    assert(html.includes('data-demo') && !html.includes('name="restaurantName"'), path);
  }
  const nodes = flatten(parse(html))
    .filter((n) => n.tagName)
    .map((n) => ({
      tag: n.tagName,
      ...Object.fromEntries(n.attrs.map((a) => [a.name, a.value])),
      text: n.childNodes?.[0]?.value,
    }));
  const tags = (t) => nodes.filter((n) => n.tag === t);
  const meta = (k) => tags('meta').find((n) => n.name === k || n.property === k)?.content;
  const verify = (ok, m) => check(ok, path + ' ' + m);
  verify(
    tags('h1').length === 1 && tags('main').length === 1 && tags('html')[0].lang === 'en-IN',
    'headings or language',
  );
  for (const [set, val] of [
    [titles, tags('title')[0]?.text],
    [descriptions, meta('description')],
  ]) {
    verify(val && !set.has(val), 'duplicate or missing metadata ' + val);
    set.add(val);
  }
  for (const tag of ['og:image', 'og:title', 'og:description', 'twitter:card', 'twitter:image'])
    verify(meta(tag), tag);
  verify(
    tags('title').length === 1 && tags('meta').filter((n) => n.name === 'description').length === 1,
    'duplicate head',
  );
  const canonical = tags('link').filter((n) => n.rel === 'canonical');
  verify(
    canonical.length === 1 && canonical[0].href === base + path && meta('og:url') === base + path,
    'canonical',
  );
  verify(!tags('meta').some((n) => n.name?.toLowerCase() === 'keywords'), 'meta keywords');
  const comparison = comparisons.find((c) => c.path === path);
  if (path === '/compare' || comparison) {
    const article = html.split('<article')[1]?.split('</article>')[0] || '';
    verify(
      article.includes('Trademark disclosure') &&
        article.includes('no affiliation, endorsement, sponsorship or partnership'),
      'comparison disclosure',
    );
    verify(!/<(?:img|picture|video|iframe|object|embed|svg)\b/i.test(article), 'comparison media');
    verify(
      meta('og:image') === base + '/images/logo.png' && meta('twitter:image') === meta('og:image'),
      'comparison social image',
    );
    if (comparison) {
      for (const link of [comparison.source, comparison.pricingSource, '/features', '/pricing'])
        verify(article.includes('href="' + link + '"'), 'missing comparison source ' + link);
      verify(article.includes('>' + comparison.reviewed + '</time>'), 'missing verification date');
      verify(
        !/\b(?:cheapest|cheaper than|best choice|better than|outperforms|superior to|official partner)\b/i.test(
          article,
        ),
        'unsupported promotional wording',
      );
    }
  } else {
    for (const c of comparisons)
      verify(!html.toLowerCase().includes(c.vendor.toLowerCase()), 'competitor name outside comparison');
  }
  const visible = !['/404', '/thank-you'].includes(path);
  if (!staging)
    verify(!html.includes('Editorial preview · Unpublished') && path !== '/locations', 'draft leakage');
  if (path.startsWith('/tools/') || path.startsWith('/blog/'))
    verify(html.includes('href="/request-demo"'), 'demo link');
  verify(meta('robots') === (staging || !visible ? 'noindex,follow' : 'index,follow'), 'robots');
  if (!staging) verify(sitemap.includes(base + path) === visible, 'sitemap');
  const schema = JSON.parse(tags('script').find((n) => n.type === 'application/ld+json').text);
  verify(
    schema['@context'] === 'https://schema.org' &&
      schema['@graph'].every((n) => n['@type']) &&
      schema['@graph'].some((n) => n['@type'] === 'WebPage' && n.url === base + path),
    'JSON-LD',
  );
  asset(new URL(meta('og:image')).pathname);
  edges.set(path, []);
  ids.set(path, new Set(nodes.map((n) => n.id).filter(Boolean)));
  for (const n of nodes) {
    if (n.tag === 'img') verify(n.alt !== undefined && n.width && n.height, 'image ' + n.src);
    if (n.src?.startsWith('/')) asset(n.src);
    if (n.srcset) for (const item of n.srcset.split(',')) asset(item.trim().split(' ')[0]);
    if (n.tag === 'link' && n.href.startsWith('/')) asset(n.href);
    if (n.tag !== 'a' || !n.href) continue;
    const url = new URL(n.href, base + path);
    verify(url.protocol !== 'http:', 'insecure ' + n.href);
    if (url.origin !== base) continue;
    if (['/feed.xml', '/help.xml', '/product.json'].includes(url.pathname)) {
      asset(url.pathname);
      continue;
    }
    verify(paths.includes(url.pathname), 'broken link ' + n.href);
    edges.get(path).push(url.pathname);
    if (url.hash) anchors.push([url.pathname, url.hash.slice(1)]);
  }
}
for (const [p, id] of anchors) check(ids.get(p)?.has(id), 'missing ' + p + '#' + id);
const reached = new Set(['/']);
for (const p of reached) for (const next of edges.get(p) || []) reached.add(next);
for (const loc of sitemap) check(reached.has(new URL(loc).pathname), 'orphan ' + loc);
if (errors.length) throw Error([...new Set(errors)].join('\n'));
console.log(
  paths.length,
  'HTML routes,',
  sitemap.length,
  'sitemap entries,',
  Object.keys(redirects).length,
  'redirects. Internal links, assets, metadata, JSON-LD, robots and token passed.',
);
