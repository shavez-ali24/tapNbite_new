import { brand, capabilities } from '../data/knowledge.js';
import { origin, crumbs, indexable, staging } from '../data/catalog.js';
export const escapeText = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
export const imageFor = (p) => origin + '/images/' + (p.image || 'logo') + '.png';
export function schema(p) {
  const url = origin + p.path,
    org = { '@id': origin + '/#org' },
    site = { '@id': origin + '/#website' };
  const graph = [
    {
      ...org,
      '@type': 'Organization',
      name: brand.name,
      alternateName: brand.alternateName,
      email: brand.email,
      url: origin + '/',
      logo: origin + '/images/logo.png',
    },
    { ...site, '@type': 'WebSite', url: origin + '/', name: brand.name, publisher: org },
    {
      '@type': 'WebPage',
      url,
      name: p.title,
      description: p.description,
      isPartOf: site,
      inLanguage: 'en-IN',
      primaryImageOfPage: { '@type': 'ImageObject', url: imageFor(p) },
    },
  ];
  if (p.path !== '/')
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs(p).map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: i ? c.title : 'Home',
        item: origin + c.path,
      })),
    });
  if (['/', '/features', '/pricing', '/help'].includes(p.path) || p.kind === 'product' || p.kind === 'guide')
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': origin + '/#software',
      alternateName: brand.alternateName,
      description: brand.description,
      featureList: capabilities.map((c) => c.name),
      name: brand.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web browser',
      publisher: org,
      url: origin + '/',
    });
  if (p.kind === 'guide')
    graph.push({
      '@type': 'TechArticle',
      headline: p.title,
      description: p.description,
      author: org,
      publisher: org,
      dateModified: p.updated,
      mainEntityOfPage: url,
      about: { '@id': origin + '/#software' },
    });
  if (p.faq)
    graph.push({
      '@type': 'FAQPage',
      mainEntity: p.faq.map(([name, text]) => ({
        '@type': 'Question',
        name,
        acceptedAnswer: { '@type': 'Answer', text },
      })),
    });
  if (p.kind === 'article')
    graph.push({
      '@type': 'BlogPosting',
      headline: p.title,
      author: org,
      publisher: org,
      datePublished: p.published || undefined,
      dateModified: p.updated,
      image: imageFor(p),
      mainEntityOfPage: url,
    });
  return { '@context': 'https://schema.org', '@graph': graph };
}
export function head(p) {
  const title = p.path === '/' ? p.title : p.title + ' | Tap N Bite',
    url = origin + p.path;
  const meta = {
    description: p.description,
    robots: staging || !indexable(p) ? 'noindex,follow' : 'index,follow',
    'og:title': title,
    'og:description': p.description,
    'og:url': url,
    'og:type': p.kind === 'article' ? 'article' : 'website',
    'og:image': imageFor(p),
    'og:image:alt': p.alt || 'Tap N Bite logo',
    'og:locale': 'en_IN',
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': p.description,
    'twitter:image': imageFor(p),
  };
  return (
    '<title data-seo>' +
    escapeText(title) +
    '</title><link data-seo rel="canonical" href="' +
    escapeText(url) +
    '">' +
    Object.entries(meta)
      .map(
        ([key, val]) =>
          '<meta data-seo ' +
          (key.startsWith('og:') ? 'property' : 'name') +
          '="' +
          key +
          '" content="' +
          escapeText(val) +
          '">',
      )
      .join('') +
    '<script data-seo type="application/ld+json">' +
    JSON.stringify(schema(p)).replaceAll('<', '\\u003c') +
    '</script>'
  );
}
