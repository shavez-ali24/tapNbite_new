# Tap N Bite

React, Vite and Tailwind. Use Node 22.18 or newer and npm ci. Run npm run local for a localhost editorial preview with WhatsApp demo links and offline chat, or npm run test:seo for a checked production-format build. Read [the progress checklist](SEO_PROGRESS.md) and [the release guide](docs/seo/15-DEPLOYMENT-GUIDE.md).

Only dist is public. The optional same-origin chat function needs a separate server runtime. The optional Node callback handler uses [the Sheets protocol](docs/google-sheet-webhook.md). See [Hostinger packaging](docs/seo/HOSTINGER.md). Never put a model key, reporting token or private key in VITE variables. Do not upload the old archive.
