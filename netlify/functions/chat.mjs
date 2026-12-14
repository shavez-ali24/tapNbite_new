import { sendChat } from '../../server/chat.js';
export const config = { path: '/api/chat' };
const hits = new Map();
export default async function handler(request, context) {
  if (
    process.env.CONTEXT !== 'production' ||
    request.method !== 'POST' ||
    request.headers.get('origin') !== 'https://tapnbite.com' ||
    !request.headers.get('content-type')?.startsWith('application/json')
  )
    return new Response(null, { status: 403 });
  const now = Date.now();
  for (const [key, entry] of hits) if (entry.until <= now) hits.delete(key);
  const entry = hits.get(context.ip) || { until: now + 60000, count: 0 };
  hits.set(context.ip, entry);
  if (++entry.count > 12) return new Response(null, { status: 429 });
  try {
    const text = await request.text();
    if (text.length > 16000) return new Response(null, { status: 413 });
    const { messages } = JSON.parse(text);
    if (!Array.isArray(messages)) throw Error();
    return Response.json(await sendChat(messages), { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return new Response(null, { status: 400 });
  }
}
