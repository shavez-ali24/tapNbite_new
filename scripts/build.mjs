import { generateDiscovery } from './discovery.mjs';
import { build } from 'vite';
import { copyFileSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
const mode =
  process.argv[2] || (process.env.CONTEXT && process.env.CONTEXT !== 'production' ? 'staging' : 'production');
if (!['production', 'staging', 'review'].includes(mode)) throw Error('Unknown mode');
// Keep the live Hostinger bundle separate from the local preview.
const output = process.env.TNB_HOSTINGER_BUILD === '1' ? '.seo/hostinger' : 'dist';
await build({ mode, build: { outDir: output, copyPublicDir: false } });
// Do not ship the source-media archive, including staff records and unapproved portraits.
for (const folder of ['images', 'optimized']) mkdirSync(output + '/' + folder, { recursive: true });
for (const file of [
  'google375971aa549f584b.html',
  'images/favicon.ico',
  'images/logo.png',
  'images/Live-table.png',
  'images/inventory-ui.png',
  ...readdirSync('public/optimized')
    .filter((f) => /^(logo|table-overview|inventory-ui)-\d+\.(webp|avif)$/.test(f))
    .map((f) => 'optimized/' + f),
]) {
  copyFileSync('public/' + file, output + '/' + file);
}
await build({
  mode,
  build: {
    ssr: 'src/render.jsx',
    outDir: '.seo/ssr',
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: 'render.mjs' } },
  },
});
const { render, head, pages, indexable, origin, escapeText, redirects, posts, staging, imageFor } =
  await import('../.seo/ssr/render.mjs');
const template = readFileSync(output + '/index.html', 'utf8');
function emit(path, text) {
  const file = output + '/' + path;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}
const fonts = readdirSync(output + '/assets')
  .filter((f) => f.includes('-latin-wght-normal-'))
  .map((f) => '<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/' + f + '">')
  .join('');
const paths = pages.map((p) => p.path);
for (const p of pages) {
  const file = p.path === '/' ? 'index.html' : p.path.slice(1) + '.html';
  if (p.path !== '/404') {
    redirects['/' + file] = p.path;
    if (['/', '/pricing', '/features', '/about', '/thank-you'].includes(p.path))
      redirects['/' + file.replace('.html', '.php')] = p.path;
  }
  const body = await render(p.path);
  const html = template
    .replace('<!--seo-->', () => fonts + head(p))
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
  if (mode === 'production' && indexable(p) && !html.includes('name="robots" content="index,follow"'))
    throw Error('Unexpected production noindex');
  if (!html.includes('data-seo') || !html.includes('<main')) throw Error('Template injection failed ' + file);
  emit(file, html);
  // Directory indexes keep direct navigation working on static hosts without rewrite support.
  if (p.path !== '/' && p.path !== '/404') {
    emit(p.path.slice(1) + '/index.html', html);
    redirects[p.path + '/index.html'] = p.path;
  }
}
if (
  readFileSync(output + '/google375971aa549f584b.html', 'utf8') !==
  'google-site-verification: google375971aa549f584b.html'
)
  throw Error('Google token changed');
emit(
  'font-licenses.txt',
  ['inter', 'outfit'].map(font => readFileSync('node_modules/@fontsource-variable/' + font + '/LICENSE','utf8')).join('\n\n'),
);
emit('demo-config.json', JSON.stringify({ enabled: false }));
emit(
  'routes.json',
  JSON.stringify({ paths, redirects, staging, llms: process.env.GENERATE_LLMS !== 'false' }),
);
const xml = '<?xml version="1.0" encoding="UTF-8"?>';
const urls = pages.filter(indexable);
if (urls.length > 50000) throw Error('Split sitemap and generate an index');
emit(
  'sitemap.xml',
  xml +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' +
    urls
      .map(
        (p) =>
          '<url><loc>' +
          origin +
          p.path +
          '</loc>' +
          (p.image ? '<image:image><image:loc>' + imageFor(p) + '</image:loc></image:image>' : '') +
          '</url>',
      )
      .join('\n') +
    '</urlset>',
);
generateDiscovery({ origin, staging, emit, escapeText });
emit(
  'feed.xml',
  xml +
    '<rss version="2.0"><channel><title>Tap N Bite</title><link>' +
    origin +
    '/</link><description>Restaurant operations</description>' +
    posts
      .filter((p) => p.status === 'published')
      .map(
        (p) =>
          '<item><title>' +
          escapeText(p.title) +
          '</title><description>' +
          escapeText(p.description) +
          '</description><link>' +
          origin +
          p.path +
          '</link><guid>' +
          origin +
          p.path +
          '</guid><pubDate>' +
          new Date(p.published).toUTCString() +
          '</pubDate></item>',
      )
      .join('') +
    '</channel></rss>',
);
const entries = Object.entries(redirects);
emit(
  '_redirects',
  entries
    .map(([a, b]) => a + ' ' + b + ' 301!')
    .concat(paths.filter((p) => p !== '/').map((p) => p + ' ' + p + '.html 200'))
    .join('\n') + '\n/* /404.html 404\n',
);
const apache = readFileSync('public/.htaccess', 'utf8');
emit(
  '.htaccess',
  apache +
    '\n' +
    entries
      .map(
        ([a, b]) =>
          'RewriteCond %{THE_REQUEST} "\\s' +
          a.replaceAll('.', '\\.') +
          '[?\\s]"\nRewriteRule ^' +
          a.slice(1).replaceAll('.', '\\.') +
          '$ ' +
          b +
          ' [R=301,L]',
      )
      .join('\n') +
    '\n' +
    paths
      .filter((p) => p !== '/')
      .map(
        (p) =>
          'RewriteRule ^' +
          p.slice(1) +
          '/$ ' +
          p +
          ' [R=301,L]\nRewriteRule ^' +
          p.slice(1) +
          '$ ' +
          p +
          '.html [L]',
      )
      .join('\n') +
    '\n',
);
emit(
  '_headers',
  '/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n' +
    (staging ? '/*\n  X-Robots-Tag: noindex\n' : ''),
);
console.log(mode, paths.length, 'routes', urls.length, 'sitemap entries');
