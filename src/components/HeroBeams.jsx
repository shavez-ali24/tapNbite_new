import Picture from '../components/Picture.jsx';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/animate.js';

/**
 * Integration-hub diagram: every capability on the left wires into the Tap N Bite hub,
 * which drives the outcomes on the right. Light pulses travel along each connector.
 *
 * Paths are measured from the live DOM rather than hard-coded, so the diagram survives
 * font swaps, label length changes and any container width. On viewports below `lg` the
 * SVG is dropped entirely and the nodes render as a plain stacked grid — the beams need
 * horizontal room to read as connections rather than clutter.
 */
const INPUTS = [
  {
    label: 'QR Dine-In',
    color: '#38bdf8',
    d: 'M4 6a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm9 0a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2h-3a2 2 0 01-2-2V6zM4 15a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2H6a2 2 0 01-2-2v-3zm9 5h3m2 0h1m-6-5h.01M16 15h4',
  },
  {
    label: 'Live Table View',
    color: '#34d399',
    d: 'M4 6a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm9 0a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2h-3a2 2 0 01-2-2V6zM4 15a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2H6a2 2 0 01-2-2v-3zm9 0a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2h-3a2 2 0 01-2-2v-3z',
  },
  {
    label: 'Order Management',
    color: '#fb923c',
    d: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
  },
  {
    label: 'Kitchen Display',
    color: '#f472b6',
    d: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-2m-4 0h4',
  },
  {
    label: 'Menu Control',
    color: '#a78bfa',
    d: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
  },
  {
    label: 'Takeaway & Delivery',
    color: '#fbbf24',
    d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
  },
  {
    label: 'Sales Analytics',
    color: '#22d3ee',
    d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  },
  {
    label: 'Staff Roles',
    color: '#f87171',
    d: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  },
];

const OUTPUTS = [
  { label: 'Faster Service', color: '#34d399', d: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { label: 'Fewer Wrong Orders', color: '#38bdf8', d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  { label: 'Revenue You Can See', color: '#fbbf24', d: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
];

function NodeIcon({ color, d, className = 'h-4 w-4' }) {
  return (
    <svg className={className} fill="none" stroke={color} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d={d} />
    </svg>
  );
}

export default function HeroBeams() {
  const wrapRef = useRef(null);
  const hubRef = useRef(null);
  const inputRefs = useRef([]);
  const outputRefs = useRef([]);
  const [beams, setBeams] = useState([]);
  const [box, setBox] = useState({ w: 0, h: 0 });

  /**
   * Measure node edges and build one cubic bezier per connector.
   *
   * The layout flips at `lg`: wide viewports put inputs left of the hub and outputs
   * right of it, so beams run horizontally. Narrow viewports stack inputs above the hub
   * and outputs below, so the same connectors are rebuilt vertically — otherwise the
   * curves would cut diagonally across the tiles.
   */
  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    const hub = hubRef.current;
    if (!wrap || !hub) return;

    const base = wrap.getBoundingClientRect();
    if (base.width === 0) return;

    const horizontal = window.matchMedia('(min-width: 1024px)').matches;

    const edge = (el, side) => {
      const r = el.getBoundingClientRect();
      const x =
        side === 'right' ? r.right : side === 'left' ? r.left : r.left + r.width / 2;
      const y = side === 'top' ? r.top : side === 'bottom' ? r.bottom : r.top + r.height / 2;
      return { x: x - base.left, y: y - base.top };
    };

    const hubRect = hub.getBoundingClientRect();
    const hubCentre = edge(hub, 'centre');
    const hubHalfW = hubRect.width / 2;
    const hubHalfH = hubRect.height / 2;

    const next = [];

    inputRefs.current.filter(Boolean).forEach((el, i) => {
      const from = edge(el, horizontal ? 'right' : 'bottom');
      let d;

      if (horizontal) {
        const to = { x: hubCentre.x - hubHalfW, y: hubCentre.y };
        const midX = from.x + (to.x - from.x) * 0.55;
        d = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
      } else {
        const to = { x: hubCentre.x, y: hubCentre.y - hubHalfH };
        const midY = from.y + (to.y - from.y) * 0.55;
        d = `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
      }

      next.push({ id: `in-${i}`, color: INPUTS[i].color, d, delay: i * 0.28 });
    });

    outputRefs.current.filter(Boolean).forEach((el, i) => {
      let d;

      if (horizontal) {
        const from = { x: hubCentre.x + hubHalfW, y: hubCentre.y };
        const to = edge(el, 'left');
        const midX = from.x + (to.x - from.x) * 0.45;
        d = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
      } else {
        const from = { x: hubCentre.x, y: hubCentre.y + hubHalfH };
        const to = edge(el, 'top');
        const midY = from.y + (to.y - from.y) * 0.5;
        d = `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
      }

      next.push({ id: `out-${i}`, color: OUTPUTS[i].color, d, delay: 0.5 + i * 0.32 });
    });

    setBox((prev) => (prev.w === base.width && prev.h === base.height ? prev : { w: base.width, h: base.height }));
    // Bail out when the geometry is unchanged. measure() runs on mount, on fonts.ready
    // and on every ResizeObserver callback; handing back a fresh array each time would
    // re-run the animation effect and restart the node stagger mid-flight.
    setBeams((prev) => {
      if (prev.length === next.length && prev.every((b, i) => b.d === next[i].d && b.id === next[i].id)) {
        return prev;
      }
      return next;
    });
  }, []);

  // Layout effect so the first paint already has correct geometry.
  const useMeasure=import.meta.env.SSR?useEffect:useLayoutEffect;
  useMeasure(() => {
    measure();

    const wrap = wrapRef.current;
    if (!wrap || typeof ResizeObserver === 'undefined') return undefined;

    const ro = new ResizeObserver(() => measure());
    ro.observe(wrap);
    // Web fonts change label widths after load, which moves every endpoint.
    document.fonts?.ready.then(measure).catch(() => {});

    // Crossing the lg breakpoint swaps horizontal beams for vertical ones. The
    // ResizeObserver usually catches it, but listening directly makes the rebuild
    // certain even when the panel's own box happens not to change.
    const mq = window.matchMedia('(min-width: 1024px)');
    mq.addEventListener('change', measure);

    return () => {
      ro.disconnect();
      mq.removeEventListener('change', measure);
    };
  }, [measure]);

  /**
   * Node entrance, separate from the pulse effect and keyed to mount only.
   *
   * The pulse effect re-runs whenever the geometry changes (resize, breakpoint flip).
   * Running the stagger there too would replay the whole assemble-in animation every
   * time the window is dragged, which looks like a glitch.
   */
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.set('.hero-node', { opacity: 0, scale: 0.88, y: 10 });
      gsap.to('.hero-node', {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        ease: 'back.out(1.7)',
        stagger: 0.055,
        delay: 0.25,
      });
    }, wrapRef);

    return () => {
      ctx.revert();
      // Never let a teardown leave the nodes stranded at opacity 0 (see AnimatedText).
      gsap.set('.hero-node', { clearProps: 'all' });
    };
  }, []);

  // Travelling light pulses. A long dash gap plus an animated offset gives a streak
  // running the length of each path — cheap, and it follows the curve exactly.
  useEffect(() => {
    if (!beams.length || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-pulse]').forEach((el) => {
        const len = el.getTotalLength();
        const delay = Number(el.dataset.delay || 0);
        gsap.set(el, { strokeDasharray: `${len * 0.16} ${len}`, strokeDashoffset: len * 1.16, opacity: 1 });
        gsap.to(el, {
          strokeDashoffset: 0,
          duration: 2.6,
          ease: 'none',
          repeat: -1,
          delay,
          repeatDelay: 1.1,
        });
      });

      gsap.to('[data-hub-ring]', { scale: 1.16, opacity: 0, duration: 2.4, repeat: -1, ease: 'sine.out' });
    }, wrapRef);

    return () => ctx.revert();
  }, [beams]);

  return (
    <div className="relative">
      {/* Ambient bloom so the dark panel sits in the warm page rather than on top of it. */}
      <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-r from-brand-400/25 via-ember-500/20 to-brand-500/25 blur-3xl" />

      <div
        ref={wrapRef}
        className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-900 shadow-glow-lg"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_46%_58%_at_50%_50%,rgba(249,115,22,0.20),transparent_72%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:44px_44px]" />

        {/* Connectors. Sits under the nodes so lines appear to enter behind the tiles. */}
        <svg
          className="pointer-events-none absolute inset-0"
          width={box.w || '100%'}
          height={box.h || '100%'}
          viewBox={box.w ? `0 0 ${box.w} ${box.h}` : undefined}
          fill="none"
          aria-hidden="true"
        >
          {beams.map((beam) => (
            <g key={beam.id}>
              <path d={beam.d} stroke={beam.color} strokeOpacity="0.22" strokeWidth="1.4" />
              <path
                data-pulse
                data-delay={beam.delay}
                d={beam.d}
                stroke={beam.color}
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0"
                style={{ filter: `drop-shadow(0 0 6px ${beam.color})` }}
              />
            </g>
          ))}
        </svg>

        <div className="relative grid gap-8 px-6 py-9 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-4 lg:px-10 lg:py-12">
          {/* Inputs */}
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-3">
            {INPUTS.map((node, i) => (
              <li
                key={node.label}
                ref={(el) => {
                  inputRefs.current[i] = el;
                }}
                className="hero-node group inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur-sm transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.08] lg:w-fit"
                style={{ '--node': node.color, animationDelay: `${0.12 + i * 0.06}s` }}
              >
                <span
                  className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg border"
                  style={{ borderColor: `${node.color}44`, background: `${node.color}1a` }}
                >
                  <NodeIcon color={node.color} d={node.d} />
                </span>
                {/* nowrap only once the beams are on: in the stacked mobile grid the
                    longer labels need to wrap rather than overflow their tile. */}
                <span className="text-[13px] font-semibold leading-tight text-slate-200 lg:whitespace-nowrap">
                  {node.label}
                </span>
              </li>
            ))}
          </ul>

          {/* Hub */}
          <div className="relative flex flex-col items-center justify-center py-2 lg:px-10">
            <div className="relative">
              <span
                data-hub-ring
                className="pointer-events-none absolute inset-0 rounded-[1.35rem] border border-brand-400/50"
              />
              <div
                ref={hubRef}
                className="relative flex h-24 w-24 items-center justify-center rounded-[1.35rem] border border-white/15 bg-gradient-to-br from-ink-700 to-ink-900 shadow-[0_0_46px_-8px_rgba(249,115,22,0.65)] lg:h-28 lg:w-28"
              >
                <Picture src="/images/logo.png" style={{width:"auto",objectFit:"contain",flexShrink:0}} alt="Tap N Bite" className="h-14 w-auto brightness-0 invert lg:h-16" />
              </div>
            </div>
            <span className="mt-3 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-bold tracking-wide text-white">
              Tap N Bite
            </span>
          </div>

          {/* Outputs */}
          <ul className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 lg:justify-items-end lg:gap-5">
            {OUTPUTS.map((node, i) => (
              <li
                key={node.label}
                ref={(el) => {
                  outputRefs.current[i] = el;
                }}
                className="hero-node inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/95 px-3.5 py-2.5 shadow-lg lg:w-fit"
                style={{ animationDelay: `${0.55 + i * 0.08}s` }}
              >
                <span
                  className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg"
                  style={{ background: `${node.color}22` }}
                >
                  <NodeIcon color={node.color} d={node.d} />
                </span>
                <span className="text-[13px] font-bold leading-tight text-slate-800 lg:whitespace-nowrap">
                  {node.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
