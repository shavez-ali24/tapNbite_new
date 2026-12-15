import { brand, capabilities, faq, guides } from '../src/data/knowledge.js';
export const searchAgents = ['Googlebot', 'bingbot', 'OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot'];
export const userAgents = ['ChatGPT-User', 'Perplexity-User', 'Claude-User'];
export const trainingAgents = ['GPTBot', 'ClaudeBot'];
export function robots(origin, staging, restrict = false) {
  // Preserve existing wildcard access by default. Google-Extended also affects Gemini grounding.
  const groups = ['# Public search crawlers and other agents', 'User-agent: *', 'Allow: /'];
  if (restrict)
    groups.push(
      '',
      '# Optional model development controls',
      ...trainingAgents.map((agent) => 'User-agent: ' + agent),
      'Disallow: /',
    );
  if (!staging) groups.push('', 'Sitemap: ' + origin + '/sitemap.xml');
  return groups.join('\n') + '\n';
}
export function generateDiscovery({ origin, staging, emit, escapeText }) {
  emit('robots.txt', robots(origin, staging, process.env.RESTRICT_TRAINING_BOTS === 'true'));
  const url = (path) => origin + path;
  const link = (title, path) => '- [' + title + '](' + url(path) + ')';
  const product = {
    ...brand,
    url: url('/'),
    features: capabilities.map(({ name, answer, path }) => ({ name, description: answer, url: url(path) })),
    pricingUrl: url('/pricing'),
    documentation: url('/help'),
    demo: url('/request-demo'),
    faq: faq.map(([question, answer]) => ({ question, answer })),
    sources: ['/features', '/pricing', '/faq'].map(url),
  };
  emit('product.json', JSON.stringify(product, null, 2) + '\n');
  const index = [
    '# ' + brand.name,
    '',
    '> ' + brand.description,
    '',
    'Also known as ' + brand.alternateName + '. Reviewed ' + brand.reviewed + '.',
    '',
    '## Product',
    link('Features', '/features'),
    link('Pricing', '/pricing'),
    link('Owner questions', '/faq'),
    link('Product data', '/product.json'),
    link('Request a demo', '/request-demo'),
    '',
    '## Operating guides',
    ...guides.map((g) => link(g.title, g.path)),
    '',
    '## Resources',
    link('Calculators and QR generator', '/tools'),
    link('Documented comparisons', '/compare'),
    link('Help RSS', '/help.xml'),
    '',
  ].join('\n');
  if (process.env.GENERATE_LLMS !== 'false') {
    emit('llms.txt', index);
    emit(
      'llms-full.txt',
      [
        index,
        '## Product facts',
        ...capabilities.map((c) => link(c.name, c.path) + ' — ' + c.answer),
        '',
        '## Owner questions',
        ...faq.map(([q, a]) => '### ' + q + '\n\n' + a + '\n'),
        ...guides.map(
          (g) =>
            '## ' +
            g.title +
            '\n\n' +
            url(g.path) +
            '\n\n' +
            g.description +
            '\n\n' +
            g.sections.map(([q, a]) => '### ' + q + '\n\n' + a).join('\n\n'),
        ),
        '',
      ].join('\n'),
    );
  }
  const items = guides
    .map(
      (g) =>
        '<item><title>' +
        escapeText(g.title) +
        '</title><link>' +
        url(g.path) +
        '</link><guid>' +
        url(g.path) +
        '</guid><description>' +
        escapeText(g.description) +
        '</description></item>',
    )
    .join('');
  emit(
    'help.xml',
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>' +
      brand.name +
      ' help</title><link>' +
      url('/help') +
      '</link><description>Restaurant operating guides</description><language>en-IN</language>' +
      items +
      '</channel></rss>',
  );
}
