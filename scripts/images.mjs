import sharp from 'sharp';
import { mkdirSync, readdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
mkdirSync('public/optimized', { recursive: true });
const images = {};
const names = {
  'Live-table': 'table-overview',
  'liveOrder-dashboard': 'live-orders',
  'menue-dahboard': 'menu-editor',
  'produvt-principle': 'product-principles',
  'revenue-dashborad': 'sales-report',
};
for (const file of readdirSync('public/images').filter(
  (f) => f.endsWith('.png') && !/^(2026|inverntory)/.test(f),
)) {
  const input = 'public/images/' + file;
  const { width, height } = await sharp(input).metadata();
  const name = names[file.slice(0, -4)] || file.slice(0, -4);
  const widths = [...new Set((name === 'logo' ? [320] : [480, 960, 1440]).map((w) => Math.min(width, w)))];
  images['/images/' + file] = { name, width, height, widths };
  for (const w of widths)
    for (const format of ['avif', 'webp']) {
      const out = 'public/optimized/' + name + '-' + w + '.' + format;
      if (!existsSync(out) || statSync(input).mtimeMs > statSync(out).mtimeMs)
        await sharp(input).resize(w).toFormat(format, { quality: 82, effort: 3 }).toFile(out);
    }
}
writeFileSync('src/data/images.generated.json', JSON.stringify(images, null, 2));
