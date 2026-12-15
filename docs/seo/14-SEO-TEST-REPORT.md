# Validation record · 15 December 2026

| Check | Observed |
|---|---|
| npm ci, build, generate:sitemap, integrated audit | Passed |
| npm audit and production subset | Zero findings in both |
| node:test | 16 passed. Comparison eligibility, Ten formula cases, invalid input domains, two editorial/location checks, mocked Sheets and server chat |
| Production format | 34 HTML documents, 32 sitemap URLs, 44 redirect entries after retiring two alternative aliases |
| Review format | 40 HTML documents including editorial and location drafts. All noindex |
| Staging | 34 HTML documents. All noindex |
| Metadata, XML, graph syntax, fragments, static assets and reachable sitemap URLs | Passed local checks |
| HTML verification | 53 bytes exact in public, dist and local HTTP responses |
| Browser | Review and production-format checks passed on local Chrome |
| Negative paths | Unknown, login, dashboard and draft city returned 404 in preview. Private weekly report returned 403 on development and 404 on preview |
| Git | SEO at 53f4943. No changes staged, committed, pushed or deployed |

Widths were 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels at 840 high. Checked heading visibility, horizontal overflow, canonical and footer contact link on home, features, about, pricing, request demo, representative product, comparison and tool pages. Review tests also covered the blog, articles and location explorer. Mobile path tested menu, refresh, mock chat, WhatsApp, email and phone default navigation with cancellation in the test harness, failed and successful test forms, QR download availability, calculator result, blog pagination, Hindi section and city alias. Browser automation monitored errors and restricted traffic to the local origin. HTTP checks covered every manifest route and alias. The final production preview returned index,follow for public pages and noindex for unknown pages.

The original development process at port 5174 had a stale React refresh runtime. The new isolated npm run local command on port 5175 rendered successfully. The preview command was tested on port 4173. Restarted the stale process on 5174 with forced dependency optimisation. Chrome then loaded the homepage, navigated to Resources, updated its title and reloaded without browser errors on both 5174 and 5175.

These tests do not establish live hosting behaviour, field performance, device-camera QR scanning, pixel-perfect animation timing, external link uptime, structured data eligibility, current service availability, production lead delivery or authenticated Google reports. No real lead, API model request, analytics event, external listing or sitemap submission was sent.

A separate Chrome smoke test confirmed headline and first scroll reveal visibility with both reduced motion and normal motion, plus footer navigation. A follow-up wait for the route effect verified the Resources title and canonical under reduced motion.
