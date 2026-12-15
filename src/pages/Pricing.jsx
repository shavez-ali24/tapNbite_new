import { brand, annualPrice, monthlyPrice, quoteTerms } from '../data/knowledge.js';
import DemoLink from '../components/DemoLink.jsx';
import useScrollReveal from '../hooks/useScrollReveal.js';
import { Link } from 'react-router-dom';
import AnimatedText from '../components/AnimatedText.jsx';
import { ArrowRight } from '../components/icons.jsx';
import { CheckItem, CtaBanner, FaqItem, PingDot } from '../components/ui.jsx';

const INCLUDED = [
  'Table-specific QR codes',
  'Menu items and categories',
  'Eat here, takeaway, and delivery order types',
  'Live table view of your whole floor',
  'Admin panel for menu & order management',
  'Sales analytics dashboard',
  'Staff accounts with limited permissions',
  'Restaurant branding (logo, colors, details)',
];

const FAQS = [
  { question: 'What does one restaurant pay in India?', answer: brand.pricing },
  {
    question: 'How do I check the full invoice amount?',
    answer:
      'Ask the team to list setup tasks, any equipment you need and applicable taxes separately. Confirm the total before ordering.',
  },
  {
    question: 'What can I try during the demo?',
    answer:
      'Bring a sample menu and ask to send an order from a table to the kitchen. Check how your staff handles an unavailable item.',
  },
];

export default function Pricing() {
  useScrollReveal();
  return (
    <main id="main">
      {/* Page hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-cream to-red-50/70 pt-20 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.35]" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-300/25 blur-3xl animate-blob" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-brand-200/80 bg-white/80 px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm backdrop-blur">
              <PingDot />
              India · Per restaurant
            </div>
            <AnimatedText
              as="h1"
              className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-slate-900"
              text="Restaurant software pricing"
              highlight={`${annualPrice}/year or ${monthlyPrice}/month`}
              highlightClassName="text-gradient animate-gradient-x"
              immediate
              delay={0.15}
            />
            <p className="text-xl leading-relaxed text-slate-600">{quoteTerms}</p>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 md:grid-cols-2">
            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-brand-500 bg-white p-8 shadow-glow-lg">
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-100 opacity-60" />
                <div className="relative">
                  <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
                    India pricing
                  </div>
                  <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900">
                    Choose how you pay
                  </h2>
                  <dl className="mb-6 grid gap-3 sm:grid-cols-2">
                    {[
                      ['Yearly', annualPrice],
                      ['Monthly', monthlyPrice],
                    ].map(([period, price]) => (
                      <div key={period} className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
                        <dt className="font-semibold text-slate-700">{period}</dt>
                        <dd className="font-display text-3xl font-bold text-brand-800">
                          {price}
                          <span className="block font-sans text-sm font-medium text-slate-600">
                            per restaurant
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mb-8 space-y-3.5">
                    {INCLUDED.map((item) => (
                      <CheckItem key={item} draw>
                        {item}
                      </CheckItem>
                    ))}
                  </ul>
                  <Link
                    to="/request-demo"
                    className="btn-sheen group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-ember-500 px-6 py-4 text-base font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg"
                  >
                    Book a Free Demo
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <p className="mt-4 text-center text-sm text-slate-500">
                    Bring a sample menu and a table number.
                  </p>
                </div>
              </div>
            </div>

            <aside className="rounded-[2rem] border border-orange-100 bg-orange-50 p-7">
              <h2 className="mb-4 text-2xl font-bold text-slate-900">Before you decide</h2>
              <p className="mb-5 text-slate-700">{quoteTerms}</p>
              <ul className="mb-7 list-disc space-y-3 pl-5 text-slate-700">
                <li>Who will enter menu items, prices and photos?</li>
                <li>Who will map the floor and print the table codes?</li>
                <li>Which devices do we need for the kitchen and counter?</li>
                <li>Can the team demonstrate a full shift change?</li>
              </ul>
              <DemoLink />
            </aside>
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
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Pricing Questions
            </h2>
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
            body="Try an order from your own menu and check the full quote for your restaurant."
            ctaLabel="Book Your Free Demo"
            ctaTo="/#contact"
          />
        </div>
      </section>
    </main>
  );
}
