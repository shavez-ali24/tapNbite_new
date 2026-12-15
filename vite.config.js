import { generateDiscovery } from './scripts/discovery.mjs';
import { verifiedComparisons } from './scripts/comparisons.mjs';
import { defineConfig } from 'vite';
import { articles } from './src/data/articles.js';
import react from '@vitejs/plugin-react';
import { existsSync, readFileSync } from 'node:fs';
let thisMode;
export default defineConfig(({ mode }) => ({
  define: { __VERIFIED_COMPARISONS__: JSON.stringify(verifiedComparisons()) },
  cacheDir: mode === 'local-review' ? 'node_modules/.vite-review' : 'node_modules/.vite',
  plugins: [
    react(),
    {
      name: 'editorial-gate',
      apply: 'build',
      configResolved(c) {
        thisMode = c.mode;
      },
      transform(_, id) {
        if (id.endsWith('/src/data/articles.js') && thisMode !== 'review')
          return (
            'export const articles=' +
            JSON.stringify(
              articles.filter(
                (p) => p.status === 'published' && p.published && Date.parse(p.published) <= Date.now(),
              ),
            )
          );
      },
    },
    {
      name: 'static-status',
      configureServer(server) {
        const files = new Map([['/demo-config.json', '{"enabled":false}']]);
        generateDiscovery({
          origin: 'https://tapnbite.com',
          staging: true,
          emit: (path, value) => files.set('/' + path, value),
          escapeText: (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
        });
        server.middlewares.use(async (req, res, next) => {
          res.setHeader('X-Robots-Tag', 'noindex');
          const { pathname } = new URL(req.url, 'http://localhost');
          if (files.has(pathname) && ['GET', 'HEAD'].includes(req.method)) {
            const mime = pathname.endsWith('.xml')
              ? 'application/rss+xml'
              : pathname.endsWith('.json')
                ? 'application/json'
                : 'text/plain';
            res.setHeader('Content-Type', mime + ';charset=utf-8');
            return res.end(files.get(pathname));
          }
          if (!req.headers.accept?.includes('text/html') || req.method !== 'GET') return next();
          if (pathname.startsWith('/@') || pathname.includes('.') || pathname.startsWith('/src/'))
            return next();
          try {
            const { lookup, redirects } = await server.ssrLoadModule('/src/data/catalog.js');
            const canonical = redirects[pathname] || pathname.replace(/\/+$/, '') || '/';
            if (lookup(canonical)) {
              if (pathname !== canonical) {
                res.writeHead(301, { Location: canonical });
                return res.end();
              }
              return next();
            }
            const page = await server.transformIndexHtml(pathname, readFileSync('index.html', 'utf8'));
            res.writeHead(404, { 'Content-Type': 'text/html;charset=utf-8', 'X-Robots-Tag': 'noindex' });
            res.end(page);
          } catch (error) {
            next(error);
          }
        });
      },
      configurePreviewServer(server) {
        const routeMap = JSON.parse(readFileSync('dist/routes.json'));
        server.middlewares.use((req, res, next) => {
          const { pathname, search } = new URL(req.url, 'http://localhost');
          if (routeMap.staging) res.setHeader('X-Robots-Tag', 'noindex');
          if (/^\/google[a-z0-9]+\.html$/.test(pathname) && existsSync('dist' + pathname)) return next();
          const target = routeMap.redirects[pathname] || pathname.replace(/\/+$/, '') || '/';
          if (!target.startsWith('//') && routeMap.paths.includes(target)) {
            if (target !== pathname) {
              res.writeHead(301, { Location: target + search });
              return res.end();
            }
            req.url = (target === '/' ? '/index' : target) + '.html' + search;
            return next();
          }
          if (/^\/[\w./-]+$/.test(pathname) && existsSync('dist' + pathname) && !pathname.endsWith('.html'))
            return next();
          res.writeHead(404, { 'Content-Type': 'text/html;charset=utf-8' });
          res.end(readFileSync('dist/404.html'));
        });
      },
    },
  ],
  ssr: { noExternal: ['gsap'] },
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.seo/**', '**/server/**', '**/netlify/**'],
    },
    host: 'localhost',
    port: 5174,
    strictPort: false,
  },
  preview: { host: 'localhost', port: 4173, strictPort: true },
}));
