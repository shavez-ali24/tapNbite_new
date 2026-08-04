import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Replaces the IntersectionObserver block that used to live in includes/footer.php.
 * Re-runs on every navigation so freshly mounted sections get observed.
 */
export default function useScrollReveal(selector = '[data-reveal]') {
  const { pathname } = useLocation();

  useEffect(() => {
    const items = Array.from(document.querySelectorAll(selector));
    if (!items.length) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
    );

    items.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      // Stagger siblings so rows and grids cascade instead of popping at once.
      let delay = el.getAttribute('data-reveal-delay');
      if (delay === null && el.parentElement) {
        const index = Array.prototype.indexOf.call(el.parentElement.children, el);
        delay = Math.min(index * 70, 350);
      }
      if (delay) el.style.transitionDelay = `${delay}ms`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname, selector]);
}
