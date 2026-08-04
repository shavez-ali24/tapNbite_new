/**
 * Chat assistant, ported from the old chat.php. The conversation, the save_lead tool
 * loop and the tool-argument validation now all run in the browser.
 *
 * SECURITY: with no server there is nowhere to hide the API key — whatever is in
 * VITE_DEEPSEEK_API_KEY is readable in the built bundle by anyone who opens
 * devtools. Use a key that is restricted and spend-capped, rotate it if abused, and
 * move this file behind a serverless function if that is not acceptable.
 */
import { SYSTEM_PROMPT } from '../data/chatKnowledge.js';
import { leadRateOk, pushLeadToSheet } from './leads.js';

const ENDPOINT = 'https://api.deepseek.com/chat/completions';
const API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY || '';
const MODEL = import.meta.env.VITE_DEEPSEEK_MODEL || 'deepseek-chat';

const MAX_TURNS = 24; // conversation messages carried into the request
const MAX_CHARS = 1500; // per message
const MAX_TOTAL = 8000; // whole conversation
const MAX_ROUNDS = 3; // model calls per send, including tool follow-ups

export const CHAT_CONFIGURED = API_KEY !== '';

/**
 * The one tool the model may call. Descriptions are part of the prompt surface — they
 * are what stops it firing with invented values.
 */
const TOOLS = [
  {
    type: 'function',
    function: {
      name: 'save_lead',
      description:
        "Record a restaurant owner's contact details so the Tap N Bite team can call them " +
        'about a demo. Call this only when the person has actually given you their restaurant ' +
        'name, city, phone number, email AND their preferred time for the call. Ask for the ' +
        'preferred time before calling this. Never invent, guess, autocomplete or use ' +
        'placeholder values. Call it once per person; do not call it again after it has succeeded.',
      parameters: {
        type: 'object',
        properties: {
          restaurantName: { type: 'string', description: 'Name of their restaurant, cafe or cloud kitchen, as they gave it.' },
          city: { type: 'string', description: 'City or town the restaurant is in.' },
          phone: { type: 'string', description: 'Phone or WhatsApp number exactly as given, digits and + only.' },
          email: { type: 'string', description: 'Email address exactly as given.' },
          preferredTime: {
            type: 'string',
            description:
              'When they want the demo call, in their own words (e.g. "tomorrow after 4pm", ' +
              '"weekday mornings", "anytime"). Always ask for this before saving. Empty string ' +
              'only if they explicitly refused to say.',
          },
          name: { type: 'string', description: "The person's own name if they gave it, otherwise an empty string." },
          notes: { type: 'string', description: 'One short line on their main problem or requirement, if mentioned.' },
        },
        required: ['restaurantName', 'city', 'phone', 'email'],
      },
    },
  },
];

const str = (value) => (value === undefined || value === null ? '' : String(value).trim());

/** Validate the model's tool arguments and write the lead. */
async function saveLead(args) {
  const restaurantName = str(args.restaurantName);
  const city = str(args.city);
  const phone = str(args.phone);
  const email = str(args.email);
  const notes = str(args.notes);

  const missing = Object.entries({
    'restaurant name': restaurantName,
    city,
    'phone number': phone,
    email,
  })
    .filter(([, value]) => value === '')
    .map(([label]) => label);

  if (missing.length) {
    return {
      ok: false,
      message: `Not saved. Still missing: ${missing.join(', ')}. Ask the user for these before calling save_lead again.`,
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return {
      ok: false,
      message: 'Not saved. That email address is not valid. Ask the user to confirm it, then call save_lead again.',
    };
  }

  // Loose on format (international numbers vary), strict on being a plausible number.
  if ((phone.match(/\d/g) || []).length < 7) {
    return {
      ok: false,
      message: 'Not saved. That phone number looks incomplete. Ask the user to confirm it, then call save_lead again.',
    };
  }

  if (!leadRateOk()) {
    return {
      ok: false,
      message:
        'Not saved. Too many submissions from this visitor. Ask them to WhatsApp +91 97597 77779 instead.',
    };
  }

  const written = await pushLeadToSheet({
    restaurantName,
    email,
    phone,
    city,
    preferredTime: str(args.preferredTime),
    message: notes,
    source: 'chatbot',
  });

  if (!written) {
    return {
      ok: false,
      message:
        'The system could not store the details. Apologise briefly and ask them to WhatsApp ' +
        '+91 97597 77779 or email Contact@tapnbite.com. Do not retry save_lead.',
    };
  }

  return {
    ok: true,
    saved: true,
    message:
      'Saved. Confirm warmly that the team will reach out, restate the phone number you ' +
      'recorded so they can correct it if wrong, and do not ask for these details again.',
  };
}

class ChatError extends Error {}

async function callModel(conversation) {
  let res;
  try {
    res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: conversation,
        tools: TOOLS,
        temperature: 0.3,
        max_tokens: 700,
        stream: false,
      }),
    });
  } catch {
    throw new ChatError('The assistant is unreachable right now. Please try again.');
  }

  if (res.status === 401 || res.status === 403 || res.status === 402) {
    throw new ChatError('The assistant is not available right now.');
  }
  if (res.status === 429) {
    throw new ChatError('The assistant is busy. Please try again in a moment.');
  }
  if (!res.ok) {
    throw new ChatError('The assistant could not answer. Please try again.');
  }

  const data = await res.json().catch(() => null);
  if (!data) throw new ChatError('The assistant could not answer. Please try again.');
  return data;
}

/** Trim the client-side history the way chat.php used to validate it. */
function prepare(messages) {
  let trimmed = messages
    .map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: str(m.content).slice(0, MAX_CHARS),
    }))
    .filter((m) => m.content !== '')
    .slice(-MAX_TURNS);

  // The last turn must be the user's.
  while (trimmed.length && trimmed[trimmed.length - 1].role !== 'user') trimmed.pop();

  const total = trimmed.reduce((sum, m) => sum + m.content.length, 0);
  if (total > MAX_TOTAL) throw new ChatError('This conversation is too long. Please start a new chat.');
  if (!trimmed.length) throw new ChatError('Please type a question.');

  return trimmed;
}

/**
 * Send a conversation and get the assistant's next line.
 *
 * @param {Array<{role:string,content:string}>} messages
 * @returns {Promise<{reply:string,leadSaved:boolean}>}
 * @throws {Error} with a message safe to show the visitor
 */
export async function sendChat(messages) {
  if (!CHAT_CONFIGURED) {
    throw new ChatError('The assistant is not configured yet. Please WhatsApp us on +91 97597 77779.');
  }

  const conversation = [{ role: 'system', content: SYSTEM_PROMPT }, ...prepare(messages)];
  let reply = null;
  let leadSaved = false;

  for (let round = 0; round < MAX_ROUNDS; round += 1) {
    const data = await callModel(conversation);
    const message = data?.choices?.[0]?.message;
    if (!message) throw new ChatError('The assistant could not answer. Please try again.');

    const toolCalls = Array.isArray(message.tool_calls) ? message.tool_calls : [];
    if (toolCalls.length) {
      // The assistant turn carrying tool_calls must be replayed before the results.
      conversation.push(message);

      for (const call of toolCalls) {
        let args = {};
        try {
          args = JSON.parse(call.function?.arguments || '{}') || {};
        } catch {
          args = {};
        }

        let result;
        if (call.function?.name === 'save_lead') {
          // eslint-disable-next-line no-await-in-loop -- tool results must be sequential
          result = await saveLead(args);
          if (result.saved) leadSaved = true;
        } else {
          result = { ok: false, message: 'Unknown tool. Answer the user directly instead.' };
        }

        conversation.push({
          role: 'tool',
          tool_call_id: String(call.id || ''),
          content: JSON.stringify({ ok: result.ok, message: result.message }),
        });
      }

      continue; // ask the model to speak now that it has the results
    }

    if (typeof message.content === 'string' && message.content.trim() !== '') {
      reply = message.content.trim();
    }
    break;
  }

  if (reply === null) {
    // Ran out of rounds, or the model returned only tool calls. Don't leave them hanging.
    reply = leadSaved
      ? 'Thanks — I have passed your details to the team and they will be in touch shortly.'
      : 'Sorry, I lost my train of thought there. Could you say that again?';
  }

  return { reply, leadSaved };
}
