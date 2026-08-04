import { useEffect, useRef } from 'react';
import { gsap, loopWhenVisible, prefersReducedMotion } from '../lib/animate.js';

/**
 * Interactive stand-in for the live table view: a floor that fills up, gets billed and
 * turns over while you watch. Sections and states match the real product — available,
 * occupied, billed, grouped by indoor / outdoor / rooms.
 *
 * State changes are index-driven rather than random so the sequence is repeatable and
 * reads as a service filling up, not as noise.
 */
const SECTIONS = [
  { name: 'Indoor', tables: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'] },
  { name: 'Outdoor', tables: ['O1', 'O2', 'O3', 'O4'] },
  { name: 'Rooms', tables: ['R1', 'R2'] },
];

const STATES = {
  available: { bg: 'rgba(148,163,184,0.14)', ring: 'rgba(148,163,184,0.28)', text: '#94a3b8', label: 'Free' },
  occupied: { bg: 'rgba(249,115,22,0.18)', ring: 'rgba(249,115,22,0.42)', text: '#ea580c', label: 'Seated' },
  billed: { bg: 'rgba(16,185,129,0.16)', ring: 'rgba(16,185,129,0.4)', text: '#059669', label: 'Billed' },
};

// Which tables are seated / billed at each beat of the loop.
const BEATS = [
  { occupied: [], billed: [] },
  { occupied: [0, 3], billed: [] },
  { occupied: [0, 3, 6, 1], billed: [] },
  { occupied: [3, 6, 1, 7, 10], billed: [0] },
  { occupied: [6, 1, 7, 10, 2, 4], billed: [0, 3] },
  { occupied: [1, 7, 10, 2, 4, 11], billed: [6, 3] },
  { occupied: [7, 10, 2, 4, 11, 5], billed: [1] },
];

const ALL = SECTIONS.flatMap((s) => s.tables);

export default function TableFloorDemo() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;

    const q = gsap.utils.selector(el);
    const chips = q('[data-table]');
    const counters = {
      occupied: q('[data-count="occupied"]')[0],
      billed: q('[data-count="billed"]')[0],
      available: q('[data-count="available"]')[0],
    };

    const paint = (beat, animate = true) => {
      chips.forEach((chip, i) => {
        const state = beat.billed.includes(i) ? 'billed' : beat.occupied.includes(i) ? 'occupied' : 'available';
        const spec = STATES[state];
        const badge = chip.querySelector('[data-badge]');

        const props = {
          backgroundColor: spec.bg,
          borderColor: spec.ring,
          color: spec.text,
          duration: animate ? 0.5 : 0,
          ease: 'power2.out',
        };

        if (animate) gsap.to(chip, props);
        else gsap.set(chip, props);

        if (badge) badge.textContent = spec.label;
      });

      if (counters.occupied) counters.occupied.textContent = String(beat.occupied.length);
      if (counters.billed) counters.billed.textContent = String(beat.billed.length);
      if (counters.available) counters.available.textContent = String(ALL.length - beat.occupied.length - beat.billed.length);
    };

    if (prefersReducedMotion()) {
      paint(BEATS[4], false);
      return undefined;
    }

    const ctx = gsap.context(() => {
      paint(BEATS[0], false);

      loopWhenVisible(
        el,
        (tl) => {
          BEATS.forEach((beat, i) => {
            tl.call(() => paint(beat)).to({}, { duration: i === 0 ? 0.5 : 1.15 });
          });
        },
        { repeatDelay: 0.4 }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:p-7"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-200/25 blur-3xl" />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 animate-pulse-ring" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-display text-sm font-bold tracking-tight text-slate-900">Floor status · live</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Legend count="available" swatch="bg-slate-400" label="Free" />
          <Legend count="occupied" swatch="bg-brand-500" label="Seated" />
          <Legend count="billed" swatch="bg-emerald-500" label="Billed" />
        </div>
      </div>

      <div className="relative mt-5 space-y-4">
        {SECTIONS.map((section) => (
          <div key={section.name}>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{section.name}</p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {section.tables.map((table) => (
                <div
                  key={table}
                  data-table
                  className="flex flex-col items-center justify-center rounded-xl border px-2 py-2.5"
                  style={{
                    backgroundColor: STATES.available.bg,
                    borderColor: STATES.available.ring,
                    color: STATES.available.text,
                  }}
                >
                  <span className="font-display text-sm font-bold">{table}</span>
                  <span data-badge className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide opacity-80">
                    Free
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Legend({ count, swatch, label }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200/70">
      <span className={`h-1.5 w-1.5 rounded-full ${swatch}`} />
      <span data-count={count} className="font-bold text-slate-900">
        0
      </span>
      {label}
    </span>
  );
}
