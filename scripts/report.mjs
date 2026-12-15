import { aiEvents } from '../src/lib/ai-referral.js';
// Manual, read-only reporting. Never serve this directory through Vite.
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { articles } from '../src/data/articles.js';
import { escape } from 'node:querystring';
const {
  GOOGLE_ACCESS_TOKEN: token,
  GA4_PROPERTY_ID: property,
  GSC_SITE: site = 'https://tapnbite.com/',
} = process.env;
const period = process.argv[2] || 'weekly';
const days = { daily: 1, weekly: 7, monthly: 30 }[period];
if (!days) throw Error('Choose daily, weekly or monthly');
const date = (n) => new Date(Date.now() - 86400000 * n).toISOString().slice(0, 10);
const range = (n) => ({ startDate: date(2 + days * (n + 1)), endDate: date(3 + days * n) });
const privateDir = '.seo/private';
mkdirSync(privateDir, { recursive: true, mode: 0o700 });
const read = (f) => (existsSync(f) ? JSON.parse(readFileSync(f)) : null);
const report = { period, current: range(0), previous: range(1), generated: new Date().toISOString() };
const redact = (s) => String(s).replace(/\S*@\S*|(?:\+?\d[ .()-]*){7,}/g, '[redacted]');
async function post(url, body) {
  const r = await fetch(url, {
    method: 'POST',
    redirect: 'error',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) throw Error('Reporting API status ' + r.status);
  return r.json();
}
const search = async (dimensions, n = 0) => {
  const result = await post(
    'https://www.googleapis.com/webmasters/v3/sites/' + escape(site) + '/searchAnalytics/query',
    { ...range(n), dimensions, rowLimit: 1000 },
  );
  return (result.rows || []).map(({ keys = [], clicks, impressions, ctr, position }) => ({
    label: keys.map((k) => redact(k.split('?')[0])).join(' · '),
    clicks,
    impressions,
    ctr,
    position,
  }));
};
async function analytics(dimensions, metrics, n = 0, dimensionFilter) {
  const r = await post('https://analyticsdata.googleapis.com/v1beta/properties/' + property + ':runReport', {
    dateRanges: [range(n)],
    dimensions: dimensions.map((name) => ({ name })),
    metrics: metrics.map((name) => ({ name })),
    dimensionFilter,
    limit: '100',
  });
  return (r.rows || []).map((row) =>
    Object.fromEntries([
      ...dimensions.map((name, i) => [name, redact(row.dimensionValues[i].value.split('?')[0])]),
      ...metrics.map((name, i) => [name, Number(row.metricValues[i].value)]),
    ]),
  );
}
const routes = read('dist/routes.json');
try {
  execFileSync(process.execPath, ['scripts/check.mjs'], { stdio: 'pipe' });
  report.localHealth = 'Static links, sitemap and SEO checks passed';
} catch {
  report.localHealth = 'Rebuild and run check:seo to diagnose';
}
const lh = read('.seo/lh.json');
if (lh)
  report.lab = {
    measured: lh.fetchTime,
    LCPms: lh.audits['largest-contentful-paint'].numericValue,
    CLS: lh.audits['cumulative-layout-shift'].numericValue,
    TBTms: lh.audits['total-blocking-time'].numericValue,
  };
report.editorial = articles.map((a) => ({
  path: a.path,
  status: a.status,
  updated: a.updated,
  review: a.updated < date(90),
}));
if (process.env.CHECK_LIVE === 'true') {
  report.http = [];
  for (const path of [
    '/',
    '/robots.txt',
    '/sitemap.xml',
    '/google375971aa549f584b.html',
    ...(process.env.CHECK_PUBLISHED_PATHS || '').split(',').filter((p) => routes?.paths.includes(p)),
  ]) {
    const start = performance.now();
    try {
      const r = await fetch('https://tapnbite.com' + path, {
        redirect: 'manual',
        signal: AbortSignal.timeout(10000),
      });
      const body = await r.text();
      report.http.push({
        path,
        status: r.status,
        ms: Math.round(performance.now() - start),
        unexpected: path.endsWith('.html')
          ? body !== 'google-site-verification: ' + path
          : path.endsWith('.xml')
            ? !body.includes('<urlset')
            : path.endsWith('.txt')
              ? !body.includes('Sitemap:')
              : !body.includes('href="https://tapnbite.com' + path + '"') ||
                /name="robots" content="noindex/.test(body),
      });
    } catch {
      report.http.push({ path, status: 'unavailable' });
    }
  }
}
let failed = false;
if (token) {
  try {
    report.search = await search([]);
    report.previousSearch = await search([], 1);
    const queries = await search(['query']);
    report.topQueries = queries.slice(0, 25);
    report.pages = (await search(['page'])).slice(0, 25);
    report.lowCTR = queries.filter((q) => q.impressions >= 100 && q.ctr < 0.02);
    report.opportunities = (await search(['query', 'page'])).filter(
      (q) => q.position >= 4 && q.position <= 20,
    );
    const prior = new Map((await search(['query'], 1)).map((q) => [q.label, q.position]));
    report.movement = queries
      .filter((q) => prior.has(q.label))
      .map((q) => ({ query: q.label, placesGained: prior.get(q.label) - q.position }))
      .sort((a, b) => b.placesGained - a.placesGained);
    if (process.env.INSPECT_PUBLISHED_PATH) {
      const path = process.env.INSPECT_PUBLISHED_PATH;
      if (
        !routes.paths.includes(path) ||
        routes.staging ||
        !report.http?.some((r) => r.path === path && r.status === 200 && !r.unexpected)
      )
        throw Error('Inspect only a validated live path');
      const r = await post('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
        inspectionUrl: 'https://tapnbite.com' + path,
        siteUrl: site,
      });
      const { verdict, coverageState, lastCrawlTime } = r.inspectionResult.indexStatusResult;
      report.inspection = { path, verdict, coverageState, lastCrawlTime };
    }
  } catch (e) {
    failed = true;
    report.searchError = e.message;
  }
  if (/^\d+$/.test(property || ''))
    try {
      const organic = {
        filter: {
          fieldName: 'sessionDefaultChannelGroup',
          stringFilter: { matchType: 'EXACT', value: 'Organic Search' },
        },
      };
      report.audience = await analytics([], ['totalUsers', 'sessions']);
      report.organic = await analytics([], ['totalUsers', 'sessions'], 0, organic);
      report.priorOrganic = await analytics([], ['totalUsers', 'sessions'], 1, organic);
      const users = report.organic[0]?.totalUsers,
        prior = report.priorOrganic[0]?.totalUsers;
      if (prior && users != null) report.organicGrowthPercent = (users / prior - 1) * 100;
      if (days === 30 && users != null) report.organicGoalPercent = users / 10000;
      for (const dimension of ['city', 'country', 'deviceCategory', 'sessionSourceMedium', 'landingPage'])
        report[dimension] = await analytics([dimension], ['totalUsers', 'sessions']);
      report.events = await analytics(['eventName'], ['eventCount', 'totalUsers'], 0, {
        filter: {
          fieldName: 'eventName',
          inListFilter: {
            values: [
              'demo_click',
              'form_submission_success',
              'request_demo',
              'generate_lead',
              'whatsapp_click',
              'chatbot_lead',
              'form_submission_failure',
            ],
          },
        },
      });
      const aiFilter = { filter: { fieldName: 'eventName', inListFilter: { values: aiEvents } } };
      report.aiTraffic = await analytics(['eventName'], ['eventCount', 'totalUsers'], 0, aiFilter);
      report.priorAiTraffic = await analytics(['eventName'], ['eventCount', 'totalUsers'], 1, aiFilter);
      const leads = report.events.find((e) => e.eventName === 'generate_lead');
      if (leads && report.audience[0]?.totalUsers)
        report.leadUserPercent = (100 * leads.totalUsers) / report.audience[0].totalUsers;
    } catch (e) {
      failed = true;
      report.gaError = e.message;
    }
}
const business = read(privateDir + '/' + period + '-verified.json');
if (
  business &&
  business.endDate === report.current.endDate &&
  business.startDate === report.current.startDate
) {
  report.verified = {};
  for (const k of [
    'qualifiedLeads',
    'bookedDemos',
    'newPaidCustomers',
    'attributedRevenueINR',
    'acquisitionSpendINR',
    'installationsYearToDate',
    'confirmedWhatsappEnquiries',
  ])
    if (Number.isFinite(business[k]) && business[k] >= 0) report.verified[k] = business[k];
  const v = report.verified;
  if (v.installationsYearToDate != null) v.installationGoalPercent = v.installationsYearToDate / 20;
  if (v.newPaidCustomers && v.acquisitionSpendINR != null)
    v.acquisitionCostINR = v.acquisitionSpendINR / v.newPaidCustomers;
}
report.pending = [
  !token && 'Google read-only OAuth',
  !property && 'GA4 property',
  !report.verified && 'Verified aggregate sales and lead outcomes',
  !report.http && 'Live availability checks disabled',
  'Field Core Web Vitals require verified field data',
].filter(Boolean);
const safe = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function section([label, value]) {
  let rows = Array.isArray(value) ? value : [value];
  if (!rows.length) return '';
  if (typeof rows[0] !== 'object') rows = rows.map((value) => ({ value }));
  const keys = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  return (
    '<section><h2>' +
    safe(label) +
    '</h2><table><tr>' +
    keys.map((k) => '<th>' + safe(k) + '</th>').join('') +
    '</tr>' +
    rows
      .slice(0, 50)
      .map((r) => '<tr>' + keys.map((k) => '<td>' + safe(r[k] ?? '') + '</td>').join('') + '</tr>')
      .join('') +
    '</table></section>'
  );
}
const html =
  '<!doctype html><meta charset="UTF-8"><meta name="robots" content="noindex"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><title>Tap N Bite private report</title><style>body{font:16px system-ui;background:#fffaf4;color:#202535;margin:5vw}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:20px}section{background:white;padding:16px;border-radius:18px;max-height:380px;overflow:auto;border-top:4px solid #f97316}td,th{text-align:left;padding:8px;border-bottom:1px solid #eee}h2{font-size:18px}</style><h1>Tap N Bite · ' +
  period +
  ' review</h1><p>Private · Missing sources are omitted. Tables show up to 50 rows. Search CTR is a fraction.</p><main>' +
  Object.entries(report).map(section).join('') +
  '</main>';
for (const [ext, data] of [
  ['html', html],
  ['json', JSON.stringify(report, null, 2)],
])
  writeFileSync(privateDir + '/' + period + '.' + ext, data, { mode: 0o600 });
console.log('Local report saved in .seo/private/' + period + '.html');
if (failed) process.exitCode = 1;
