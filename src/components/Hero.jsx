import DemoLink from './DemoLink.jsx';
import { priceLabel } from '../data/knowledge.js';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AnimatedText from './AnimatedText.jsx';
import MagneticLink from './MagneticLink.jsx';
import HeroBeams from './HeroBeams.jsx';
import { ArrowRight, Check } from './icons.jsx';
import { PingDot } from './ui.jsx';
import { EASE, EASE_EXPO, ScrollTrigger, driftBlob, gsap, prefersReducedMotion } from '../lib/animate.js';

const PILLS = ['No app download required', 'Table-specific QR codes', 'Kitchen display'];

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;

    const q = gsap.utils.selector(el);

    if (prefersReducedMotion()) {
      gsap.set(q('[data-hero]'), { opacity: 1, y: 0, scale: 1, clearProps: 'all' });
      return undefined;
    }

    const ctx = gsap.context(() => {
      // Seed start states with set() rather than using from(): a from() tween writes its
      // start state on creation, so if the timeline is ever killed before it plays (React
      // StrictMode remounts in dev do exactly this) the element stays stuck at opacity 0.
      // With set() + to(), both paths end visible — the animation finishes, or a context
      // revert restores the pre-set state.
      gsap.set(q('[data-hero="badge"]'), { y: 18, opacity: 0 });
      gsap.set(q('[data-hero="sub"]'), { y: 24, opacity: 0 });
      gsap.set(q('[data-hero="panel"]'), { y: 54, opacity: 0, scale: 0.97 });
      gsap.set(q('[data-hero="cta"]'), { y: 22, opacity: 0 });
      gsap.set(q('[data-hero="pill"]'), { y: 16, opacity: 0 });

      // One master timeline so the whole hero lands as a single choreographed moment
      // instead of five animations racing each other.
      const tl = gsap.timeline({ defaults: { ease: EASE } });

      tl.to(q('[data-hero="badge"]'), { y: 0, opacity: 1, duration: 0.7, ease: EASE_EXPO }, 0.1)
        // The headline words are animated by AnimatedText on its own delay; the copy
        // below slots in just behind them.
        .to(q('[data-hero="sub"]'), { y: 0, opacity: 1, duration: 0.9 }, 0.32)
        .to(q('[data-hero="panel"]'), { y: 0, opacity: 1, scale: 1, duration: 1.3, ease: EASE_EXPO }, 0.7)
        .to(q('[data-hero="cta"]'), { y: 0, opacity: 1, duration: 0.8, stagger: 0.09 }, 1.05)
        .to(q('[data-hero="pill"]'), { y: 0, opacity: 1, duration: 0.6, stagger: 0.07 }, 1.2);

      // Ambient drift on the background blobs, offset so they never move in lockstep.
      q('[data-blob]').forEach((blob, i) => {
        driftBlob(blob, { x: 46 - i * 12, y: 34 + i * 10, duration: 15 + i * 4, delay: i * 1.5 });
      });

      // No scroll parallax on the diagram panel — it stays put once it has landed.
    }, el);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
      // See the note in AnimatedText: never let a teardown strand the hero hidden.
      gsap.set(q('[data-hero]'), { clearProps: 'all' });
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-cream to-red-50/70 pt-16 pb-24 sm:pt-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.35]" />
      <div
        data-blob
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-brand-300/25 blur-3xl"
      />
      <div
        data-blob
        className="pointer-events-none absolute -right-16 top-40 h-96 w-96 rounded-full bg-ember-400/20 blur-3xl"
      />
      <div
        data-blob
        className="pointer-events-none absolute left-1/3 -bottom-24 h-72 w-72 rounded-full bg-brand-400/15 blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centred copy, mirroring the reference layout: message first, product diagram
            below it, then the actions. */}
        <div className="mx-auto max-w-3xl text-center">
          <div
            data-hero="badge"
            className="inline-flex items-center gap-2.5 rounded-full border border-brand-200/80 bg-white/80 px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm backdrop-blur"
          >
            <PingDot />
            India · {priceLabel}
          </div>

          <AnimatedText
            as="h1"
            className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight text-slate-900"
            text="QR Ordering for Your"
            highlight="Restaurant Floor"
            highlightClassName="text-gradient animate-gradient-x"
            immediate
            delay={0.1}
          />

          <p data-hero="sub" className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
            QR dine-in, takeaway and delivery orders, kitchen display, live tables and sales — wired into one admin
            panel for your team.
          </p>
        </div>

        <div data-hero="panel" className="mt-11">
          <HeroBeams />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <DemoLink />
          <MagneticLink
            to="/pricing"
            data-hero="cta"
            className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-ember-500 px-8 py-4 text-base font-semibold text-white shadow-glow transition-shadow duration-300 hover:shadow-glow-lg"
          >
            See Pricing
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticLink>
          <Link
            to="/features"
            data-hero="cta"
            className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-white/60 px-8 py-4 text-base font-semibold text-slate-700 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-white hover:text-brand-600"
          >
            Explore Features
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {PILLS.map((pill) => (
            <div
              key={pill}
              data-hero="pill"
              className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200/80 backdrop-blur"
            >
              <Check className="h-4 w-4 text-brand-500" />
              {pill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
