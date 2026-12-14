# Local review on macOS

Use Node 22.18 or newer and Chrome. npm ci installs the locked dependencies. npm run local uses an isolated Vite review cache on localhost:5175. The normal npm run dev uses localhost:5174 (or the next free port) and prepares responsive images. Use 5175 for this review. Port 5174 was restarted with a refreshed Vite dependency cache. Both development servers passed Chrome checks. The first build may take longer. The development shell is client-rendered. Check static source with npm run build followed by npm run preview at localhost:4173. Stop the relevant server with Control-C before reusing its port.

- Visit /resources, /qr-code-ordering, /compare, /tools and /request-demo. On the home page try the mobile menu, scroll reveals and contact anchor.
- Use synthetic values only. Submit the form normally and then at /request-demo?testFailure=1. Confirm test feedback and the retry message. WhatsApp, phone and email clicks are intercepted. Ask the chat assistant a question and check its local-only response.
- Try /tools/food-cost-calculator with 10, 30, 10 and 100. Expect 30%. Try zero sales. Generate a QR code for https://example.org/menu. Check the download and scan on a separate device if needed.
- In development, filter /locations by Bangalore, search /blog and open /blog/menu-check for the Hindi section. These editorial views are excluded from production. npm run build -- review generates noindex review HTML. npm run build -- staging omits drafts and marks all pages noindex. Rebuild normally afterwards.
- Run npm run test:seo, npm run test:browser and npm run lighthouse. The browser script uses a temporary port 4175. Lighthouse uses 4174 and downloads a compatible audit runtime via npm if uncached.
- Open .seo/private/weekly.html directly. Never serve the report directory. See 19 for regeneration.
