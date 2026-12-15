import { testMode } from './analytics.js';
export async function sendChat(messages) {
  if (testMode)
    return {
      reply: 'Chat is unavailable. Please request a demo on WhatsApp.',
      leadSaved: false,
    };
  const r = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: messages.slice(-24) }),
  });
  if (!r.ok) throw Error('Chat is unavailable. Please request a demo on WhatsApp.');
  return r.json();
}
