import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import { ArrowRight } from '../components/icons.jsx';
import { gsap, prefersReducedMotion } from '../lib/animate.js';

export default function ThankYou() {
  const sealRef = useRef(null);

  // The tick draws itself inside an expanding ring — a confirmation worth watching for
  // half a second, since this page is the payoff for filling in the form.
  useEffect(() => {
    const root = sealRef.current;
    if (!root) return undefined;

    const tick = root.querySelector('[data-tick]');
    const ring = root.querySelector('[data-ring]');

    if (prefersReducedMotion()) {
      gsap.set(tick, { strokeDashoffset: 0 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      const len = tick.getTotalLength();
      gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });

      gsap
        .timeline({ delay: 0.25 })
        .from(root, { scale: 0.6, opacity: 0, duration: 0.6, ease: 'back.out(2)' })
        .to(tick, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' }, '-=0.15')
        .fromTo(
          ring,
          { scale: 0.7, opacity: 0.85 },
          { scale: 1.7, opacity: 0, duration: 1.1, ease: 'power2.out' },
          '-=0.35'
        );
    }, root);

    return () => {
      ctx.revert();
      gsap.set(tick, { strokeDasharray: 'none', strokeDashoffset: 0 });
    };
  }, []);

  return (
    <main
      id="main"
      className="relative isolate mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-3xl items-center overflow-hidden px-4 py-12 sm:px-6"
    >
      <Seo
        title="Thank You | Tap N Bite"
        description="Your request has been submitted successfully. The Tap N Bite team will contact you soon."
        bodyClass="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 text-slate-900 antialiased"
      />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-300/25 blur-3xl animate-blob" />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-ember-400/20 blur-3xl animate-blob"
        style={{ animationDelay: '-8s' }}
      />
      <section className="relative w-full overflow-hidden rounded-[2rem] border border-orange-100 bg-white/90 p-8 shadow-2xl backdrop-blur-sm animate-fade-up sm:p-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-ember-500" />
        <span
          ref={sealRef}
          className="relative mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-ember-500 text-white shadow-glow"
        >
          <span data-ring className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-brand-400" />
          <svg className="relative h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path data-tick strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Thank you for reaching out.</h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">
          We received your request and sent it to our team at{' '}
          <span className="font-semibold text-slate-900">contact@tapnbite.com</span>. We will get back to you shortly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-ember-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg"
          >
            Back to Home
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/features"
            className="inline-flex items-center rounded-full border-2 border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600"
          >
            Explore Features
          </Link>
        </div>
        <div className="mt-8 rule-gradient" />
        <p className="mt-6 text-sm text-slate-500">
          Need something urgently? Message us on{' '}
          <a
            href="https://wa.me/91-9286617017"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#128C7E] underline decoration-[#25D366]/40 underline-offset-2 transition-colors hover:text-[#25D366]"
          >
            WhatsApp +91 92866 17017
          </a>
          .
        </p>
      </section>
    </main>
  );
}
