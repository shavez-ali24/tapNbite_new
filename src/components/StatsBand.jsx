import { priceLabel } from '../data/knowledge.js';
import { useEffect, useRef } from 'react';
import { countUp } from '../lib/animate.js';

/**
 * Metric strip. Every figure here is a property of the product (setup time, order types,
 * cost) rather than a claim about adoption — nothing about customer counts or revenue,
 * because that would be invented.
 */
const STATS = [
  { to: 1, suffix: '', label: 'QR code per table', sub: 'Scan to open the menu' },
  { to: 0, suffix: '', label: 'Apps for guests to install', sub: 'Opens in the browser' },
  { to: 3, suffix: '', label: 'Order types in one system', sub: 'Eat here · Takeaway · Delivery' },
  { to: 2, suffix: '', label: 'Billing options in India', sub: priceLabel },
];

export default function StatsBand() {
  const rootRef = useRef(null);
  const valueRefs = useRef([]);

  useEffect(() => {
    const tweens = valueRefs.current.map((el, i) =>
      el ? countUp(el, STATS[i].to, { suffix: STATS[i].suffix, duration: 1.5 }) : null
    );
    return () => {
      tweens.forEach((t) => {
        t?.scrollTrigger?.kill();
        t?.kill();
      });
    };
  }, []);

  return (
    <section ref={rootRef} className="relative overflow-hidden border-y border-orange-100/80 bg-white py-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(251,146,60,0.09),transparent)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <div key={stat.label} data-reveal="" className="group relative text-center lg:text-left">
              {/* Hairline separator that grows on hover, instead of a hard border. */}
              <span className="pointer-events-none absolute -left-4 top-1 hidden h-10 w-px bg-gradient-to-b from-transparent via-brand-200 to-transparent lg:block" />
              <div className="font-display text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl [background-image:linear-gradient(100deg,#fb923c,#ea580c_45%,#e11d48)] [-webkit-background-clip:text] [background-clip:text]">
                <span
                  ref={(el) => {
                    valueRefs.current[i] = el;
                  }}
                >
                  {stat.to}{stat.suffix}
                </span>
              </div>
              <div className="mt-2.5 text-sm font-semibold leading-snug text-slate-800">{stat.label}</div>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-600">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
