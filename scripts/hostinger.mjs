import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, renameSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';
import assert from 'node:assert/strict';

const env = loadEnv('production', process.cwd(), 'VITE_');
// This is the existing public, write-only Apps Script deployment. Never substitute a private token.
const endpoint = env.VITE_SHEET_WEBHOOK_URL;
assert(
  /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint || ''),
  'Set VITE_SHEET_WEBHOOK_URL to a public Apps Script /exec URL before packaging.',
);
const out = '.seo/hostinger';
const childEnv = {
  ...process.env,
  TNB_HOSTINGER_BUILD: '1',
  VITE_DEMO_PREVIEW: 'false',
  VITE_SITE_URL: 'https://tapnbite.com',
  VITE_SHEET_WEBHOOK_URL: endpoint,
};
for (const args of [['scripts/build.mjs', 'production'], ['scripts/check.mjs']]) {
  execFileSync(process.execPath, args, { stdio: 'inherit', env: childEnv });
}
const read = (f) => readFileSync(out + '/' + f, 'utf8');
const routes = JSON.parse(read('routes.json'));
assert(!routes.staging && !routes.paths.includes('/locations'));
assert(!read('request-demo.html').includes('Test only'));
assert(read('request-demo.html').includes('Your request will be sent directly'));
const js = readdirSync(out + '/assets')
  .filter((f) => f.endsWith('.js'))
  .map((f) => read('assets/' + f))
  .join('\n');
assert(js.includes(endpoint), 'Form endpoint missing');
assert(
  !/sk-[a-z0-9]{24,}|Bearer [a-z0-9_-]{24,}|BEGIN [A-Z ]*PRIVATE KEY|api\.deepseek\.com/i.test(js),
  'Unexpected private credential or provider detected',
);
const inputs = [
  '.htaccess',
  'robots.txt',
  'sitemap.xml',
  'feed.xml','help.xml','product.json',...['llms.txt','llms-full.txt'].filter(f=>existsSync(out+'/'+f)),
  'google375971aa549f584b.html',
  ...routes.paths.map((p) => (p === '/' ? 'index.html' : p.slice(1) + '.html')),
];
for (const folder of ['images', 'assets', 'optimized']) {
  for (const file of readdirSync(out + '/' + folder)) {
    if (!file.startsWith('.') && /\.(?:js|css|woff2|png|ico|webp|avif)$/.test(file))
      inputs.push(folder + '/' + file);
  }
}
for (const f of inputs) assert(existsSync(out + '/' + f), f);
mkdirSync('release', { recursive: true });
const tmp = resolve('.seo/hostinger-' + process.pid + '.zip');
execFileSync('zip', ['-q', '-X', tmp, ...inputs], { cwd: out });
execFileSync('unzip', ['-tq', tmp]);
const listed = execFileSync('unzip', ['-Z1', tmp], { encoding: 'utf8' }).trim().split('\n');
assert.deepEqual(listed.sort(), inputs.sort());
renameSync(tmp, 'release/tapnbite-hostinger.zip');
console.log(
  'Verified release/tapnbite-hostinger.zip with',
  inputs.length,
  'files at web root. Analytics enabled:',
  env.VITE_ENABLE_ANALYTICS === 'true',
);

// A self-contained alternative for a Hostinger Node web app, without any dev dependencies.
const { copyFileSync, mkdtempSync, writeFileSync } = await import('node:fs');
const staging = mkdtempSync(resolve('.seo/node-package-'));
const files = inputs.filter((f) => f !== '.htaccess');
execFileSync('unzip', [
  '-q',
  resolve('release/tapnbite-hostinger.zip'),
  '-x',
  '.htaccess',
  '-d',
  staging + '/dist',
]);
copyFileSync('scripts/hostinger-node.mjs', staging + '/server.mjs');
writeFileSync(staging + '/manifest.json', JSON.stringify({ ...routes, files }));
writeFileSync(
  staging + '/package.json',
  JSON.stringify({
    name: 'tapnbite-hostinger',
    version: '1.0.0',
    private: true,
    type: 'module',
    main: 'server.mjs',
    scripts: { start: 'node server.mjs', build: 'node --check server.mjs' },
    engines: { node: '>=22' },
  }),
);
const nodeZip = resolve('.seo/hostinger-node-' + process.pid + '.zip');
execFileSync('zip', ['-q', '-X', '-r', nodeZip, 'package.json', 'server.mjs', 'manifest.json', 'dist'], {
  cwd: staging,
});
execFileSync('unzip', ['-tq', nodeZip]);
renameSync(nodeZip, 'release/tapnbite-hostinger-node.zip');
console.log('Verified alternative Node archive release/tapnbite-hostinger-node.zip');
