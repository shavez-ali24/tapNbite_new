/**
 * Lead capture. Shared by the contact form and the chat assistant so both land in
 * the same Google Sheet with the same column names.
 *
 * The Apps Script Web App reads: email, phone, city, restaurantName, preferredTime,
 * source, message (see docs/google-sheet-webhook.md). It stamps its own timestamp.
 */
export const SHEET_WEBHOOK =
  import.meta.env.VITE_SHEET_WEBHOOK_URL ||
  'https://script.google.com/macros/s/AKfycbxUF0Bi7qYyBb1gXYAd7yBYNQOWRCZOPAjm0xd1Wws4etTxMvU_9CKiuLm7IXqcp4Q/exec';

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

  let res;
  try {
    res = await fetch(SHEET_WEBHOOK, { method: 'POST', body });
  } catch {
    // A correctly deployed Web App ("Who has access: Anyone") answers with readable
    // CORS headers. A throw here means the request never got through — almost always
    // a 401 from a deployment that still requires a Google sign-in. Never report that
    // as success: a `mode: 'no-cors'` retry would look like it worked and silently
    // drop the lead.
    return false;
  }

  if (!res.ok) return false;

  // Apps Script catches its own exceptions and still answers 200, so a 2xx alone is
  // not proof. Inspect the body.
  const text = await res.text().catch(() => '');
  if (!text) return false;

  try {
    const decoded = JSON.parse(text);
    const result = String(decoded.result ?? decoded.status ?? '').toLowerCase();
    if (decoded.ok === false) return false;
    if (result === 'error' || result === 'fail' || result === 'failure') return false;
    return result === 'success' || result === 'ok' || decoded.ok === true;
  } catch {
    // Not JSON. If Google served its sign-in page instead of the script, that is a
    // misconfigured deployment, not a written row.
    return !/<(!doctype|html)/i.test(text.slice(0, 200));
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
