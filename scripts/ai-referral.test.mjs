import test from 'node:test';
import assert from 'node:assert/strict';
import { aiReferral, aiEvents } from '../src/lib/ai-referral.js';
test('attribute only explicit AI sources, discard paths and generic search traffic', () => {
  for (const host of [
    'chatgpt.com',
    'chat.openai.com',
    'gemini.google.com',
    'copilot.microsoft.com',
    'www.perplexity.ai',
    'perplexity.ai',
    'claude.ai',
    'grok.com',
  ]) {
    const source = aiReferral('https://' + host + '/private?name=abc');
    assert(aiEvents.includes('ai_lead_' + source));
    assert(aiEvents.includes('ai_referral_' + source));
  }
  for (const value of [
    '',
    'https://bing.com',
    'https://google.com',
    'https://x.com',
    'https://chatgpt.com.evil.com',
    'https://claude.ai@invalid.example',
    'http://grok.com',
  ])
    assert.equal(aiReferral(value), undefined);
});
