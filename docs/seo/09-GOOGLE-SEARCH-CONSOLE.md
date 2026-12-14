# Search Console

After an authorised release, open the URL-prefix property https://tapnbite.com/ under the intended owner. Fetch /google375971aa549f584b.html without a cookie or redirect. The response must be HTTP 200 with exactly the 53 bytes in public. Use HTML file verification and retain the file. DNS verification is a separate option for a domain property. No verification action was performed.

1. Fetch robots.txt, sitemap.xml, /, /features, /pricing, /qr-code-ordering and a deliberately missing URL. Check canonical host, crawlable text, status and directives in the initial response. Test /thank-you exclusion.
2. Once every listed URL is deployed and validated, submit https://tapnbite.com/sitemap.xml in Sitemaps. Check last read and discovered counts. Never submit review builds.
3. Inspect representative URLs, compare user and Google canonical, rendered content and crawl state. Review soft 404, redirect, duplicate and excluded groups. Use live tests only for released URLs. Recheck after fixes.
4. For read-only reporting enable Search Console API, grant property read access to the authorised identity and obtain short-lived OAuth with webmasters.readonly. Set GOOGLE_ACCESS_TOKEN privately and GSC_SITE to the exact verified property. Run npm run report -- weekly. The [Search Analytics query](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) returns top rows. Totals may differ from visible queries.
5. After deployment CHECK_LIVE=true enables reads. CHECK_PUBLISHED_PATHS is a comma-separated list of released paths. INSPECT_PUBLISHED_PATH must be one of those paths and pass the live check. [URL inspection](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect) reads indexed status. No indexing or submission API is called.
