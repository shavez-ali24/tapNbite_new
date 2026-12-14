import { test } from 'node:test';
import assert from 'node:assert/strict';
import { verifiedComparisons } from './comparisons.mjs';

test('Only explicitly verified comparisons with dated first-party product and pricing sources are eligible', () => {
  const sample = {
    vendor: 'Example',
    title: 'TapnBite vs Example',
    domain: 'example.org',
    status: 'verified',
    reviewed: '2026-12-15',
    description: 'Context',
    claim: 'Feature',
    pricing: 'Terms',
    test: 'Test order',
    source: 'https://example.org/product',
    pricingSource: 'https://example.org/pricing',
  };
  const check = (overrides) => verifiedComparisons([{ ...sample, ...overrides }], '2026-12-15');
  assert.equal(check({}).length, 1);
  for (const change of [
    { status: 'draft' },
    { status: undefined },
    { reviewed: '2026-12-16' },
    { reviewed: '2026-02-30' },
    { source: '' },
    { pricing: '' },
    { pricingSource: undefined },
    { source: 'https://other.example.org/' },
    { pricingSource: 'http://example.org/pricing' },
  ])
    assert.deepEqual(check(change), []);
  assert.equal(check({ image: 'competitor-logo' })[0].image, undefined);
});
