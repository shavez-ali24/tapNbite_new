// Optional standalone Node host. Only the files in the release manifest are public.
import { demoHandler } from './server/demo.js';
import { createServer } from 'node:http';
import { readFileSync, createReadStream } from 'node:fs';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const manifest = JSON.parse(readFileSync(new URL('./manifest.json', import.meta.url), 'utf8'));
const files = new Map(manifest.files.map((f) => ['/' + f, f]));
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.webp': 'image/webp',
};
export function host(demo = demoHandler()) {
  return createServer((req, res) => {
    if (req.url === '/api/demo' || req.url === '/demo-config.json') {
      return demo(req, res).catch(() => res.destroy());
    }
    const end = (status, headers = {}) => {
      res.writeHead(status, headers);
      res.end();
    };
    if (!['GET', 'HEAD'].includes(req.method)) return end(405, { Allow: 'GET, HEAD' });
    let path, search;
    try {
      const url = new URL('https://tapnbite.com' + req.url);
      path = decodeURIComponent(url.pathname);
      search = url.search;
    } catch {
      return end(400);
    }
    if (!path.startsWith('/') || /[\x00-\x1f\\]/.test(path)) return end(400);
    const clean = path.replace(/\/+$/, '') || '/';
    const target = manifest.redirects[clean] || clean;
    const page = manifest.paths.includes(target);
    const canonicalHost =
      req.headers.host === 'www.tapnbite.com' ||
      (req.headers.host === 'tapnbite.com' && req.headers['x-forwarded-proto'] === 'http');
    if ((page && path !== target) || canonicalHost) {
      return end(301, { Location: 'https://tapnbite.com' + (page ? target : encodeURI(path)) + search });
    }
    const name = page ? (target === '/' ? 'index.html' : target.slice(1) + '.html') : files.get(path);
    const file = name || '404.html';
    const headers = {
      'Content-Type': mime[extname(file)] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': file.startsWith('assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    };
    res.writeHead(name ? 200 : 404, headers);
    if (req.method === 'HEAD') return res.end();
    createReadStream(fileURLToPath(new URL('./dist/' + file, import.meta.url)))
      .on('error', () => res.destroy())
      .pipe(res);
  });
}
if (process.argv[1] === fileURLToPath(import.meta.url))
  host().listen(Number(process.env.PORT || 3000), '0.0.0.0');
