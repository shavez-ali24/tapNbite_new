import Picture from '../components/Picture.jsx';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight } from './icons.jsx';
import { EASE_SOFT, gsap, prefersReducedMotion } from '../lib/animate.js';

const LINKS = [
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
];

const desktopClass = ({ isActive }) =>
  isActive
    ? 'nav-link text-sm font-semibold text-brand-600'
    : 'nav-link text-sm font-medium text-slate-700 transition-colors hover:text-brand-600';

const mobileClass = ({ isActive }) =>
  isActive
    ? 'mobile-link rounded-2xl bg-white px-5 py-4 text-lg font-semibold text-brand-600 shadow-sm ring-1 ring-brand-200/70'
    : 'mobile-link rounded-2xl px-5 py-4 text-lg font-semibold text-slate-700 transition-colors hover:bg-white/70 hover:text-brand-600';

export default function Header({ contactHref = '/#contact' }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const progressRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  // Elevation, scroll progress, and hide-on-scroll-down / reveal-on-scroll-up. The
  // last one buys back the full viewport while reading but keeps the CTA one flick away.
  useEffect(() => {
    const header = headerRef.current;
    const progress = progressRef.current;
    if (!header) return undefined;

    const scaleX = prefersReducedMotion() ? null : gsap.quickTo(progress, 'scaleX', { duration: 0.25, ease: 'none' });
    const slide = prefersReducedMotion() ? null : gsap.quickTo(header, 'yPercent', { duration: 0.45, ease: EASE_SOFT });

    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      header.setAttribute('data-scrolled', y > 12 ? 'true' : 'false');

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(y / max, 1) : 0;
      if (scaleX) scaleX(ratio);
      else if (progress) progress.style.transform = `scaleX(${ratio})`;

      if (slide) {
        const goingDown = y > lastY;
        // Only hide well past the hero, and never while the mobile menu is open.
        if (y > 420 && Math.abs(y - lastY) > 6) slide(goingDown && !open ? -100 : 0);
        if (y <= 420) slide(0);
      }

      lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      gsap.set(header, { yPercent: 0 });
    };
  }, [pathname, open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.matchMedia('(min-width: 768px)').matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', open);
    return () => document.body.classList.remove('overflow-hidden');
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header
        id="site-header"
        ref={headerRef}
        data-scrolled="false"
        className="sticky top-0 z-40 border-b border-orange-100/60 bg-cream/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center" aria-label="Tap N Bite home">
              <Picture src="/images/logo.png" style={{width:"auto"}} alt="Tap N Bite" className="site-logo h-12 sm:h-14" />
            </Link>
            <nav className="hidden md:flex items-center gap-9" aria-label="Main">
              {LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} className={desktopClass}>
                  {link.label}
                </NavLink>
              ))}
              <Link
                to={contactHref}
                className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-ember-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-500/45"
              >
                Request Demo
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </nav>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-xl p-2.5 text-slate-700 transition-colors hover:bg-orange-100/70 hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              <span className="sr-only">Toggle menu</span>
              {open ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
        <div
          id="scroll-progress"
          ref={progressRef}
          className="h-0.5 w-full bg-gradient-to-r from-brand-400 via-brand-500 to-ember-500"
          aria-hidden="true"
        />
      </header>

      {/* overflow-hidden matters: the panel inside parks at -translate-x-full while
          closed, and without clipping, that off-screen copy widens
          document.scrollWidth and the whole page scrolls sideways. */}
      <div
        id="mobile-nav"
        data-open={open ? 'true' : 'false'}
        className={`fixed inset-0 z-50 overflow-hidden md:hidden ${open ? '' : 'pointer-events-none'}`}
        aria-hidden={!open} inert={open?undefined:''}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 ease-out ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          id="mobile-nav-panel"
          className={`absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-red-50 transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-40" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-5 top-5 inline-flex items-center justify-center rounded-xl border-2 border-brand-500/80 bg-orange-50/90 p-2.5 text-slate-700 transition-colors hover:bg-orange-100 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
            aria-label="Close menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative flex h-full flex-col px-6 pb-8 pt-6 sm:px-8">
            <Link to="/" className="inline-flex items-center pr-16" onClick={() => setOpen(false)}>
              <Picture src="/images/logo.png" style={{width:"auto"}} alt="Tap N Bite" className="h-11" />
            </Link>
            <nav className="mt-10 flex flex-col gap-2" aria-label="Mobile">
              {LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} className={mobileClass} onClick={() => setOpen(false)}>
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <Link
              to={contactHref}
              onClick={() => setOpen(false)}
              className="mobile-cta btn-sheen mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-ember-500 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-brand-500/30"
            >
              Book a Free Demo
              <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
