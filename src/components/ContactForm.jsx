import { useTestMode, track } from '../lib/analytics.js';
import { useRef } from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from './icons.jsx';
import { leadRateOk, pushLeadToSheet } from '../lib/leads.js';

/**
 * Writes the lead straight to the Google Sheet — there is no PHP backend any more.
 *
 * Fields mirror the Sheet's columns (see docs/google-sheet-webhook.md):
 * restaurantName, email, phone, city, preferredTime, source. The Sheet's Notes
 * column is left to the chatbot — the form does not ask for a message.
 */
const FIELDS = [
  { name: 'restaurantName', label: 'Restaurant name', type: 'text', required: true },
  { name: 'email', label: 'Work email', type: 'email', required: true },
  { name: 'phone', label: 'Phone number', type: 'tel', required: true },
  { name: 'city', label: 'City', type: 'text', required: false },
  {
    name: 'preferredTime',
    label: 'Best time to call',
    type: 'text',
    required: false,
    placeholder: 'e.g. tomorrow after 4pm',
  },
];

const inputClass = 'field w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 outline-none';

export default function ContactForm() {
  const testMode = useTestMode();
  const started = useRef(false);
  const inFlight = useRef(false);
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    if (sending || inFlight.current) return;

    const data = new FormData(e.target);

    // Honeypot: bots fill hidden inputs. Pretend it worked and write nothing.
    if ((data.get('company') || '').trim() !== '') {
      navigate('/thank-you');
      return;
    }
    data.delete('company');

    if (
      !data.get('restaurantName').trim() ||
      !/^\+?[0-9 ()-]+$/.test(data.get('phone')) ||
      data.get('phone').replace(/\D/g, '').length < 7 ||
      data.get('phone').replace(/\D/g, '').length > 15
    )
      return setError('Check the restaurant name and phone number.');
    if (!testMode && !leadRateOk()) return setError('Too many attempts. Please try later.');
    const form = e.target;
    inFlight.current = true;
    setSending(true);
    setError('');

    const written = await pushLeadToSheet({
      ...Object.fromEntries(data),
      source: 'contact-form',
    });

    inFlight.current = false;
    setSending(false);

    if (!written) {
      track('form_submission_failure');
      setError('We could not submit your request right now. Please try again, or message us on WhatsApp.');
      return;
    }

    track('form_submission_success');
    track('request_demo');
    track('generate_lead');
    form.reset();
    navigate('/thank-you');
  }

  return (
    <form
      method="post"
      data-clarity-mask="true"
      onFocus={() => {
        if (!started.current) {
          started.current = true;
          track('contact_form_start');
        }
      }}
      onSubmit={onSubmit}
      className="relative rounded-3xl border border-slate-200/90 bg-white/95 p-8 shadow-card-hover backdrop-blur"
    >
      <div className="space-y-5">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {FIELDS.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="mb-2 block text-sm font-semibold text-slate-900">
              {field.label}
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              maxLength={120}
              required={field.required}
              placeholder={field.placeholder}
              className={inputClass}
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={sending}
          className="btn-sheen group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-ember-500 px-6 py-4 text-base font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {sending ? 'Sending…' : 'Request a Demo'}
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        {error ? (
          <p role="alert" className="text-center text-xs font-medium text-ember-600">
            {error}
          </p>
        ) : (
          <p className="text-center text-xs text-slate-500">
            {testMode
              ? 'Test only · No enquiry will be sent.'
              : 'Your request will be sent directly to our team.'}
          </p>
        )}
      </div>
    </form>
  );
}
