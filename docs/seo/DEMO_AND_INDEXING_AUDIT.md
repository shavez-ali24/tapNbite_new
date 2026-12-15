# Tap N Bite · demo and indexing review, 15 December 2026

## Public snapshot before release

Read-only HTTPS GET checks covered [the sitemap](https://tapnbite.com/sitemap.xml), [robots](https://tapnbite.com/robots.txt), every sitemap entry, the HTML variants below and an invalid path. Both discovery files returned 200. Robots permitted crawling. Only the homepage returned 200 among 38 submitted paths. The other 37 returned the site’s 404 document. The live homepage and /request-demo.html showed the test-only message. The live home and pricing HTML still described the launch offer.

| Canonical | Live | HTML variant live | Local direct and refresh |
|---|---|---|---|
| / | 200 | Home document | 200 |
| /features | 404 | /features.html 200 | 200 |
| /pricing | 404 | /pricing.html 200 | 200 |
| /about | 404 | /about.html 200 | 200 |
| /request-demo | 404 | /request-demo.html 200 | 200 |
| /qr-code-ordering | 404 | Unchecked | 200 |
| /compare/tapnbite-vs-petpooja | 404 | Unchecked | 200 |
| /compare/tapnbite-vs-restroworks | 404 | Unchecked | 200 |

The route files exist for the four checked HTML variants. The server did not resolve their extensionless paths. /features/ and /features/index.html also returned 404. The exact hosting configuration is unknown. The new build retains explicit redirects, rewrites and genuine missing-page responses and adds directory indexes for static hosts. The Node release serves only manifest entries. The sitemap lists working canonical routes in the candidate build. No live sitemap was replaced.

## Demo and commercial terms

The public action opens a draft to +91 92866 17017. A visitor must press Send in WhatsApp. The static package never renders a callback form. The optional Node handler validates input and passes it to the existing server-side Sheet integration. Only a positive delivery acknowledgement returns an accepted response. Both packages default to WhatsApp. Test traffic used dummy inputs, intercepted browser requests and isolated in-memory receivers. No actual messages or Sheet writes occurred.

The approved India software price is ₹9,999 per year or ₹999 per month per restaurant. The previous setup charge belonged to the earlier offer. Current setup inclusion and tax treatment need written confirmation. Consent-gated demo_click and whatsapp_click measure interest. An accepted form emits form_submission_success and generate_lead. Keep only generate_lead as the lead conversion. No live tags were enabled.

## Source and rights review

Checked 15 December 2026. [Petpooja ordering](https://www.petpooja.com/poss/scan-and-order) describes confirmation and kitchen ticket delivery. [Its pricing page](https://www.petpooja.com/poss/pricing) lists QR ordering and kitchen display. Dropped specific plan entitlements and tax claims. [Restroworks product information](https://www.restroworks.com/llm-info/) lists QR ordering, kitchen display and inventory. [Its pricing page](https://www.restroworks.com/pricing/) explains location, module and hardware factors. These are vendor descriptions. No hands-on vendor testing or price advantage is claimed.

Comparison articles contain original text, dated links and independent trademark disclosures. No competitor artwork or customer endorsements are included. Evidence of permission was unavailable for the former customer marquee, team portrait and identifiable account, menu, order, sales and staff records. The candidate excludes those assets and their optimized copies. Originals stay in the workspace. Retained Tap N Bite branding, floor screenshot and inventory preview are treated as first-party repository material. Confirm the rights chain and data clearance before release. Inter and Outfit include SIL Open Font License 1.1 files in their installed packages. Both archives include those notices in font-licenses.txt. This review provides no legal clearance.

## Verification and release gates

- npm run audit:seo passed 20 Node tests, 4 Python tests, 40 rendered routes, 38 canonical sitemap entries and 88 redirects. Checks cover links, assets, metadata, structured data, robots and the verification file.
- npm run test:browser passed nine viewport widths. Priority routes passed direct navigation and refresh at 390 and 1280 pixels. The local sample order reached the example kitchen with table 7. Contact handlers were inspected without launching external communications.
- npm run build:hostinger and npm run test:hostinger passed. Local Apache tested the static archive, legacy redirects, slash handling, forwarded HTTPS, invalid paths and verification token. Node tested all manifest routes and redirects. The two callback test scenarios cover a rejected request followed by accepted retry.
- No publishing or Search Console credentials were used. After approval follow [the release guide](HOSTINGER.md), verify the actual domain and cache behaviour, confirm all sitemap responses and inspect the priority canonicals above. Request indexing and resubmit the sitemap only after live checks pass. A local test cannot establish indexing or enquiries.

## Complete live sitemap sample

| Path | GET |
|---|---|
| / | 200 |
| /features | 404 |
| /pricing | 404 |
| /about | 404 |
| /request-demo | 404 |
| /resources | 404 |
| /tools | 404 |
| /compare | 404 |
| /faq | 404 |
| /help | 404 |
| /help/first-service | 404 |
| /help/menu-changes | 404 |
| /help/ticket-handover | 404 |
| /help/closing-checks | 404 |
| /help/buying-checks | 404 |
| /restaurant-management-software | 404 |
| /qr-code-ordering | 404 |
| /qr-menu | 404 |
| /kitchen-display-system | 404 |
| /table-management | 404 |
| /restaurant-order-management | 404 |
| /restaurant-analytics | 404 |
| /restaurant-staff-management | 404 |
| /takeaway-ordering-system | 404 |
| /cafe-management-software | 404 |
| /tools/restaurant-profit-calculator | 404 |
| /tools/food-cost-calculator | 404 |
| /tools/break-even-calculator | 404 |
| /tools/restaurant-monthly-revenue-calculator | 404 |
| /tools/restaurant-table-turnover-calculator | 404 |
| /tools/restaurant-staff-cost-calculator | 404 |
| /tools/menu-pricing-calculator | 404 |
| /tools/restaurant-roi-calculator | 404 |
| /tools/restaurant-software-cost-calculator | 404 |
| /tools/restaurant-daily-sales-calculator | 404 |
| /tools/qr-code-generator | 404 |
| /compare/tapnbite-vs-petpooja | 404 |
| /compare/tapnbite-vs-restroworks | 404 |

## Changed files

- `.env.example`
- `README.md`
- `SEO_PROGRESS.md`
- `docs/google-sheet-webhook.md`
- `docs/seo/05-COMPETITOR-RESEARCH.md`
- `docs/seo/15-DEPLOYMENT-GUIDE.md`
- `docs/seo/22-SECURITY-REVIEW.md`
- `docs/seo/23-LOCAL-TESTING-GUIDE.md`
- `docs/seo/25-FEATURE-VERIFICATION.csv`
- `docs/seo/AEO_STRATEGY.md`
- `docs/seo/AI_CONTENT_GAP_REPORT.md`
- `docs/seo/DEMO_AND_INDEXING_AUDIT.md`
- `docs/seo/GEO_STRATEGY.md`
- `docs/seo/HOSTINGER.md`
- `scripts/browser.mjs`
- `scripts/build.mjs`
- `scripts/check.mjs`
- `scripts/comparisons.mjs`
- `scripts/demo.test.mjs`
- `scripts/geo-check.mjs`
- `scripts/hostinger-browser.mjs`
- `scripts/hostinger-node.mjs`
- `scripts/hostinger.mjs`
- `scripts/report.mjs`
- `scripts/sheet.test.mjs`
- `server/demo.js`
- `src/components/ChatWidget.jsx`
- `src/components/ContactForm.jsx`
- `src/components/DemoLink.jsx`
- `src/components/Footer.jsx`
- `src/components/GuideActions.jsx`
- `src/components/HelpContent.jsx`
- `src/components/Hero.jsx`
- `src/components/StatsBand.jsx`
- `src/components/TableOrderTrial.jsx`
- `src/components/WorkflowExample.jsx`
- `src/data/catalog.js`
- `src/data/chatKnowledge.js`
- `src/data/knowledge.js`
- `src/data/products.js`
- `src/lib/analytics.js`
- `src/lib/chat.js`
- `src/lib/leads.js`
- `src/lib/sheet.js`
- `src/main.jsx`
- `src/pages/About.jsx`
- `src/pages/Features.jsx`
- `src/pages/Home.jsx`
- `src/pages/Pricing.jsx`
- `src/pages/Resources.jsx`
- `src/pages/ThankYou.jsx`
- `vite.config.js`
