import { writeSheet } from './sheet.js';
import { testMode } from './analytics.js';
/**
 * Lead capture. Shared by the contact form and the chat assistant so both land in
 * the same Google Sheet with the same column names.
 *
 * The Apps Script Web App reads: email, phone, city, restaurantName, preferredTime,
 * source, message (see docs/google-sheet-webhook.md). It stamps its own timestamp.
 */
export const SHEET_WEBHOOK =
  !import.meta.env.DEV &&
  import.meta.env.MODE === 'production' &&
  import.meta.env.VITE_DEMO_PREVIEW === 'false'
    ? import.meta.env.VITE_SHEET_WEBHOOK_URL || ''
    : '';

/**
 * Append a lead row. Resolves true when the row was (almost certainly) written.
 *
 * The body is form-encoded and carries no custom headers on purpose: that keeps the
 * request CORS-simple, so Apps Script never sees a preflight it cannot answer.
 */
export async function pushLeadToSheet(lead) {
  if (testMode) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return location.search !== '?testFailure=1';
  }
  if (!SHEET_WEBHOOK) return false;

  return writeSheet(SHEET_WEBHOOK, lead);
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
    if (Array.isArray(stored))
      hits = stored.filter((t) => typeof t === 'number' && t > now - windowSeconds * 1000);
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
