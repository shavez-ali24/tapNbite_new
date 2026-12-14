import { useEffect, useRef, useState } from 'react';
import { ChatBubble, Close, Refresh, Send } from './icons.jsx';
import { track } from '../lib/analytics.js';

const GREETING =
  "Hi, I'm Ryan from Tap N Bite. We're onboarding restaurants right now and going " +
  'live takes about 15 minutes — the demo is free, no obligation.\n\nWhat kind of ' +
  'place are you running, and how are you taking table orders at the moment?';

const SUGGESTIONS = [
  'What does it cost?',
  'What would this fix for me?',
  'How fast can I go live?',
  'I already have a POS',
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [messages, setMessages] = useState([{ role: 'assistant', content: GREETING }]);
  const [draft, setDraft] = useState('');

  const logRef = useRef(null);
  const inputRef = useRef(null);
  const toggleRef = useRef(null);
  // Only the real turns are sent upstream; the greeting is client-side copy.
  const historyRef = useRef([]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, busy]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if(open) track("chatbot_open");
    if (open && window.matchMedia('(min-width: 640px)').matches) inputRef.current?.focus();
    if (!open && historyRef.current.length) toggleRef.current?.focus({preventScroll:true});
  }, [open]);

  const autoGrow = (el) => {
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  };

  async function ask(raw) {
    const text = (raw || '').trim();
    if (busy || !text) return;

    setShowSuggestions(false);
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    historyRef.current = [...historyRef.current, { role: 'user', content: text }];
    setDraft('');
    autoGrow(inputRef.current);
    setBusy(true);

    try {
      const {sendChat}=await import("../lib/chat.js");
      const { reply,leadSaved } = await sendChat(historyRef.current);
      if(leadSaved){track('chatbot_lead');track('generate_lead')}
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      historyRef.current = [...historyRef.current, { role: 'assistant', content: reply }];
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: err?.message || 'Something went wrong. Please try again.' },
      ]);
      // Drop the unanswered turn so a retry doesn't stack duplicates.
      historyRef.current = historyRef.current.slice(0, -1);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  function resetChat() {
    historyRef.current = [];
    setMessages([{ role: 'assistant', content: GREETING }]);
    setShowSuggestions(true);
    setDraft('');
    setBusy(false);
    autoGrow(inputRef.current);
    inputRef.current?.focus();
  }

  return (
    <div data-clarity-mask="true" id="tnb-chat" className="fixed bottom-24 right-5 z-50 sm:bottom-28 sm:right-6">
      <div
        className={`absolute bottom-16 right-0 flex w-[min(23rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-glow-lg transition-all duration-300 sm:bottom-[4.25rem] ${
          open ? '' : 'pointer-events-none invisible translate-y-3 scale-95 opacity-0'
        }`}
        role="dialog"
        aria-modal="false"
        aria-labelledby="tnb-chat-heading"
        aria-describedby="tnb-chat-subheading"
      >
        <div className="relative flex items-center gap-3 bg-gradient-to-r from-brand-500 to-ember-500 px-5 py-4 text-white">
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_120%_at_10%_0%,rgba(255,255,255,0.22),transparent_70%)]" />
          <span className="relative inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-white/20 ring-1 ring-inset ring-white/30">
            <ChatBubble />
          </span>
          <div className="relative min-w-0">
            <p id="tnb-chat-heading" className="font-display text-sm font-bold leading-tight">
              Ryan from Tap N Bite
            </p>
            <p id="tnb-chat-subheading" className="text-xs leading-tight text-white/80">
              Sales consultant — free demo, no obligation
            </p>
          </div>
          <button
            type="button"
            onClick={resetChat}
            className="relative ml-auto inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            aria-label="Start a new chat"
            title="Start a new chat"
          >
            <Refresh />
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="relative inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            aria-label="Close chat"
          >
            <Close className="h-4 w-4" strokeWidth="2.5" />
          </button>
        </div>

        <div
          ref={logRef}
          className="flex max-h-[min(24rem,60vh)] min-h-[11rem] flex-col gap-3 overflow-y-auto bg-cream px-4 py-4 text-sm"
          role="log"
          aria-live="polite"
          aria-atomic="false"
        >
          {messages.map((msg, i) => (
            <div key={i} className={msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
              <div
                style={{ whiteSpace: 'pre-wrap' }}
                className={
                  msg.role === 'user'
                    ? 'max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-brand-500 to-ember-500 px-3.5 py-2.5 text-white shadow-sm'
                    : 'max-w-[85%] rounded-2xl rounded-bl-md border border-slate-200/80 bg-white px-3.5 py-2.5 text-slate-700 shadow-sm'
                }
              >
                {msg.content}
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-slate-200/80 bg-white px-4 py-3 shadow-sm">
                {[0, 140, 280].map((delay) => (
                  <span
                    key={delay}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-400"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {showSuggestions && (
          <div className="flex flex-wrap gap-2 border-t border-slate-200/70 bg-white px-4 pt-3">
            {SUGGESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => ask(q)}
                className="rounded-full border border-brand-200/80 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        <form
          className="flex items-end gap-2 bg-white px-4 py-3"
          onSubmit={(e) => {
            e.preventDefault();
            ask(draft);
          }}
        >
          <label htmlFor="tnb-chat-input" className="sr-only">
            Your question
          </label>
          <textarea
            id="tnb-chat-input"
            ref={inputRef}
            rows={1}
            maxLength={1500}
            value={draft}
            disabled={busy}
            placeholder="Type your question…"
            onChange={(e) => {
              setDraft(e.target.value);
              autoGrow(e.target);
            }}
            onKeyDown={(e) => {
              // Enter sends; Shift+Enter makes a new line.
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                ask(draft);
              }
            }}
            className="max-h-28 flex-1 resize-none rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-400/30"
          />
          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-ember-500 text-white shadow-sm shadow-brand-500/30 transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            aria-label="Send message"
          >
            <Send />
          </button>
        </form>

        <p className="bg-white px-4 pb-3 text-[11px] leading-snug text-slate-400">
          AI assistant — may be imprecise. Details you share here are sent to our team so they can contact you. Prefer
          to talk now?{' '}
          <a
            href="https://wa.me/919286617017"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-500 underline decoration-slate-300 hover:text-brand-600"
          >
            WhatsApp us
          </a>
          .
        </p>
      </div>

      <button
        type="button"
        ref={toggleRef}
        onClick={() => setOpen((v) => !v)}
        className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-ember-500 text-white shadow-lg shadow-black/25 transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/40"
        aria-expanded={open}
        aria-label="Ask about Tap N Bite"
      >
        <span className="pointer-events-none absolute inset-0 rounded-full bg-brand-500 opacity-50 animate-pulse-ring" />
        {open ? <Close className="relative h-6 w-6" strokeWidth="2.5" /> : <ChatBubble className="relative h-7 w-7" />}
      </button>
    </div>
  );
}
