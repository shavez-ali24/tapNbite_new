import { contact, email, phoneLabel } from '../data/contact.js';
import Picture from '../components/Picture.jsx';
import { Link } from 'react-router-dom';
import { Clock, Instagram, Mail, Phone, WhatsApp } from './icons.jsx';

const QUICK_LINKS = [
  { to: '/help', label: 'Product help' },
  { to: '/resources', label: 'Resources' },
  { to: '/tools', label: 'Calculators' },
  { to: '/compare', label: 'Compare software' },
  { to: '/request-demo', label: 'Contact' },
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/#contact', label: 'Request a demo' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-white">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-500/70 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_15%_0%,rgba(249,115,22,0.16),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-ember-500/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Picture src="/images/logo.png" style={{width:"auto"}} alt="Tap N Bite" className="h-12 mb-5 brightness-0 invert" />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Turn every table into a smart ordering point. QR menus, live orders, and a floor you can read at a
              glance — one-time setup, then free to run while we grow.
            </p>
            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-3">Follow us</p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://www.instagram.com/tapn_bite?igsh=YXB5aXl6bHEyZnEw&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-slate-300 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gradient-to-br hover:from-brand-500 hover:to-ember-500 hover:text-white hover:ring-transparent"
                  aria-label="Tap N Bite on Instagram"
                >
                  <Instagram />
                </a>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-slate-300 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-white hover:ring-transparent"
                  aria-label="Tap N Bite on WhatsApp"
                >
                  <WhatsApp />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-5">Quick Links</h3>
            <ul className="space-y-3.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-brand-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-5">Contact</h3>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li>
                <a
                  href={contact.mail}
                  className="inline-flex items-center gap-3 transition-colors hover:text-white"
                >
                  <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-400 ring-1 ring-white/10">
                    <Mail className="h-4 w-4" />
                  </span>
                  {email}
                </a>
              </li>
              <li>
                <a href={contact.call} className="inline-flex items-center gap-3 transition-colors hover:text-white">
                  <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-400 ring-1 ring-white/10">
                    <Phone className="h-4 w-4" />
                  </span>
                  {phoneLabel}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-white"
                >
                  <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#25D366]/15 text-[#25D366] ring-1 ring-[#25D366]/25">
                    <WhatsApp className="h-4 w-4" />
                  </span>
                  WhatsApp {phoneLabel}
                </a>
              </li>
              <li className="inline-flex items-center gap-3 text-slate-400">
                <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-400 ring-1 ring-white/10">
                  <Clock className="h-4 w-4" />
                </span>
                9:00 AM – 9:00 PM support
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Tap N Bite. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-500 animate-pulse-ring" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            No monthly fee during launch
          </p>
        </div>
      </div>
    </footer>
  );
}
