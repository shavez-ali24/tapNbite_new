# Tap N Bite website

100% React. Vite + React Router + Tailwind, no backend — the site is a static bundle.

- **Leads** (contact form and chatbot) go straight to a Google Apps Script Web App that
  appends to a Sheet. See [docs/google-sheet-webhook.md](docs/google-sheet-webhook.md).
- **Chat assistant** ("Ryan") calls the DeepSeek API from the browser, including the
  `save_lead` tool loop that used to run server-side.

## Run locally

```bash
npm install
cp .env.example .env   # fill in the two keys
npm run dev            # http://localhost:5173
```

## Build

```bash
npm run build   # -> dist/
```

`dist/` is self-contained: SPA, `images/`, `.htaccess` and `_redirects`. Upload it to any
static host (Netlify, Hostinger, S3, GitHub Pages). Nothing needs PHP any more.

- Apache hosts use `dist/.htaccess` — real files served as-is, old `.php`/`.html` URLs
  301'd, everything else routed to `index.html`.
- Netlify uses `dist/_redirects` for the same thing; `netlify.toml` sets the build command.

## ⚠️ Secrets are public in a static build

Anything prefixed `VITE_` is inlined into the JavaScript and readable by anyone who opens
devtools. With no server there is nowhere to hide it. So:

- The **DeepSeek API key** is exposed. Keep it spend-capped, watch usage, and rotate it if
  it gets abused. Someone can use your key for their own chat completions.
- The **Sheet webhook URL** is exposed. Anyone can append rows to the Sheet, so treat the
  `Status` column as a review queue.

If either matters, put a serverless function (Netlify/Vercel/Cloudflare) in front of them
and point [src/lib/chat.js](src/lib/chat.js) and [src/lib/leads.js](src/lib/leads.js) at
that instead — they are the only two files that talk to the outside world.

Also note: leads no longer go out by email (the SMTP/PHPMailer path is gone). The Sheet is
the only record.

## Layout

```
index.html              SPA shell
src/
  App.jsx               routes + scroll/hash handling
  pages/                Home, Features, Pricing, About, ThankYou, NotFound
  components/           Header, Footer, ChatWidget, ContactForm, WhatsAppButton,
                        Seo, ui.jsx (shared bits), icons.jsx
  lib/chat.js           DeepSeek call, save_lead tool loop, validation
  lib/leads.js          Sheet write + per-browser rate cap
  data/chatKnowledge.js Ryan's persona + product facts (the system prompt)
  hooks/                useScrollReveal (IntersectionObserver reveal-on-scroll)
  index.css             Tailwind + the custom CSS the old PHP header inlined
tailwind.config.js      brand/ember/ink palette + animations
public/                 images/, .htaccess, _redirects
```

Editing the chatbot's claims means editing `src/data/chatKnowledge.js` — it may only say
what is written there.
