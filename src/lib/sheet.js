export async function writeSheet(endpoint, lead) {
  const body = new URLSearchParams(
    Object.fromEntries(
      Object.entries(lead)
        .map(([key, val]) => [key, typeof val === 'string' && /^\s*[=+@-]/.test(val) ? "'" + val : val])
        .filter(([, v]) => v !== undefined && v !== null && v !== ''),
    ),
  );

  let res;
  try {
    res = await fetch(endpoint, { method: 'POST', body, signal: AbortSignal.timeout(12000) });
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
    return /^(success|ok)$/i.test(text.trim());
  }
}
