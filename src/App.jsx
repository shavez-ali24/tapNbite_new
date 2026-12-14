import { lazy, Suspense } from 'react';
import { lookup, redirects } from './data/catalog.js';
import Seo from './components/Seo.jsx';
import Consent from './components/Consent.jsx';
import { Navigate } from 'react-router-dom';
const Resources = lazy(() => import('./pages/Resources.jsx'));
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

import { ScrollTrigger } from './lib/animate.js';
const Home = lazy(() => import('./pages/Home.jsx'));
const Features = lazy(() => import('./pages/Features.jsx'));
const Pricing = lazy(() => import('./pages/Pricing.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const ThankYou = lazy(() => import('./pages/ThankYou.jsx'));
import NotFound from './pages/NotFound.jsx';

/** Restores the browser behaviour the multi-page PHP site got for free. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  // Don't let the browser restore a previous scroll position over the top of ours.
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    if (hash) {
      // Anchor jumps keep the smooth glide — that one is a scroll within a page.
      //
      // The target may not exist for a few frames: following /#contact from another
      // route has to mount the whole home page first, and a single rAF can land before
      // the section is in the DOM. So retry for a short window instead of giving up.
      const id = hash.slice(1);
      let frames = 0;
      let raf = 0;
      let timer = 0;

      const tryScroll = () => {
        const target = document.getElementById(id);
        if (!target) {
          if (frames++ < 40) raf = requestAnimationFrame(tryScroll);
          return;
        }
        // Refresh first, then scroll on a later tick: ScrollTrigger.refresh() can move
        // the scroll position itself, which would cancel a smooth scroll already in
        // flight and leave the page sitting at the top.
        ScrollTrigger.refresh();
        timer = setTimeout(() => {
          // scroll-padding-top on <html> keeps the sticky header from covering it.
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      };

      raf = requestAnimationFrame(tryScroll);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(timer);
      };
    }

    // A new page must start at the top *immediately*. The stylesheet sets
    // `scroll-behavior: smooth` on <html>, which also applies to scrollTo() — so
    // without suppressing it the page slowly glides up from wherever the last one was
    // left, which reads as "it didn't go to the top". Suppress, jump, restore.
    // Restored synchronously, not in a rAF: scrollTo() applies with the style in force
    // at call time, so putting it back on the very next line is safe — and a rAF would
    // be cancelled by this effect's own cleanup on a fast navigation, leaking
    // `scroll-behavior: auto` onto <html> permanently and killing every smooth scroll
    // on the site.
    // `behavior: 'instant'` overrides the `scroll-behavior: smooth` on <html> outright.
    // Without it the stylesheet wins and the page glides up from wherever the previous
    // route was left, which reads as "it didn't go to the top".
    const jump = () => {
      try {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } catch {
        // Older engines reject the options form.
        window.scrollTo(0, 0);
      }
    };

    jump();

    // Re-assert after layout settles. Two things can move the page back: images
    // decoding (the document grows, and a clamped scroll position un-clamps) and
    // ScrollTrigger.refresh(), which saves and restores the scroll position around its
    // remeasure. Both land within a frame or two of the route change.
    const raf = requestAnimationFrame(jump);
    const timer = setTimeout(jump, 120);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const { pathname, search, hash } = useLocation();
  const p = lookup(pathname);
  const alias = redirects[pathname] || pathname.replace(/\/+$/, '') || '/';
  if (alias !== pathname && lookup(alias)) return <Navigate to={{ pathname: alias, search, hash }} replace />;

  return (
    <>
      <Seo />
      <ScrollManager />
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <Suspense fallback={<main id="main">Loading…</main>}>
              <Home />
            </Suspense>
          }
        />
        <Route
          path="/features"
          element={
            <Suspense fallback={<main id="main">Loading…</main>}>
              <Features />
            </Suspense>
          }
        />
        <Route
          path="/pricing"
          element={
            <Suspense fallback={<main id="main">Loading…</main>}>
              <Pricing />
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <Suspense fallback={<main id="main">Loading…</main>}>
              <About />
            </Suspense>
          }
        />
        <Route
          path="/thank-you"
          element={
            <Suspense fallback={<main id="main">Loading…</main>}>
              <ThankYou />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            p && p.path !== '/404' ? (
              <Suspense fallback={<main id="main">Loading…</main>}>
                <Resources key={pathname} p={p} />
              </Suspense>
            ) : (
              <NotFound />
            )
          }
        />
      </Routes>
      <Footer />
      <ChatWidget />
      <WhatsAppButton />
      <Consent />
    </>
  );
}
