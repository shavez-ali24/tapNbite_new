# Manual reporting and validation

Run npm run audit:seo to rebuild and run tests, then npm run test:browser and npm run lighthouse. Use npm run report -- daily, weekly or monthly. Each run writes a private local HTML dashboard and JSON under .seo/private. Open the HTML directly from Finder. Local checks and Lighthouse remain available without credentials. Reports contain no simulated visitor or customer results.

Reports compare 1, 7 or 30 complete UTC dates ending three days earlier with the preceding period. Compare property time zones before interpreting differences. Search Console uses up to 1,000 top rows per query and GA uses up to 100 rows. The dashboard shows the first 50 rows per table. These are investigation samples.

| Cadence | Review |
|---|---|
| Daily | Availability and elapsed response time if enabled, local links and sitemap checks, inspection coverage, clicks, impressions, organic users, request and WhatsApp events. Escalate verified broken lead paths immediately. |
| Weekly | Query position changes, pages, impressions ≥100 and CTR below 2%, positions 4–20, lead-user rate and technical checks. Thresholds are editable triage choices. |
| Monthly | Total and organic users, growth, traffic breakdowns, demos booked, qualified leads, paid conversions, spend, verified revenue and installation progress. |

For authenticated reads use 09 and 10. If one API fails the other can still report. Refresh short-lived OAuth outside the app. Report files contain commercially sensitive aggregate data. Keep them out of shared folders and source control.

To add approved sales aggregates create .seo/private/monthly-verified.json, or the corresponding daily or weekly file. Match startDate and endDate exactly to current in the generated period JSON. Include only verified nonnegative numbers for qualifiedLeads, bookedDemos, newPaidCustomers, attributedRevenueINR, acquisitionSpendINR, installationsYearToDate and confirmedWhatsappEnquiries. Omit unknown fields. Do not include contacts or raw CRM records.

The GitHub workflow is manual only. Cron proposals are comments. Never enable scheduled runs, external reports or email without permission. A protected runner would require an approved credential refresh method, delivery audience and retention policy. CI currently stores no external artifacts.
