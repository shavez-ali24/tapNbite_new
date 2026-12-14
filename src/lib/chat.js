import { testMode } from './analytics.js';
export async function sendChat(messages) {
  if (testMode)
    return {
      reply: 'Local test only. No message was sent. Try the demo form to simulate a callback request.',
      leadSaved: false,
    };
  const r = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: messages.slice(-24) }),
  });
  if (!r.ok) throw Error('Chat is unavailable. Please use the demo form or WhatsApp.');
  return r.json();
}
