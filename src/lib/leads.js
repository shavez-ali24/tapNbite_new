export async function submitDemo(lead) {
  try {
    const response = await fetch('/api/demo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    });
    return response.status === 201 && (await response.json()).accepted === true;
  } catch {
    return false;
  }
}
