import { useEffect } from 'react';

function upsertMeta(name, content) {
  let tag = document.head.querySelector(`meta[name="${name}"]`);
  if (!content) {
    if (tag) tag.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/** Per-page <title>/<meta> — the job the $page_* variables did in includes/header.php. */
export default function Seo({ title, description = '', keywords = '', bodyClass }) {
  useEffect(() => {
    if (title) document.title = title;
    upsertMeta('description', description);
    upsertMeta('keywords', keywords);
  }, [title, description, keywords]);

  useEffect(() => {
    const fallback = 'bg-cream text-slate-900 antialiased';
    document.body.className = bodyClass || fallback;
    return () => {
      document.body.className = fallback;
    };
  }, [bodyClass]);

  return null;
}
