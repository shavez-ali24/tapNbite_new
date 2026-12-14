import { preview } from 'vite';
import { spawn } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
mkdirSync('.seo', { recursive: true });
const site = await preview({ preview: { host: '127.0.0.1', port: 4174, strictPort: true } });
try {
  if (JSON.parse(readFileSync('dist/routes.json')).staging)
    throw Error('Run npm run build before measuring production SEO');
  const child = spawn(
    'npm',
    [
      'exec',
      '--yes',
      '--package=node@22',
      '--package=lighthouse@13.8.0',
      '--',
      'lighthouse',
      'http://127.0.0.1:4174/',
      '--chrome-flags=--headless --disable-background-networking',
      '--quiet',
      '--output=json',
      '--output-path=.seo/lh.json',
    ],
    { stdio: 'inherit' },
  );
  const code = await new Promise((resolve) => child.on('exit', resolve));
  if (code) throw Error('Lighthouse failed ' + code);
  const r = JSON.parse(readFileSync('.seo/lh.json'));
  for (const c of Object.values(r.categories)) console.log(c.title, Math.round(100 * c.score));
  for (const key of [
    'largest-contentful-paint',
    'first-contentful-paint',
    'cumulative-layout-shift',
    'total-blocking-time',
  ])
    console.log(key, r.audits[key].displayValue);
  console.log(
    'Findings',
    Object.keys(r.audits)
      .filter((k) => r.audits[k].score === 0)
      .join(', '),
  );
  if (r.audits['is-crawlable'].score !== 1) throw Error('Production preview blocked indexing');
} finally {
  site.httpServer.close();
}
