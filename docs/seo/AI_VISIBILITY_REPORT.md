# AI visibility and attribution · 15 December 2026

**Baseline unmeasured.** No paid calls, live answers or analytics data were collected. No visibility, ranking, traffic or sales figures can be inferred from technical tests. The weekly and monthly reports start empty.

## Manual observations

Use Python 3.10+ and Node 22. Run npm run build and npm run test:ai. Copy [AI_MANUAL_TEST.csv](AI_MANUAL_TEST.csv) into .seo/private/ai/ as run.csv. Never write real answers or client identifiers into tracked templates.

- Choose ChatGPT Search, Gemini, Google AI Overviews, Google AI Mode, Microsoft Copilot, Bing, Perplexity, Claude or Grok. Use a fresh conversation per question. Keep language and India context consistent. Skip contexts you cannot reproduce. Record a missing overview, error or refusal in a separate run log. Omit it from answered-query metrics.
- Preserve id, query, language and location. Enter an ISO timestamp with timezone, surface and the displayed model or undisclosed. For search_available and search_used use yes, no or unknown based on visible evidence.
- Use Tap N Bite and exact [vendor names](AI_COMPETITOR_TRACKING.csv) separated by | for visible mentions. List only cited HTTP(S) URLs separated by |. Leave empty if absent. Check citations manually and avoid private URLs. Enter a positive position only for an explicit ordered Tap N Bite recommendation. Never infer position from a mention or source order. Set reviewed to yes after checking.
- Run npm run ai:import -- --file .seo/private/ai/run.csv. Blank timestamps are skipped. Duplicate surface, model, instant and ID combinations are ignored. Retest with a new timestamp. Keep prompt wording stable across periods.

## Optional API sampling

API responses measure developer endpoints. Consumer results and advertising placements are separate. The runner sends only the selected question with India context. No provider credentials belong in Vite, browser code or Git. Recheck current costs, endpoint terms and model search support before obtaining explicit per-run authorization.

| Provider argument | Credential in private process environment | Reference |
|---|---|---|
| openai | OPENAI_API_KEY | [Responses web search](https://developers.openai.com/api/docs/guides/tools-web-search) |
| gemini | GEMINI_API_KEY | [Google Search grounding](https://ai.google.dev/gemini-api/docs/google-search) |
| anthropic | ANTHROPIC_API_KEY | [Claude web search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) |
| perplexity | PERPLEXITY_API_KEY | [Agent API](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview), select auto |
| xai | XAI_API_KEY | [Grok web search](https://docs.x.ai/developers/tools/web-search) |

Command shape is npm run ai:api -- --provider PROVIDER --model MODEL --ids Q001,Q002 --repeat 2. It refuses to connect without the additional --approve-api-cost flag. Only add that flag with explicit approval for the provider, model, query set, repetitions and spend. The 100-request limit is per invocation. Tool charges can vary. No automatic retries or scheduled execution. First check a single authorized answer against the provider UI or response format. Parsers have local fixture coverage only.

API observations retain sent text, answer, timestamp, model and extracted citations privately. Query strings and fragments are removed from saved citation URLs. Search availability indicates a configured tool. Unknown use means no confirmed invocation. Check ambiguous names, redirects, citation mappings and rank manually. To correct a record, put a JSON object under .seo/private/ai/reviews with the same filename as its observations file. Allowed fields are position, mentions, cited_urls and search_used. Keep private files access restricted and remove raw answers after the agreed retention period.

## Reporting

Run npm run ai:weekly and npm run ai:monthly. Open dated Markdown, JSON and per-vendor CSV files under .seo/private/ai/reports. Each covers 7 or 30 UTC dates through today against the preceding equal period. Same-day reruns refresh the report. Segments use channel, surface, model, language, location, prompt type, search availability and observed use. Compare matched prompt IDs and equal repeats before interpreting changes.

- Mention rate counts answers naming the brand divided by answers. Citation rate counts answers citing tapnbite.com or a subdomain divided by answers. Multiple links count once.
- Share of voice divides brand answer mentions by all monitored vendor answer mentions, counting each vendor once per answer. No vendor mentions leaves this undefined. Report sample sizes and keep branded discovery separate.
- Mean position uses explicitly ranked answers only. Review uncited prompts with [the gap register](AI_CONTENT_GAP_REPORT.md). An uncited answer can still mention the product.
- Run npm run report -- weekly or npm run report -- monthly for the separate private traffic dashboard. With consent, enabled analytics and authorized [GA4 reporting](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema), aiTraffic and priorAiTraffic show events and users. GA reporting uses completed dates with a lag. Do not join these windows as identical.

Only known HTTPS referrers from ChatGPT, Gemini, Copilot, Claude, Perplexity and Grok map to ai_referral_SOURCE once per consented document and ai_lead_SOURCE on generate_lead in the same document. With GTM explicitly forward these event names. Keep generate_lead as the single conversion. A contact click is not a sale. Verify delivery in the sales record. Missing referrers, new documents, generic Google, Bing and X traffic stay unattributed. These signals cannot establish causality or distinguish AI Overviews from ordinary Google referrals.
