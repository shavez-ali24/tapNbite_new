import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, WhatsApp, Phone, Mail } from './icons.jsx';
import { contact, phoneLabel, email } from '../data/contact.js';

export default function GuideActions({ path }) {
  return (
    <section
      className="guide-actions rounded-3xl border border-brand-100 bg-gradient-to-br from-white via-white to-orange-50 p-5 shadow-card sm:p-8"
      aria-labelledby="guide-action-title"
    >
      <h2 id="guide-action-title">
        {path === '/request-demo'
          ? 'Prefer to talk directly?'
          : 'See how a shift would work in your restaurant'}
      </h2>
      <p className="max-w-2xl text-base text-slate-600">
        Bring a sample menu to a free demo. Walk through a table order and compare monthly and yearly prices, setup and tax terms.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap">
        {path !== '/request-demo' && (
          <Link className="choice primary btn-sheen" to="/request-demo">
            Request a demo <ArrowRight />
          </Link>
        )}
        <Link className="choice" to="/pricing">
          See pricing <ChevronRight />
        </Link>
        <a className="choice whatsapp" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
          <WhatsApp />
          Ask on WhatsApp
        </a>
        {path !== '/resources' && (
          <Link className="choice" to="/resources">
            All resources <ArrowRight />
          </Link>
        )}
      </div>
      <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1 border-t border-orange-100 pt-3 text-sm">
        <a className="inline-flex min-h-11 items-center gap-2" href={contact.call}>
          <Phone />
          Call {phoneLabel}
        </a>
        <a className="inline-flex min-h-11 items-center gap-2" href={contact.mail}>
          <Mail />
          {email}
        </a>
      </div>
    </section>
  );
}
