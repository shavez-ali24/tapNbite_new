import { useEffect, useRef } from 'react';
import Seo from '../components/Seo.jsx';
import AnimatedText from '../components/AnimatedText.jsx';
import { Check } from '../components/icons.jsx';
import { CtaBanner, IconTile, ScreenshotFrame } from '../components/ui.jsx';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../lib/animate.js';

const CARDS = [
  {
    title: 'Built for Real Service Hours',
    body: 'We designed the workflow to fit into busy lunch rushes and late-night service, with quick status changes and clear screens.',
    path: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Simple, Not Overwhelming',
    body: 'Tap N Bite focuses on the essentials: ordering, menu management, sales visibility, and basic staff roles, without unnecessary complexity.',
    path: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Future-Ready',
    body: 'With inventory and deeper analytics on the way, restaurants that start now will be ready for the next phase with no migration pain.',
    path: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
];

const PRINCIPLES = [
  { title: 'Fast to start', body: " – you don't need a designer or developer." },
  { title: 'Easy to train', body: ' – staff can learn the interface in minutes.' },
  { title: 'Owner control first', body: " – you decide what's visible and who can change what." },
  { title: 'Real-world friendly', body: ' – works on the devices you already own, in the browser.' },
];

export default function About() {
  const railRef = useRef(null);

  // Vertical rail that fills as the principles scroll past, so the list reads as a
  // progression rather than four disconnected cards.
  useEffect(() => {
    const el = railRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-rail-fill]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 72%', end: 'bottom 65%', scrub: 0.7 },
        }
      );
    }, el);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  return (
    <main id="main">
      <Seo
        title="About – Tap N Bite"
        description="Learn the story behind Tap N Bite, a QR code restaurant ordering system built for busy restaurant teams."
        keywords="Tap N Bite about, restaurant ordering platform, QR menu company, hospitality software, digital restaurant solutions, contactless dining, restaurant technology, food service innovation, Tap N Bite team"
      />

      {/* Page hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-cream to-red-50/70 pt-20 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.35]" />
        <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-brand-300/25 blur-3xl animate-blob" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-brand-200/80 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700 shadow-sm backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              Our Story
            </div>
            <AnimatedText
              as="h1"
              className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-slate-900"
              text="We're Building the Restaurant OS for"
              highlight="QR-First Dining"
              highlightClassName="text-gradient animate-gradient-x"
              immediate
              delay={0.15}
            />
            <p className="text-xl leading-relaxed text-slate-600">
              Tap N Bite started with a simple idea: ordering should be fast for guests, and fully controlled by restaurant
              owners—without needing a big IT team.
            </p>
          </div>
        </div>
      </section>

      {/* Why we built it */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div data-reveal="left">
              <h2 className="mb-6 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Why We Built Tap N Bite
              </h2>
              <div className="space-y-5 text-lg leading-relaxed text-slate-600">
                <p className="relative border-l-2 border-brand-200 pl-5">
                  Many restaurants today run on a mix of paper menus, messaging apps, and multiple disconnected tools. This
                  makes it easy to lose orders, miscommunicate, or forget what was sold last night.
                </p>
                <p className="relative border-l-2 border-brand-300 pl-5">
                  We designed Tap N Bite as a single, simple system where guests can place orders with a scan, and teams
                  can manage everything from one clean dashboard.
                </p>
              </div>
            </div>
            <ScreenshotFrame src="/images/team.png" alt="Team" reveal="right" />
          </div>
        </div>
      </section>

      {/* Value cards */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 to-red-50 py-24">
        <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {CARDS.map((card) => (
              <div
                key={card.title}
                data-reveal=""
                className="group rounded-3xl border border-white/80 bg-white p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <IconTile>
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={card.path} />
                  </svg>
                </IconTile>
                <h3 className="mb-3 text-xl font-bold tracking-tight text-slate-900">{card.title}</h3>
                <p className="leading-relaxed text-slate-600">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product principles */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div data-reveal="left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                Principles
              </div>
              <h2 className="mb-7 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Our Product Principles
              </h2>
              <ul ref={railRef} className="relative space-y-4 pl-6">
                {/* Track + fill: the fill scales from the top as you scroll. */}
                <span className="pointer-events-none absolute left-[9px] top-2 bottom-2 w-0.5 rounded-full bg-slate-200/80" />
                <span
                  data-rail-fill
                  className="pointer-events-none absolute left-[9px] top-2 bottom-2 w-0.5 origin-top rounded-full bg-gradient-to-b from-brand-400 via-brand-500 to-ember-500"
                />
                {PRINCIPLES.map((principle) => (
                  <li
                    key={principle.title}
                    data-reveal="right"
                    className="group relative flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
                  >
                    {/* Node centred on the rail: ul has pl-6 (24px) and the rail sits at
                        left-[9px] with a 2px width, so its centre is 10px from the ul's
                        left edge — i.e. -19px from this li, less half the 10px dot. */}
                    <span className="absolute -left-[19px] top-7 h-2.5 w-2.5 rounded-full bg-white ring-2 ring-brand-400" />
                    <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-ember-500 text-white shadow-md shadow-brand-500/25 transition-transform duration-300 group-hover:scale-105">
                      <Check className="h-5 w-5" />
                    </div>
                    <div className="pt-1">
                      <strong className="font-semibold text-slate-900">{principle.title}</strong>
                      <span className="text-slate-600">{principle.body}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <ScreenshotFrame src="/images/produvt-principle.png" alt="Product Principles" reveal="right" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CtaBanner
            title="We're Currently Onboarding Early Restaurants for Free"
            body="If you run a restaurant, café, or cloud kitchen and want to modernize your ordering without heavy hardware or complex software, we'd love to talk."
            ctaLabel="Talk to Us"
            ctaTo="/#contact"
          />
        </div>
      </section>
    </main>
  );
}
