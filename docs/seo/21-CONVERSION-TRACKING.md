# Measurement contract

| Event | Trigger |
|---|---|
| page_view | First known route and subsequent path changes after consent |
| session_engagement, scroll_depth | Ten-second visibility check and 25-point scroll thresholds |
| demo_click, pricing_click, feature_view, article_view | Relevant navigation or page view |
| phone_click, email_click, whatsapp_click, outbound_click, share | Destination class only |
| contact_form_start | First form focus |
| form_submission_failure | Sheet submission lacked a recognised success |
| form_submission_success, request_demo, generate_lead | Confirmed form save |
| chatbot_open, chatbot_lead | Panel opened or server confirmed a saved lead. A confirmed chat lead also emits generate_lead |
| calculator_used, qr_generated | Valid result or generated PNG |
| reseller_enquiry | Reserved for a verified saved partnership enquiry. No active programme |

The lead count excludes the thank-you page, blocked spam, errors and local mock submissions. Confirm real demo bookings in the sales record. A WhatsApp click gives no evidence of a sent enquiry. Never add the same conversion twice.

Only known URL paths are sent. No input values, chat logs, names, emails or phone numbers in event fields. utm_source, utm_medium, utm_campaign, utm_content and utm_term map to campaign fields only if the exact safe label is approved in VITE_CAMPAIGN_LABELS. Use comma-separated identifiers and never identifiers for people. Audit automatic third-party collection and disable tag features that capture queries, DOM fields or full referrers before launch.

For consented AI referral and same-document lead events see [AI visibility reporting](AI_VISIBILITY_REPORT.md). Only generate_lead counts toward the primary conversion total. The preview keeps analytics disabled and allows the browser to handle WhatsApp, phone and email links directly.
