import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { EASE, ScrollTrigger, gsap, prefersReducedMotion } from '../lib/animate.js';

/**
 * Scroll reveal for every `[data-reveal]` element, driven by GSAP ScrollTrigger.
 *
 * Keeps the markup contract the old IntersectionObserver version used
 * (`data-reveal`, `data-reveal="left|right|scale|fade"`, `data-reveal-delay`) so pages
 * did not need rewriting — but GSAP gives real easing, per-row stagger via batching,
 * and it refreshes correctly after route changes and image decode.
 *
 * CSS only sets `opacity: 0` on `[data-reveal]` to stop a flash before this runs; every
 * transform below is owned by GSAP.
 */
const FROM = {
  '': { y: 36, opacity: 0 },
  up: { y: 36, opacity: 0 },
  left: { x: -48, opacity: 0 },
  right: { x: 48, opacity: 0 },
  scale: { scale: 0.94, opacity: 0 },
  fade: { opacity: 0 },
};

// Narrow viewports get a vertical offset instead of a horizontal one.
// Two reasons: a 48px sideways slide is barely legible on a phone, and — more
// importantly — an element parked at x: ±48 sits outside the viewport until it is
// scrolled into view, which makes the whole page pannable sideways. That is what
// produced the empty strip beside the hero on mobile.
const FROM_NARROW = {
  '': { y: 28, opacity: 0 },
  up: { y: 28, opacity: 0 },
  left: { y: 28, opacity: 0 },
  right: { y: 28, opacity: 0 },
  scale: { scale: 0.96, opacity: 0 },
  fade: { opacity: 0 },
};

export default function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const items = gsap.utils.toArray('[data-reveal]');
    if (!items.length) return undefined;

    if (prefersReducedMotion()) {
      items.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const narrow = !window.matchMedia('(min-width: 768px)').matches;
    const table = narrow ? FROM_NARROW : FROM;

    const ctx = gsap.context(() => {
      // Seed every start state up front so nothing can flash at its final position.
      items.forEach((el) => gsap.set(el, table[el.getAttribute('data-reveal') || ''] ?? table['']));

      // Batching groups elements that enter together, so a grid row cascades instead of
      // each card firing its own independent trigger.
      ScrollTrigger.batch(items, {
        interval: 0.12,
        batchMax: 4,
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          batch.forEach((el) => el.classList.add('is-visible'));
          gsap.to(batch, {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: EASE,
            stagger: 0.09,
            overwrite: 'auto',
            delay: Number(batch[0].getAttribute('data-reveal-delay') || 0) / 1000,
          });
        },
      });
    });

    // Screenshots change layout height as they decode, which would otherwise leave
    // triggers measured against stale positions.
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.removeEventListener('load', onLoad);
      cancelAnimationFrame(raf);
      ctx.revert();
      // Guarantee nothing is left offset or invisible if this tears down early.
      gsap.set(items, { clearProps: 'all' });
      items.forEach((el) => el.classList.add('is-visible'));
    };
  }, [pathname]);
}
