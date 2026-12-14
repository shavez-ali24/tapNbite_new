# Local mobile laboratory report · 15 December 2026

Lighthouse 13.8.0, headless Chrome, homepage of a local production-format build served at 127.0.0.1:4174. One final run. Simulated enquiries, no third-party tracking. See .seo/lh.json for the full audit. Results vary by device, load, release configuration and network.

| Metric | Measured |
|---|---|
| Performance | 99 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |
| LCP | 1.7 s |
| FCP | 1.7 s |
| CLS | 0 |
| Total blocking time | 0 ms displayed |
| INP, production TTFB and field experience | Unmeasured |

Review mode and an inherited development noindex header caused earlier local SEO scores of 69. Isolated development headers and retested production and staging directives. Accessibility fixes include an inert closed menu, improved contrast and corrected statistic markup.

The baseline monolithic JS was 413.20 kB with Vite reporting 133.11 kB gzip. The new entry is 353.23 kB with 123.66 kB gzip. Home, shared UI, contact, reveal and router-related code also load as needed. The entry size alone cannot establish total page-load savings. The QR encoder loads only when requested. Fonts are local variable fonts with Latin preload. Screenshots use generated AVIF/WebP variants, image dimensions, original fallbacks and lazy loading where appropriate. Existing GSAP and reduced motion paths remain.

Outstanding Lighthouse diagnostics include unused JavaScript, dependency chains and render-blocking work. Profile animation and CPU on a real low-end phone before changing more timing. After a release use field data at the 75th percentile by device. Lab blocking time cannot stand in for INP. Compare third-party scripts on and off with consent.
