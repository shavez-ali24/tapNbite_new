import Picture from '../components/Picture.jsx';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Plus } from './icons.jsx';
import { attachTilt, drawStroke, parallax } from '../lib/animate.js';

/** Small orange pill used above section headings. */
export function Badge({ children, className = '', dot = false, ping = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700 shadow-sm ${className}`}
    >
      {ping && <PingDot />}
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />}
      {children}
    </div>
  );
}

export function PingDot({ className = 'h-2 w-2', color = 'bg-brand-500' }) {
  return (
    <span className={`relative inline-flex ${className}`}>
      <span className={`absolute inline-flex h-full w-full rounded-full ${color} animate-pulse-ring`} />
      <span className={`relative inline-flex ${className} rounded-full ${color}`} />
    </span>
  );
}

/**
 * Gradient check bullet — repeated on features/pricing/about.
 *
 * With `draw`, the tick strokes itself on as the list scrolls in, which turns a plain
 * feature list into something that reads as being ticked off.
 */
export function CheckItem({ children, draw = false }) {
  const tickRef = useRef(null);

  useEffect(() => {
    if (!draw) return undefined;
    const tween = drawStroke(tickRef.current, { duration: 0.5, start: 'top 92%' });
    return () => {
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [draw]);

  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-ember-500 text-white shadow-sm shadow-brand-500/30">
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path ref={tickRef} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
        </svg>
      </span>
      <span className="text-slate-700">{children}</span>
    </li>
  );
}

export function MutedCheckItem({ children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-500">
        <Check className="h-3.5 w-3.5" strokeWidth="3" />
      </span>
      <span className="text-slate-600">{children}</span>
    </li>
  );
}

/** Square gradient icon tile used by the feature/value cards. */
export function IconTile({ children, className = 'h-14 w-14 rounded-2xl' }) {
  return (
    <div
      className={`mb-5 inline-flex items-center justify-center bg-gradient-to-br from-brand-500 to-ember-500 text-white shadow-lg shadow-brand-500/25 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3 ${className}`}
    >
      {children}
    </div>
  );
}

export function FaqItem({ question, answer, defaultOpen = false }) {
  return (
    <details
      className="faq group rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:border-brand-200 open:border-brand-200 open:shadow-card-hover"
      data-reveal=""
      open={defaultOpen}
    >
      <summary className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-bold text-slate-900">{question}</h3>
        <span className="faq-icon mt-0.5 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
          <Plus />
        </span>
      </summary>
      <p className="faq-body mt-3 text-slate-600">{answer}</p>
    </details>
  );
}

/** Full-width gradient call-to-action panel closing features/pricing/about. */
export function CtaBanner({ title, body, ctaLabel, ctaTo }) {
  return (
    <div
      className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 via-brand-600 to-ember-600 p-12 text-center text-white shadow-glow-lg"
      data-reveal="scale"
    >
      <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-black/10 blur-2xl" />
      <div className="relative">
        <h2 className="mb-4 text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
        <p className="mx-auto mb-8 max-w-2xl text-xl text-white/90">{body}</p>
        <Link
          to={ctaTo}
          className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-brand-600 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
        >
          {ctaLabel}
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

/**
 * Screenshot in the thick white frame with the blurred gradient halo behind it.
 *
 * The image drifts against the scroll (`parallax`) so alternating feature rows read as
 * layered rather than flat, and tilts toward the pointer on hover.
 */
export function ScreenshotFrame({ src, alt, reveal, className = '', hover = true, order = '', drift = 54 }) {
  const imageRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const tween = drift ? parallax(imageRef.current, { strength: drift }) : null;
    const detach = hover ? attachTilt(frameRef.current, { max: 5, scale: 1.015 }) : () => {};
    return () => {
      tween?.scrollTrigger?.kill();
      tween?.kill();
      detach();
    };
  }, [drift, hover]);

  return (
    <div className={`relative ${order} [perspective:1100px]`} data-reveal={reveal}>
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-brand-400 to-ember-500 opacity-20 blur-2xl" />
      <div
        ref={frameRef}
        className={`tilt-card group relative overflow-hidden rounded-[1.5rem] border-8 border-white shadow-2xl ${className}`}
      >
        <Picture ref={imageRef} src={src} alt={alt} className="w-full h-auto scale-[1.08] will-change-transform" />
      </div>
    </div>
  );
}
