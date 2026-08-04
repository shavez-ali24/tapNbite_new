import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { ArrowRight, Check, ChevronRight, Clock, Mail, Phone } from '../components/icons.jsx';
import { Badge, FaqItem, IconTile, PingDot } from '../components/ui.jsx';

const FEATURES = [
  {
    title: 'QR Code Menu per Table',
    path: 'M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z',
    body: 'Unique QR codes for each table. Guests scan and instantly see your live menu with accurate prices, photos, and availability.',
  },
  {
    title: 'Live Table View',
    path: 'M4 6a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm9 0a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2h-3a2 2 0 01-2-2V6zM4 15a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2H6a2 2 0 01-2-2v-3zm9 0a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2h-3a2 2 0 01-2-2v-3z',
    body: (
      <>
        See your whole floor on one screen—<Strong>available</Strong>, <Strong>occupied</Strong>, or{' '}
        <Strong>billed</Strong>—grouped by indoor, outdoor, and rooms.
      </>
    ),
  },
  {
    title: 'Real-Time Order Management',
    path: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
    body: (
      <>
        New orders appear instantly with notifications. Move orders from <Strong>pending</Strong> to{' '}
        <Strong>completed</Strong> or <Strong>cancelled</Strong> in one click.
      </>
    ),
  },
  {
    title: 'Kitchen Display (KDS)',
    path: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-2m-4 0h4',
    body: 'Route orders to a dedicated kitchen screen with clear tickets, modifiers, and status—so prep stays organized and service stays fast.',
  },
  {
    title: 'Flexible Order Types',
    path: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
    body: (
      <>
        Offer <Strong>eat here, takeaway, or delivery</Strong> from one system. Control which options are active anytime.
      </>
    ),
  },
  {
    title: 'Menu Control',
    path: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
    body: 'Add, edit, or remove items anytime. Organize by categories, manage prices, and highlight specials—all from your admin panel.',
  },
  {
    title: 'Sales Analytics',
    path: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    body: 'Track performance by day, week, month, or year. Understand what sells best and identify peak hours with visual reports.',
  },
  {
    title: 'Staff Roles & Permissions',
    path: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    body: "Invite staff to handle orders without exposing sensitive data. They manage orders but can't change settings or see revenue.",
  },
];

const STEPS = [
  { title: 'Set Up Profile', body: 'Add your restaurant name, logo and address' },
  { title: 'Create Menu', body: 'Add food items, descriptions, prices, and photos' },
  { title: 'Print QR Codes', body: 'Generate and place QR codes on each table' },
  { title: 'Manage Orders', body: 'Receive and update orders in real-time' },
  { title: 'Track Sales', body: 'Monitor revenue and close restaurant when needed' },
];

const HERO_PILLS = ['No app download required', 'Setup in 15 minutes', 'Unlimited orders & tables'];

const BRANDS = ['Urban Cafe', 'City Bites', 'Spice Street', 'Cloud Kitchen Co.', 'The Curry House', 'Rooftop Grill'];

const FAQS = [
  {
    question: 'Is Tap N Bite really free?',
    answer:
      'Yes. Tap N Bite is completely free for all restaurants. We may introduce paid plans in the future, but existing users will be informed well in advance.',
  },
  {
    question: 'Do my guests need to download an app?',
    answer:
      'No. Guests simply scan the QR code with their phone camera and the menu opens in their mobile browser—no app download required.',
  },
  {
    question: 'Can I turn off delivery or takeaway?',
    answer: (
      <>
        Absolutely. From your admin panel, you can decide whether to accept <Strong>delivery</Strong>,{' '}
        <Strong>takeaway</Strong>, and <Strong>eat here</Strong> orders, and change this at any time.
      </>
    ),
  },
  {
    question: 'What happens when my restaurant is closed?',
    answer:
      "When you mark your restaurant as closed, new orders are blocked. Guests can still view your menu if they scan the QR code, but they won't be able to place an order.",
  },
  {
    question: 'Can staff use the system without seeing revenue?',
    answer:
      'Yes. You can add staff accounts that can only manage orders. They cannot change your restaurant details or see financial reports.',
  },
];

function Strong({ children }) {
  return <strong className="font-semibold text-slate-800">{children}</strong>;
}

function MarqueeTrack({ ariaHidden = false }) {
  return (
    <div className="marquee__track" aria-hidden={ariaHidden || undefined}>
      {BRANDS.map((brand) => (
        <span key={brand} className="contents">
          <span
            className={`text-lg font-semibold text-slate-400 ${ariaHidden ? '' : 'transition-colors hover:text-brand-600'}`}
          >
            {brand}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand-200" />
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main id="main">
      <Seo
        title="Tap N Bite – QR Code Restaurant Ordering & Booking SaaS"
        description="Tap N Bite is a free QR code restaurant ordering and table-side ordering system. Let guests scan, order, and pay while you manage everything from one simple admin panel."
        keywords="Tap N Bite, QR code restaurant ordering, QR menu restaurant, digital menu, contactless ordering, tableside ordering, mobile restaurant ordering, restaurant order management, online food ordering, restaurant POS software, restaurant SaaS, QR table ordering, takeaway ordering, delivery restaurant orders, free restaurant software, hospitality technology"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-cream to-red-50/70 pt-20 pb-32">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.35]" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-brand-300/25 blur-3xl animate-blob" />
        <div
          className="pointer-events-none absolute -right-16 top-40 h-96 w-96 rounded-full bg-ember-400/20 blur-3xl animate-blob"
          style={{ animationDelay: '-7s' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-200/80 bg-white/80 px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm backdrop-blur">
                <PingDot />
                Currently 100% Free
              </div>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.08] tracking-tight text-slate-900">
                Transform Your Restaurant with <span className="text-gradient animate-gradient-x">Smart QR Ordering</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-slate-600">
                Turn every table into a smart ordering point. Guests scan, browse your menu, and order instantly—all
                managed in real-time from your admin panel.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/pricing"
                  className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-ember-500 px-8 py-4 text-base font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-lg"
                >
                  Start Free Today
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/features"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-white/60 px-8 py-4 text-base font-semibold text-slate-700 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-white hover:text-brand-600"
                >
                  Explore Features
                </Link>
              </div>
              <div className="mt-9 flex flex-wrap gap-2.5">
                {HERO_PILLS.map((pill) => (
                  <div
                    key={pill}
                    className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200/80 backdrop-blur"
                  >
                    <Check className="h-4 w-4 text-brand-500" />
                    {pill}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative animate-scale-in" style={{ animationDelay: '0.15s' }}>
              <div className="relative">
                <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-r from-brand-400 via-brand-500 to-ember-500 opacity-30 blur-2xl animate-float-slow" />
                <div className="relative overflow-hidden rounded-[1.75rem] border-[10px] border-white bg-white shadow-2xl">
                  <img src="/images/produvt-principle.png" alt="Tap N Bite Dashboard" className="w-full h-auto" />
                </div>
                <div className="absolute -bottom-5 -left-4 hidden items-center gap-2.5 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-xl backdrop-blur sm:inline-flex animate-float">
                  <PingDot className="h-2.5 w-2.5" color="bg-emerald-500" />
                  <span className="text-sm font-semibold text-slate-800">Orders update in real time</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y border-orange-100/80 bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-7 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Trusted by restaurants worldwide
          </p>
          <div className="marquee">
            <MarqueeTrack />
            <MarqueeTrack ariaHidden />
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-orange-50/40 to-white py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(251,146,60,0.14),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center lg:mb-16" data-reveal="">
            <Badge className="mb-5">Platform</Badge>
            <h2 className="mb-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900">
              Everything You Need to Run Your Restaurant
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
              A complete solution that replaces paper menus, manual ordering, and disconnected tools with one powerful
              platform.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <article
                key={feature.title}
                data-reveal=""
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-card-hover"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-200/40 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <IconTile className="relative h-14 w-14 rounded-2xl">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.path} />
                  </svg>
                </IconTile>
                <h3 className="relative mb-2 text-lg font-bold tracking-tight text-slate-900">{feature.title}</h3>
                <p className="relative text-sm leading-relaxed text-slate-600">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-red-50/80 py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_100%_0%,rgba(248,113,113,0.10),transparent)]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center lg:mb-16" data-reveal="">
            <Badge className="mb-5">Onboarding</Badge>
            <h2 className="mb-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900">
              Get Started in 5 Simple Steps
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
              From setup to your first order in under 15 minutes
            </p>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute left-0 right-0 top-12 hidden h-0.5 bg-gradient-to-r from-brand-200 via-brand-400 to-ember-400 opacity-60 lg:block" />
            <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-5">
              {STEPS.map((step, i) => (
                <div
                  key={step.title}
                  data-reveal=""
                  className={`group relative flex flex-col rounded-2xl border border-white/90 bg-white/95 p-6 text-center shadow-card backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover ${
                    i === STEPS.length - 1 ? 'sm:col-span-2 sm:mx-auto sm:max-w-md lg:col-span-1 lg:max-w-none' : ''
                  }`}
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-ember-500 text-lg font-bold text-white shadow-lg ring-4 ring-white transition-transform duration-500 group-hover:scale-110">
                    {i + 1}
                  </div>
                  <h3 className="mb-2 text-base font-bold tracking-tight text-slate-900">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inventory coming soon */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div data-reveal="left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                Coming Soon
              </div>
              <h2 className="mb-6 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">Inventory Management</h2>
              <p className="mb-8 text-lg leading-relaxed text-slate-600">
                We're building a simple inventory module so you can track stock, get alerts when items run low, and
                connect your purchases with sales data—all in one place.
              </p>
              <Link
                to="/features"
                className="group inline-flex items-center font-semibold text-brand-600 transition-colors hover:text-brand-700"
              >
                Learn more about upcoming features
                <ChevronRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
            <div data-reveal="right" className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-brand-400 to-ember-500 opacity-20 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border-8 border-white shadow-2xl">
                <img src="/images/inventory-ui.png" alt="Inventory Dashboard" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center" data-reveal="">
            <Badge className="mb-5">FAQ</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <FaqItem key={faq.question} question={faq.question} answer={faq.answer} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden bg-white py-24">
        <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-brand-200/25 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div data-reveal="left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                Get Started
              </div>
              <h2 className="mb-6 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900">
                Ready to Transform Your Restaurant?
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-slate-600">
                Share a few details about your restaurant and we'll help you get started with Tap N Bite. No credit card
                required.
              </p>
              <div className="space-y-3">
                <ContactRow icon={<Mail />} label="Email">
                  <a
                    href="mailto:Contact@tapnbite.com"
                    className="font-medium text-slate-800 transition-colors hover:text-brand-600"
                  >
                    Contact@tapnbite.com
                  </a>
                </ContactRow>
                <ContactRow icon={<Phone />} label="Call or WhatsApp">
                  <p className="font-medium text-slate-800">
                    <a
                      href="https://wa.me/919759777779"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-brand-600"
                    >
                      +91 97597 77779
                    </a>
                  </p>
                </ContactRow>
                <ContactRow icon={<Clock />} label="Support Hours">
                  <p className="font-medium text-slate-800">9:00 AM – 9:00 PM (local time)</p>
                </ContactRow>
              </div>
            </div>
            <div data-reveal="right" className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-400/25 to-ember-500/20 blur-2xl" />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactRow({ icon, label, children }) {
  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card">
      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-ember-500 text-white shadow-md shadow-brand-500/25">
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
        {children}
      </div>
    </div>
  );
}
