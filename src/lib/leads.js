/**
 * Lead capture. Shared by the contact form and the chat assistant so both land in
 * the same Google Sheet with the same column names.
 *
 * The Apps Script Web App reads: email, phone, city, restaurantName, preferredTime,
 * source, message (see docs/google-sheet-webhook.md). It stamps its own timestamp.
 */
export const SHEET_WEBHOOK =
  import.meta.env.VITE_SHEET_WEBHOOK_URL ||
  'https://script.google.com/macros/s/AKfycbweyzu9lF5p4T5VdUKr4Z8-hTMgkz8JHDvSJQ02VGBq9bElQxy8gYrLxcI7fmnAb6ej/exec';

/**
 * Append a lead row. Resolves true when the row was (almost certainly) written.
 *
 * The body is form-encoded and carries no custom headers on purpose: that keeps the
 * request CORS-simple, so Apps Script never sees a preflight it cannot answer.
 */
export async function pushLeadToSheet(lead) {
  if (!SHEET_WEBHOOK) return false;

  const body = new URLSearchParams(
    Object.fromEntries(Object.entries(lead).filter(([, v]) => v !== undefined && v !== null && v !== ''))
  );

  try {
    const res = await fetch(SHEET_WEBHOOK, { method: 'POST', body });
    // Apps Script catches its own exceptions and still answers 200, so inspect the
    // body when it is readable.
    const text = await res.text().catch(() => '');
    if (text) {
      try {
        const decoded = JSON.parse(text);
        const result = String(decoded.result ?? decoded.status ?? '').toLowerCase();
        if (result === 'error' || result === 'fail' || result === 'failure' || decoded.ok === false) return false;
      } catch {
        // Not JSON — Apps Script sometimes returns its HTML wrapper. Treat 2xx as written.
      }
    }
    return res.ok || res.type === 'opaque';
  } catch {
    // Some deployments omit CORS headers on the redirect hop, which surfaces as a
    // TypeError even though the row was written. Re-send opaquely so nothing is lost.
    try {
      await fetch(SHEET_WEBHOOK, { method: 'POST', mode: 'no-cors', body });
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * Per-browser sliding window, standing in for the old per-IP cap. Not a security
 * boundary — just a brake on a runaway assistant or an impatient visitor.
 */
export function leadRateOk(limit = 5, windowSeconds = 3600) {
  const KEY = 'tnb-lead-writes';
  const now = Date.now();

  let hits = [];
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (Array.isArray(stored)) hits = stored.filter((t) => typeof t === 'number' && t > now - windowSeconds * 1000);
  } catch {
    hits = [];
  }

  if (hits.length >= limit) return false;

  hits.push(now);
  try {
    localStorage.setItem(KEY, JSON.stringify(hits));
  } catch {
    // Private mode / storage disabled — proceed rather than block a real lead.
  }
  return true;
}
