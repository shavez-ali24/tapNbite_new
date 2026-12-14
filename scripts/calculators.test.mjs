import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tools, calculate } from '../src/data/calculators.js';
const cases = [
  [[100, 20, 30, 10], 40],
  [[10, 30, 10, 100], 30],
  [[100, 50], 200],
  [[30, 10, 100], 30000],
  [[40, 10], 4],
  [[20, 5, 100], 25],
  [[30, 25], 120],
  [[120, 100], 20],
  [[100, 10, 50, 10], 50],
  [[100, 10, 20], 70],
];
cases.forEach(([args, n], i) =>
  test(tools[i].title, () => {
    const calc = (a) => calculate(tools[i], a);
    assert.equal(calc(args), n);
    for (const invalid of [-1, '', Infinity, 'abc']) assert.equal(calc([invalid, ...args.slice(1)]), null);
    if ([1, 4, 5, 6, 7].includes(i)) assert.equal(calc([...args.slice(0, -1), 0]), null);
  }),
);
test('invalid domains', () => {
  assert.equal(calculate(tools[2], [100, 100]), null);
  assert.equal(calculate(tools[1], [1, 1, 3, 5]), null);
  assert.equal(calculate(tools[3], [32, 1, 1]), null);
});
