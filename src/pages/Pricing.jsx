import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import AnimatedText from '../components/AnimatedText.jsx';
import { ArrowRight } from '../components/icons.jsx';
import { CheckItem, CtaBanner, FaqItem, IconTile, MutedCheckItem, PingDot } from '../components/ui.jsx';

const INCLUDED = [
  'Unlimited tables & QR codes',
  'Unlimited menu items and categories',
  'Eat here, takeaway, and delivery order types',
  'Live table view of your whole floor',
  'Admin panel for menu & order management',
  'Sales analytics dashboard',
  'Staff accounts with limited permissions',
  'Restaurant branding (logo, colors, details)',
];

const FUTURE = [
  'All Launch features',
  'Advanced sales insights & exports',
  'Inventory and stock alerts',
  'Priority support & onboarding',
];

const SETUP_INCLUDES = [
  'Your full menu built for you — categories, items, prices, photos',
  'QR codes generated and print-ready for every table',
  'Your floor plan and sections mapped in the live table view',
  'Branding applied: logo, colours and restaurant details',
  'Staff accounts created and your team walked through the panel',
];

const VALUES = [
  {
    title: 'Pay Once, Not Every Month',
    body: 'A single one-time setup charge gets you live. After that the software costs nothing to run during our launch phase — no monthly bill arrives.',
    path: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'No Long Contracts',
    body: "Nothing to lock into after setup. If the system doesn't fit your workflow, you can stop using it any time.",
    path: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Unlimited Usage',
    body: "We don't charge per order or per table during the launch phase. Use it every day, all day, at no extra cost.",
    path: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
];

const FAQS = [
  {
    question: 'So is the software free or not?',
    answer:
      'Both parts are true, and we would rather be plain about it. The software is free to run during our launch phase — no monthly fee, no per-order fee, no per-table fee. What you pay for is the one-time setup that gets your restaurant live.',
  },
  {
    question: 'How much is the setup charge?',
    answer:
      'It is kept deliberately low, and the team confirms the exact amount on your demo call so you get a real number for your restaurant rather than a guess from a web page. The demo itself is free and carries no obligation.',
  },
  {
    question: 'Are there any hidden fees?',
    answer:
      'No. Beyond the one-time setup there is nothing recurring during the launch phase — orders, tables and staff accounts are all included. If you later connect online payments, your own payment provider may charge transaction fees; that is their charge, not ours.',
  },
  {
    question: 'Will I have to pay later?',
    answer:
      "In the future we may add paid plans with extra features. If that happens, you'll be notified clearly and given time to decide what works best for you. We want Tap N Bite to stay accessible, especially for smaller businesses.",
  },
  {
    question: 'Can I export my data?',
    answer: "Yes. You will be able to export key data like sales reports so you're never locked in.",
  },
];

export default function Pricing() {
  return (
    <main id="main">
      <Seo
        title="Pricing – Tap N Bite QR Restaurant Ordering"
        description="One-time setup charge, then the Tap N Bite software is free to run during our launch phase — no monthly fee, no per-order fee, no per-table fee. See exactly what's included."
        keywords="Tap N Bite pricing, restaurant software cost, one-time setup fee, QR menu pricing, hospitality SaaS pricing, no monthly fee restaurant software, affordable POS alternative, QR ordering pricing, restaurant plans"
      />

      {/* Page hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-cream to-red-50/70 pt-20 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.35]" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-300/25 blur-3xl animate-blob" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-brand-200/80 bg-white/80 px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm backdrop-blur">
              <PingDot />
              One-Time Setup · Software Free
            </div>
            <AnimatedText
              as="h1"
              className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-slate-900"
              text="Pay Once to Get Set Up."
              highlight="The Software Is Free"
              highlightClassName="text-gradient animate-gradient-x"
              immediate
              delay={0.15}
            />
            <p className="text-xl leading-relaxed text-slate-600">
              We charge a single one-time fee to get your restaurant live — menu built, QR codes printed, floor plan
              mapped. After that the software itself is free to run during our launch phase: no monthly fee, no
              per-order fee, no per-table fee.
            </p>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 md:grid-cols-2">
            <div className="relative" data-reveal="left">
              <div className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-brand-400 to-ember-500 opacity-25 blur-2xl" />
              <div className="absolute -top-4 left-1/2 z-10 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-500 to-ember-500 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-brand-500/30">
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                  </svg>
                  Popular
                </span>
              </div>
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-brand-500 bg-white p-8 shadow-glow-lg">
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-100 opacity-60" />
                <div className="relative">
                  <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Current Plan</div>
                  <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900">Launch Plan</h2>
                  <div className="mb-2 flex items-end gap-2">
                    <span className="text-6xl font-extrabold tracking-tight text-gradient">Free</span>
                    <span className="pb-2 text-sm font-medium text-slate-500">software, while we're in launch</span>
                  </div>
                  <p className="mb-6 text-sm text-slate-500">
                    No monthly fee · No per-order fee · No per-table fee
                  </p>

                  <div className="mb-8 rounded-2xl border border-brand-200 bg-brand-50/70 p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-bold uppercase tracking-[0.14em] text-brand-700">
                        + One-time setup
                      </span>
                      <span className="text-sm font-semibold text-brand-700">Confirmed on your demo</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      A single charge to get you live — we build your menu, generate your QR codes and map your floor
                      plan. It's kept deliberately low, and the team gives you the exact amount for your restaurant on
                      the call.
                    </p>
                  </div>

                  <p className="mb-8 text-slate-600">For restaurants of any size during our launch phase.</p>
                  <ul className="mb-8 space-y-3.5">
                    {INCLUDED.map((item) => (
                      <CheckItem key={item} draw>
                        {item}
                      </CheckItem>
                    ))}
                  </ul>
                  <Link
                    to="/#contact"
                    className="btn-sheen group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-ember-500 px-6 py-4 text-base font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg"
                  >
                    Book a Free Demo
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <p className="mt-4 text-center text-sm text-slate-500">
                    The demo is free with no obligation. Nothing recurring after setup, and you can leave at any time.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-slate-50/60 p-8 shadow-card" data-reveal="right">
              <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Future Plans</div>
              <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900">Growing & Pro Plans</h2>
              <div className="mb-6">
                <span className="text-5xl font-extrabold tracking-tight text-slate-400">Coming Soon</span>
              </div>
              <p className="mb-8 text-slate-600">
                We may introduce paid plans later, focused on advanced analytics and inventory.
              </p>
              <ul className="mb-8 space-y-3.5">
                {FUTURE.map((item) => (
                  <MutedCheckItem key={item}>{item}</MutedCheckItem>
                ))}
              </ul>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
                We will always communicate pricing changes clearly and early. Our goal is to stay affordable for smaller
                restaurants.
              </div>
            </div>
          </div>

          {/* What the one-time charge actually buys */}
          <div
            className="mt-14 rounded-[2rem] border border-brand-100 bg-gradient-to-br from-orange-50/80 to-red-50/60 p-8 sm:p-10"
            data-reveal=""
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
                  What the setup fee covers
                </div>
                <h2 className="mb-4 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  We do the setup, you just open
                </h2>
                <p className="leading-relaxed text-slate-600">
                  The one-time charge is for the work of getting your restaurant properly configured — not for the
                  software. Most venues are taking live orders the same day.
                </p>
              </div>
              <ul className="space-y-3.5 lg:col-span-7">
                {SETUP_INCLUDES.map((item) => (
                  <CheckItem key={item} draw>
                    {item}
                  </CheckItem>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 to-red-50 py-24">
        <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center" data-reveal="">
            <h2 className="mb-4 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              What the Launch Plan Gives You
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Everything you need to run QR ordering from day one — one setup charge, then no hidden fees or surprise
              bills.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {VALUES.map((value) => (
              <div
                key={value.title}
                data-reveal=""
                className="group rounded-3xl border border-white/80 bg-white p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <IconTile>
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={value.path} />
                  </svg>
                </IconTile>
                <h3 className="mb-3 text-xl font-bold tracking-tight text-slate-900">{value.title}</h3>
                <p className="leading-relaxed text-slate-600">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center" data-reveal="">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
              FAQ
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">Pricing Questions</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <FaqItem key={faq.question} question={faq.question} answer={faq.answer} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CtaBanner
            title="Get Your Restaurant Live With Tap N Bite"
            body="Become one of our early partner restaurants and help shape the future of digital ordering. The demo is free — the team confirms your setup cost on the call."
            ctaLabel="Book Your Free Demo"
            ctaTo="/#contact"
          />
        </div>
      </section>
    </main>
  );
}
