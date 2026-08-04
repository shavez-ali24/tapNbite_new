import { useEffect, useRef } from 'react';
import { gsap, loopWhenVisible, prefersReducedMotion } from '../lib/animate.js';

/**
 * A working miniature of the product loop: guest scans the table QR, the order lands in
 * the admin panel, the kitchen screen picks it up, it completes, revenue ticks up.
 *
 * Screenshots show what the panels look like; this shows what using them feels like,
 * which is the part a static image cannot carry. The whole thing is one looping GSAP
 * timeline that pauses whenever it scrolls out of view.
 */
const ITEMS = [
  { name: 'Paneer Tikka', qty: 2, price: 320 },
  { name: 'Butter Naan', qty: 4, price: 160 },
  { name: 'Masala Chai', qty: 2, price: 90 },
];

const TOTAL = ITEMS.reduce((sum, i) => sum + i.price, 0);

export default function OrderFlowDemo() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;

    const q = gsap.utils.selector(el);

    if (prefersReducedMotion()) {
      gsap.set(q('[data-fx]'), { opacity: 1, clearProps: 'all' });
      const totalEl = q('[data-total]')[0];
      if (totalEl) totalEl.textContent = `₹${TOTAL}`;
      return undefined;
    }

    const ctx = gsap.context(() => {
      const money = { value: 0 };
      const totalEl = q('[data-total]')[0];

      const reset = () => {
        gsap.set(q('[data-fx="scan-ring"]'), { scale: 0.6, opacity: 0 });
        gsap.set(q('[data-fx="row"]'), { opacity: 0, x: -18 });
        gsap.set(q('[data-fx="order-card"]'), { opacity: 0, y: 26, scale: 0.94 });
        gsap.set(q('[data-fx="status"]'), { opacity: 0 });
        gsap.set(q('[data-fx="status-pending"]'), { opacity: 1 });
        gsap.set(q('[data-fx="status-done"]'), { opacity: 0, scale: 0.8 });
        gsap.set(q('[data-fx="ticket"]'), { opacity: 0, y: 20 });
        gsap.set(q('[data-fx="tick"]'), { scale: 0, opacity: 0 });
        gsap.set(q('[data-fx="table-chip"]'), { backgroundColor: 'rgba(148,163,184,0.16)', color: '#94a3b8' });
        money.value = 0;
        if (totalEl) totalEl.textContent = '₹0';
      };

      reset();

      loopWhenVisible(
        el,
        (tl) => {
          tl.call(reset)
            // 1. Guest scans the table QR.
            .to(q('[data-fx="scan-ring"]'), { scale: 1.35, opacity: 0.9, duration: 0.5, ease: 'power2.out' })
            .to(q('[data-fx="scan-ring"]'), { scale: 1.9, opacity: 0, duration: 0.6, ease: 'power1.out' })
            .to(q('[data-fx="row"]'), { opacity: 1, x: 0, duration: 0.34, stagger: 0.13, ease: 'power2.out' }, '-=0.35')
            // 2. It arrives in the admin panel as a live order.
            .to(
              q('[data-fx="order-card"]'),
              { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.5)' },
              '+=0.15'
            )
            .to(q('[data-fx="status"]'), { opacity: 1, duration: 0.3 }, '<0.15')
            // The table turns occupied on the floor map at the same moment.
            .to(
              q('[data-fx="table-chip"]'),
              { backgroundColor: 'rgba(249,115,22,0.22)', color: '#fdba74', duration: 0.4 },
              '<'
            )
            // 3. Kitchen display picks up the ticket.
            .to(q('[data-fx="ticket"]'), { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '+=0.25')
            // 4. Marked ready, order completes, revenue moves.
            .to(q('[data-fx="tick"]'), { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(3)' }, '+=0.5')
            .to(q('[data-fx="status-pending"]'), { opacity: 0, duration: 0.25 }, '<')
            .to(q('[data-fx="status-done"]'), { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, '<0.1')
            .to(
              q('[data-fx="table-chip"]'),
              { backgroundColor: 'rgba(16,185,129,0.2)', color: '#6ee7b7', duration: 0.4 },
              '<'
            )
            .to(
              money,
              {
                value: TOTAL,
                duration: 0.9,
                ease: 'power2.out',
                onUpdate: () => {
                  if (totalEl) totalEl.textContent = `₹${Math.round(money.value)}`;
                },
              },
              '<'
            )
            .to({}, { duration: 1.1 });
        },
        { repeatDelay: 0.6 }
      );
    }, el);

    return () => {
      ctx.revert();
      gsap.set(q('[data-fx]'), { clearProps: 'all' });
    };
  }, []);

  return (
    <div ref={root} className="grid gap-4 lg:grid-cols-3 lg:gap-5">
      {/* 1 — Guest phone */}
      <figure
        data-reveal=""
        className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
      >
        <StepLabel n="1" text="Guest scans" />
        <div className="mt-5 flex justify-center">
          <div className="relative w-[168px] rounded-[1.6rem] border-[6px] border-slate-900 bg-slate-900 p-2 shadow-xl">
            <div className="rounded-[1.1rem] bg-white p-3">
              <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
                <span
                  data-fx="scan-ring"
                  className="absolute inset-0 rounded-xl border-2 border-brand-500"
                  style={{ opacity: 0 }}
                />
                <svg className="h-14 w-14 text-slate-900" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3 3h7v7H3V3zm2 2v3h3V5H5zM14 3h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zM14 14h2v2h-2v-2zm3 0h2v2h-2v-2zm2 3h2v2h-2v-2zm-3 0h2v2h-2v-2zm-2 2h2v2h-2v-2zm5 2h2v-2h-2v2z" />
                </svg>
              </div>
              <p className="mt-2 text-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Table 7
              </p>
              <ul className="mt-3 space-y-1.5">
                {ITEMS.map((item) => (
                  <li
                    key={item.name}
                    data-fx="row"
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1.5"
                    style={{ opacity: 0 }}
                  >
                    <span className="truncate text-[10px] font-semibold text-slate-700">{item.name}</span>
                    <span className="ml-1.5 flex-shrink-0 rounded bg-brand-100 px-1.5 text-[9px] font-bold text-brand-700">
                      ×{item.qty}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <figcaption className="mt-5 text-sm leading-relaxed text-slate-600">
          No app, no waiting for a server. The QR knows which table it came from.
        </figcaption>
      </figure>

      {/* 2 — Admin panel */}
      <figure
        data-reveal=""
        className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
      >
        <StepLabel n="2" text="You receive it" />
        <div className="mt-5 space-y-3">
          <div
            data-fx="order-card"
            className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-orange-50/50 p-3.5 shadow-sm"
            style={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-slate-900">#1042 · Table 7</span>
              <span data-fx="status" className="relative inline-flex text-[10px] font-bold" style={{ opacity: 0 }}>
                <span
                  data-fx="status-pending"
                  className="rounded-full bg-amber-100 px-2 py-0.5 uppercase tracking-wide text-amber-700"
                >
                  Pending
                </span>
                <span
                  data-fx="status-done"
                  className="absolute inset-0 inline-flex items-center justify-center rounded-full bg-emerald-100 px-2 py-0.5 uppercase tracking-wide text-emerald-700"
                  style={{ opacity: 0 }}
                >
                  Completed
                </span>
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              {ITEMS.length} items · Eat here
            </p>
          </div>

          {/* Floor map strip — the same table changes colour as the order progresses. */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Live floor</p>
            <div className="grid grid-cols-6 gap-1.5">
              {Array.from({ length: 12 }, (_, i) => {
                const isSeven = i === 6;
                return (
                  <span
                    key={i}
                    data-fx={isSeven ? 'table-chip' : undefined}
                    className="flex h-7 items-center justify-center rounded-md text-[9px] font-bold"
                    style={
                      isSeven
                        ? { backgroundColor: 'rgba(148,163,184,0.16)', color: '#94a3b8' }
                        : { backgroundColor: 'rgba(148,163,184,0.12)', color: '#cbd5e1' }
                    }
                  >
                    T{i + 1}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-3.5 py-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Today</span>
            <span data-total className="font-display text-xl font-extrabold text-slate-900">
              ₹0
            </span>
          </div>
        </div>
        <figcaption className="mt-5 text-sm leading-relaxed text-slate-600">
          Orders, tables and revenue update together — one screen, no reconciling.
        </figcaption>
      </figure>

      {/* 3 — Kitchen display */}
      <figure
        data-reveal=""
        className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
      >
        <StepLabel n="3" text="Kitchen cooks" />
        <div className="mt-5 rounded-2xl border border-white/10 bg-ink-900 p-3.5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Kitchen display</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          </div>
          <div data-fx="ticket" className="rounded-xl bg-white/[0.06] p-3 ring-1 ring-white/10" style={{ opacity: 0 }}>
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-bold text-white">#1042 · T7</span>
              <span className="text-[10px] font-semibold text-slate-400">2 min</span>
            </div>
            <ul className="mt-2 space-y-1">
              {ITEMS.map((item) => (
                <li key={item.name} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                  <span className="font-bold text-brand-400">{item.qty}×</span>
                  {item.name}
                </li>
              ))}
            </ul>
            <div className="mt-2.5 flex items-center gap-1.5 border-t border-white/10 pt-2.5">
              <span
                data-fx="tick"
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white"
                style={{ opacity: 0 }}
              >
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-400">Ready to serve</span>
            </div>
          </div>
        </div>
        <figcaption className="mt-5 text-sm leading-relaxed text-slate-600">
          Big, readable tickets. No paper chits, nothing lost between counter and pass.
        </figcaption>
      </figure>
    </div>
  );
}

function StepLabel({ n, text }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-ember-500 text-xs font-bold text-white shadow-sm shadow-brand-500/30">
        {n}
      </span>
      <span className="font-display text-base font-bold tracking-tight text-slate-900">{text}</span>
    </div>
  );
}
