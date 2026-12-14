import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { articles } from '../src/data/articles.js';
import { products } from '../src/data/products.js';
test('Location candidates have one draft URL per region and city', () => {
  const areas = JSON.parse(readFileSync('docs/seo/locations.json'));
  assert.equal(areas.length, 36);
  const all = areas.flatMap((a) => [a, ...a.cities]);
  assert.equal(new Set(all.map((a) => a.path)).size, all.length);
  assert(all.every((a) => a.status === 'draft'));
});
test('Editorial and product records contain distinct content and useful next steps', () => {
  const all = [...articles, ...products];
  assert.equal(new Set(all.map((p) => p.title)).size, all.length);
  assert.equal(new Set(all.map((p) => p.description)).size, all.length);
  for (const p of products) assert(p.steps.length >= 3 && p.faq.length && p.image && p.links.length);
  for (const a of articles)
    assert(
      a.sections.length >= 3 &&
        a.author &&
        a.links.length &&
        (a.status === 'draft' || (a.published && a.status === 'published')),
    );
});
