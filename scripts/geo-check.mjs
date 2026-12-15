import { readFileSync, existsSync } from 'node:fs';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import assert from 'node:assert/strict';
import { brand, capabilities, guides } from '../src/data/knowledge.js';
import { robots, searchAgents, userAgents } from './discovery.mjs';
import { contact } from '../src/data/contact.js';
export function checkDiscovery(output) {
  const read = (f) => readFileSync(output + '/' + f, 'utf8');
  const { paths, staging, llms } = JSON.parse(read('routes.json'));
  const rules = read('robots.txt');
  // Reject unknown groups, including agent-specific restrictions shadowing wildcard access.
  assert(
    [false, true].some((restrict) => rules === robots(brand.url, staging, restrict)),
    'Unreviewed crawler rules',
  );
  const data = JSON.parse(read('product.json'));
  assert.equal(data.name, brand.name);
  assert.equal(data.pricing, brand.pricing);
  assert(data.pricing.includes('₹9,999 per year or ₹999 per month per restaurant'));
  assert.deepEqual(JSON.parse(read('demo-config.json')), {enabled:false});
  assert.deepEqual(
    data.features.map((f) => f.url),
    capabilities.map((c) => brand.url + c.path),
  );
  assert.equal(XMLValidator.validate(read('help.xml')), true);
  const items = new XMLParser().parse(read('help.xml')).rss.channel.item;
  assert.deepEqual(
    items.map((i) => i.link),
    guides.map((g) => brand.url + g.path),
  );
  assert.equal(existsSync(output + '/llms.txt'), llms);
  assert.equal(existsSync(output + '/llms.txt'), existsSync(output + '/llms-full.txt'));
  for (const file of ['product.json', 'llms.txt', 'llms-full.txt']) {
    if (!existsSync(output + '/' + file)) continue;
    const text = read(file);
    assert(
      !/api[_-]?key|Bearer |script\.google\.com|\/locations|\/thank-you|\/blog\/|localhost|ignore previous/i.test(
        text,
      ),
    );
    for (const match of text.matchAll(/https:\/\/tapnbite\.com(\/[a-z0-9./-]*)/g))
      assert(paths.includes(match[1]) || ['/help.xml', '/product.json'].includes(match[1]), match[1]);
  }
  for (const path of paths) {
    const html = read(path === '/' ? 'index.html' : path.slice(1) + '.html');
    for (const href of Object.values(contact))
      assert(html.includes('href="' + href + '"'), path + ' missing contact ' + href);
    if (['/', '/help', '/features', '/pricing'].includes(path) || path.startsWith('/help/')) {
      const graph = JSON.parse(html.match(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/s)[1])[
        '@graph'
      ];
      const org = graph.find((n) => n['@type'] === 'Organization'),
        app = graph.find((n) => n['@type'] === 'SoftwareApplication');
      assert.equal(org.name, brand.name);
      assert.equal(app.publisher['@id'], org['@id']);
      assert.equal(app.name, brand.name);
      assert.equal(app['@id'], brand.url + '/#software');
      assert(!app.offers && !app.aggregateRating);
    }
  }
  console.log(
    'Discovery checks passed. Public search agents:',
    searchAgents.join(', '),
    '. User fetchers:',
    userAgents.join(', '),
  );
}
