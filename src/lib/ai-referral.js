const sources = new Map([
  ['chatgpt.com', 'chatgpt'],
  ['chat.openai.com', 'chatgpt'],
  ['gemini.google.com', 'gemini'],
  ['copilot.microsoft.com', 'copilot'],
  ['perplexity.ai', 'perplexity'],
  ['www.perplexity.ai', 'perplexity'],
  ['claude.ai', 'claude'],
  ['grok.com', 'grok'],
]);
export function aiReferral(referrer) {
  try {
    const url = new URL(referrer);
    return url.protocol === 'https:' ? sources.get(url.hostname) : undefined;
  } catch {
    return undefined;
  }
}
export const aiEvents = [...new Set(sources.values())].flatMap((source) => [
  'ai_referral_' + source,
  'ai_lead_' + source,
]);
