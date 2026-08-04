/**
 * Central GSAP setup. Everything animated on the site goes through here so easing,
 * durations and the reduced-motion guard stay consistent.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// One house curve, used everywhere. Slow start, decisive finish — reads as "designed"
// rather than "bouncy".
export const EASE = 'power3.out';
export const EASE_SOFT = 'power2.out';
export const EASE_EXPO = 'expo.out';

gsap.defaults({ ease: EASE, duration: 0.9 });

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Split a string into word spans wrapped in an overflow-hidden mask, so each word can
 * slide up from behind its own edge. This is the single biggest "expensive" cue in the
 * hero — plain fades read as templated.
 *
 * Returns the markup as an array of React-ready word objects; the caller renders them.
 */
export function toWords(text) {
  return String(text)
    .split(/(\s+)/)
    .filter((chunk) => chunk.trim() !== '')
    .map((word, i) => ({ word, key: `${i}-${word}` }));
}

/** Continuous, non-looping-feeling drift for the background blobs. */
export function driftBlob(el, { x = 40, y = 30, duration = 14, delay = 0 } = {}) {
  if (!el) return null;
  return gsap
    .timeline({ repeat: -1, yoyo: true, delay })
    .to(el, { x, y: -y, scale: 1.08, duration, ease: 'sine.inOut' })
    .to(el, { x: -x * 0.7, y: y * 0.6, scale: 0.95, duration: duration * 1.1, ease: 'sine.inOut' });
}

/**
 * Parallax an element as it scrolls through the viewport.
 * `strength` is in pixels of total travel.
 */
export function parallax(el, { strength = 60, scrub = 1 } = {}) {
  if (!el || prefersReducedMotion()) return null;
  return gsap.fromTo(
    el,
    { y: strength / 2 },
    {
      y: -strength / 2,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub },
    }
  );
}

/**
 * Pointer-follow tilt with a light glow that tracks the cursor. Returns a cleanup fn.
 * Skipped entirely on touch/coarse pointers, where it would just feel broken.
 */
export function attachTilt(el, { max = 8, scale = 1.02 } = {}) {
  if (!el || prefersReducedMotion()) return () => {};
  if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return () => {};
  }

  const quickX = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: EASE_SOFT });
  const quickY = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: EASE_SOFT });

  function onMove(e) {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    quickX(px * max * 2);
    quickY(-py * max * 2);
    el.style.setProperty('--glow-x', `${(px + 0.5) * 100}%`);
    el.style.setProperty('--glow-y', `${(py + 0.5) * 100}%`);
  }

  function onEnter() {
    gsap.to(el, { scale, duration: 0.5, ease: EASE_SOFT });
  }

  function onLeave() {
    quickX(0);
    quickY(0);
    gsap.to(el, { scale: 1, duration: 0.6, ease: EASE_SOFT });
  }

  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerenter', onEnter);
  el.addEventListener('pointerleave', onLeave);

  return () => {
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerenter', onEnter);
    el.removeEventListener('pointerleave', onLeave);
  };
}

/** Buttons that lean toward the cursor. Small effect, disproportionate polish. */
export function attachMagnetic(el, { strength = 0.28 } = {}) {
  if (!el || prefersReducedMotion()) return () => {};
  if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return () => {};
  }

  const moveX = gsap.quickTo(el, 'x', { duration: 0.4, ease: EASE_SOFT });
  const moveY = gsap.quickTo(el, 'y', { duration: 0.4, ease: EASE_SOFT });

  function onMove(e) {
    const r = el.getBoundingClientRect();
    moveX((e.clientX - (r.left + r.width / 2)) * strength);
    moveY((e.clientY - (r.top + r.height / 2)) * strength);
  }

  function onLeave() {
    moveX(0);
    moveY(0);
  }

  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerleave', onLeave);

  return () => {
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerleave', onLeave);
  };
}

/** Count a number up when it scrolls into view. */
export function countUp(el, to, { duration = 1.6, suffix = '', prefix = '' } = {}) {
  if (!el) return null;
  if (prefersReducedMotion()) {
    el.textContent = `${prefix}${to}${suffix}`;
    return null;
  }
  const state = { value: 0 };
  return gsap.to(state, {
    value: to,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = `${prefix}${Math.round(state.value)}${suffix}`;
    },
    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
  });
}

/**
 * Draw an SVG stroke on as it scrolls into view, using the dash-offset trick.
 * Works on any element with a getTotalLength() (path, line, polyline, circle).
 */
export function drawStroke(el, { duration = 1.1, delay = 0, start = 'top 85%', scrub = false } = {}) {
  if (!el) return null;
  const len = el.getTotalLength();

  if (prefersReducedMotion()) {
    gsap.set(el, { strokeDasharray: 'none', strokeDashoffset: 0 });
    return null;
  }

  gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
  return gsap.to(el, {
    strokeDashoffset: 0,
    duration,
    delay,
    ease: scrub ? 'none' : EASE,
    scrollTrigger: { trigger: el, start, once: !scrub, scrub: scrub ? 0.8 : false },
  });
}

/**
 * Loop a timeline builder with a pause between cycles. Used by the product demos so
 * they replay while a visitor is reading, without spinning when off-screen.
 */
export function loopWhenVisible(trigger, build, { repeatDelay = 1.2 } = {}) {
  if (!trigger || prefersReducedMotion()) return null;

  const tl = gsap.timeline({ repeat: -1, repeatDelay, paused: true });
  build(tl);

  ScrollTrigger.create({
    trigger,
    start: 'top 82%',
    end: 'bottom 18%',
    onEnter: () => tl.play(),
    onEnterBack: () => tl.play(),
    onLeave: () => tl.pause(),
    onLeaveBack: () => tl.pause(),
  });

  return tl;
}

export { gsap, ScrollTrigger };
