import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { lookup } from '../data/catalog.js';
import { head } from '../lib/head.js';
export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const p = lookup(pathname) || lookup('/404');
    document.head.querySelectorAll('[data-seo]').forEach((node) => node.remove());
    document.head.insertAdjacentHTML('beforeend', head(p));
    document.body.className =
      p.path === '/thank-you'
        ? 'min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 text-slate-900 antialiased'
        : 'bg-cream text-slate-900 antialiased';
  }, [pathname]);
  return null;
}
