import { readdirSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
for (const f of readdirSync('dist/assets').filter((f) => /\.(js|css)$/.test(f))) {
  const buf = readFileSync('dist/assets/' + f);
  console.log(f, buf.length, 'bytes', gzipSync(buf).length, 'gzip');
  if (/sk-[a-z0-9]{24,}|Bearer [a-z0-9_-]{24,}/i.test(buf.toString()))
    throw Error('Check bundled credential');
}
