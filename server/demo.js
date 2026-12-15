import { pushLeadToSheet } from './leads.js';

const fields = ['restaurantName', 'phone', 'email', 'city', 'preferredTime', 'company'];
export function validateDemo(input) {
  if (
    !input ||
    typeof input !== 'object' ||
    Array.isArray(input) ||
    Object.keys(input).some((key) => !fields.includes(key))
  )
    return null;
  const lead = { source: 'contact-form' };
  for (const key of fields) {
    const value = input[key] ?? '';
    if (typeof value !== 'string' || value.length > 120 || /[\x00-\x1f\x7f]/.test(value)) return null;
    lead[key] = value.trim();
  }
  if (
    lead.company ||
    !lead.restaurantName ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email) ||
    !/^\+?[0-9 ()-]+$/.test(lead.phone) ||
    !/^\d{7,15}$/.test(lead.phone.replace(/\D/g, ''))
  )
    return null;
  delete lead.company;
  return lead;
}

export function demoEnabled() {
  return (
    process.env.DEMO_DELIVERY_VERIFIED === 'true' &&
    /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(process.env.SHEET_WEBHOOK_URL || '')
  );
}

export function demoHandler(enabled = demoEnabled, save = pushLeadToSheet) {
  const attempts = new Map();
  return async (req, res) => {
    const send = (status, data = { accepted: false }) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(data));
    };
    if (req.url === '/demo-config.json') return send(200, { enabled: enabled() });
    if (!enabled()) return send(503);
    if (req.method !== 'POST') return send(405);
    if (req.headers.origin !== 'https://tapnbite.com') return send(403);
    if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return send(415);
    const ip = req.socket.remoteAddress;
    const now = Date.now();
    for (const [key, item] of attempts) if (item.until <= now) attempts.delete(key);
    const rate = attempts.get(ip) || { count: 0, until: now + 60000 };
    if (++rate.count > 10) return send(429);
    attempts.set(ip, rate);
    let lead;
    try {
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        if ((size += chunk.length) > 4096) return send(413);
        chunks.push(chunk);
      }
      lead = validateDemo(JSON.parse(Buffer.concat(chunks).toString()));
    } catch {
      return send(400);
    }
    if (!lead) return send(422);
    try {
      if ((await save(lead)) === true) return send(201, { accepted: true });
    } catch {
      /* Do not expose delivery errors or customer data. */
    }
    return send(502);
  };
}
