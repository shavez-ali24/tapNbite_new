import { useEffect, useRef } from 'react';
import { EASE_EXPO, ScrollTrigger, gsap, prefersReducedMotion } from '../lib/animate.js';

/**
 * Headline text where each word slides up from behind its own clipped edge.
 *
 * This is the effect that separates a designed hero from a templated one: a plain fade
 * moves the whole block, a per-word mask makes the type feel physically set. Each word
 * lives in an `overflow: hidden` span so nothing bleeds outside its line box.
 *
 * @param {string} text        Plain words to animate.
 * @param {boolean} immediate  Animate on mount (hero) instead of on scroll (sections).
 * @param {string} highlight   Optional trailing phrase rendered with the brand gradient.
 */
export default function AnimatedText({
  text,
  highlight,
  as: Tag = 'span',
  className = '',
  highlightClassName = 'text-gradient',
  immediate = false,
  delay = 0,
  stagger = 0.055,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const words = root.querySelectorAll('[data-word]');
    if (!words.length) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(words, { yPercent: 0, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.set(words, { yPercent: 115, opacity: 0, rotate: 2 });

      const tween = {
        yPercent: 0,
        opacity: 1,
        rotate: 0,
        duration: 1.1,
        ease: EASE_EXPO,
        stagger,
        delay,
      };

      if (immediate) {
        gsap.to(words, tween);
      } else {
        gsap.to(words, {
          ...tween,
          scrollTrigger: { trigger: root, start: 'top 86%', once: true },
        });
      }
    }, root);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
      // Belt and braces: revert alone can leave the seeded transform behind if the
      // effect is torn down before the tween plays (React StrictMode remounts do this
      // in dev), which strands words behind their overflow-hidden mask. Clearing every
      // GSAP-written property guarantees the text is readable no matter the ordering.
      gsap.set(words, { clearProps: 'all' });
    };
  }, [text, highlight, immediate, delay, stagger]);

  const render = (chunk, extraClass = '') =>
    String(chunk)
      .split(/\s+/)
      .filter(Boolean)
      .map((word, i) => (
        // The outer span is the mask; the inner one is what actually moves.
        <span key={`${extraClass}-${i}-${word}`} className="inline-flex overflow-hidden pb-[0.12em] align-bottom">
          <span data-word className={`inline-block will-change-transform ${extraClass}`}>
            {word}
          </span>
          <span className="inline-block">&nbsp;</span>
        </span>
      ));

  return (
    <Tag ref={ref} className={className}>
      {render(text)}
      {highlight ? render(highlight, highlightClassName) : null}
    </Tag>
  );
}
