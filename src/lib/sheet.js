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
    return false;
  }

  if (!res.ok) return false;

  // Apps Script catches its own exceptions and still answers 200, so a 2xx alone is
  // not proof. Inspect the body.
  const text = await res.text().catch(() => '');
  if (!text) return false;

  try {
    const decoded = JSON.parse(text);
    const statuses = [decoded.result, decoded.status].filter((v) => v !== undefined);
    if ('ok' in decoded && decoded.ok !== true) return false;
    return (
      (statuses.length > 0 || decoded.ok === true) &&
      statuses.every((value) => typeof value === 'string' && /^(success|ok)$/i.test(value))
    );
  } catch {
    // Not JSON. If Google served its sign-in page instead of the script, that is a
    // misconfigured deployment, not a written row.
    return /^(success|ok)$/i.test(text.trim());
  }
}
