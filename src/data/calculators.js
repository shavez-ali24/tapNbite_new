const specs = [
  [
    'restaurant-profit',
    'Restaurant operating profit',
    'Net sales|Food used|Labour|Other operating costs',
    'Sales less food, labour and other operating costs for the same period. Exclude financing and income tax.',
    (s, f, l, o) => s - f - l - o,
  ],
  [
    'food-cost',
    'Food cost percentage',
    'Opening stock|Purchases|Closing stock|Food sales',
    'Opening stock plus purchases less closing stock, divided by food sales × 100. Use the same valuation basis.',
    (o, p, c, s) => (100 * (o + p - c)) / s,
    '%',
    ([o, p, c, s]) => c <= o + p && s > 0,
  ],
  [
    'break-even',
    'Break-even sales',
    'Fixed costs|Variable cost percentage',
    'Fixed costs divided by the contribution margin fraction. Assume constant unit costs and sales mix.',
    (f, v) => f / (1 - v / 100),
    '₹',
    ([, v]) => v < 100,
  ],
  [
    'restaurant-monthly-revenue',
    'Restaurant monthly revenue',
    'Open days|Orders per day|Average order value',
    'Open days × average daily orders × average bill. Assume similar trading days.',
    (d, n, a) => d * n * a,
    '₹',
    ([d]) => Number.isInteger(d) && d <= 31,
  ],
  [
    'restaurant-table-turnover',
    'Restaurant table turnover',
    'Parties served|Available tables',
    'Parties served divided by available tables during one service. Count one party per seating.',
    (p, t) => p / t,
    'turns',
    ([p, t]) => Number.isInteger(p) && Number.isInteger(t) && t > 0,
  ],
  [
    'restaurant-staff-cost',
    'Restaurant staff cost',
    'Wages|Benefits and employer costs|Net sales',
    'Wages plus benefits divided by net sales × 100 for the same period.',
    (w, b, s) => (100 * (w + b)) / s,
    '%',
    ([, , s]) => s > 0,
  ],
  [
    'menu-pricing',
    'Menu pricing',
    'Recipe cost per portion|Target food cost percentage',
    'Portion cost divided by the target fraction. Check packaging, labour and tax separately.',
    (c, t) => (100 * c) / t,
    '₹',
    ([, t]) => t > 0 && t <= 100,
  ],
  [
    'restaurant-roi',
    'Restaurant ROI',
    'Incremental benefit before investment cost|Investment',
    'Benefit less investment, divided by investment × 100 over your chosen period. Use realised savings only.',
    (b, i) => (100 * (b - i)) / i,
    '%',
    ([, i]) => i > 0,
  ],
  [
    'restaurant-software-cost',
    'Restaurant software cost comparison',
    'A setup|A monthly total|B setup|B monthly total',
    'First-year A cost less B cost using setup and 12 monthly totals. Include usage fees. Positive means A costs more.',
    (a, m, b, n) => a + 12 * m - b - 12 * n,
  ],
  [
    'restaurant-daily-sales',
    'Restaurant daily sales',
    'Gross sales|Discounts|Refunds',
    'Gross sales less discounts and refunds for one trading day. Avoid double counting net adjustments.',
    (s, d, r) => s - d - r,
  ],
];
export const tools = specs.map(
  ([slug, label, fields, description, formula, unit = '₹', valid = () => true]) => ({
    path: '/tools/' + slug + '-calculator',
    kind: 'tool',
    title: label + ' calculator',
    fields: fields.split('|'),
    description,
    formula,
    unit,
    valid,
  }),
);
tools.push({
  path: '/tools/qr-code-generator',
  kind: 'qr',
  title: 'Restaurant menu QR code generator',
  description:
    'Turn a public HTTPS menu link into a downloadable QR code in your browser. This static code points to the same URL until you reprint it.',
});
export function calculate(tool, values) {
  const nums = values.map(Number);
  if (
    values.length !== tool.fields.length ||
    values.some((v) => String(v).trim() === '') ||
    nums.some((n) => !Number.isFinite(n) || n < 0) ||
    !tool.valid(nums)
  )
    return null;
  const result = tool.formula(...nums);
  return Number.isFinite(result) ? result : null;
}
