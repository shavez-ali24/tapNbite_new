import { useState } from 'react';

export default function TableOrderTrial() {
  const [step, setStep] = useState(0);
  return (
    <section
      className="rounded-3xl border border-orange-200 bg-orange-50 p-5 sm:p-8"
      aria-label="Table order demo"
    >
      <p className="mb-4 text-sm font-semibold text-brand-800">
        Interactive example · No order leaves this device
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h3 className="font-display font-bold">Guest · Table 7</h3>
          <p className="my-4">{step === 0 ? 'Start with the QR code on the table.' : '1 × Paneer tikka'}</p>
          <button type="button" className="action" onClick={() => setStep((step + 1) % 3)}>
            {['Simulate QR scan', 'Place sample order', 'Try again'][step]}
          </button>
        </div>
        <div className="rounded-2xl bg-ink-900 p-5 text-white">
          <h3 className="font-display font-bold">Kitchen screen</h3>
          <div className="mt-4" role="status" aria-live="polite">
            {step === 2 ? (
              <>
                <strong className="text-orange-300">New order · Table 7</strong>
                <p>1 × Paneer tikka</p>
              </>
            ) : (
              'Waiting for an order'
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
