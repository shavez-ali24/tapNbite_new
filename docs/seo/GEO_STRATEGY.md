# Tap N Bite discovery audit

Reviewed 15 December 2026 against the linked provider guidance. Scope is local output. No production crawl, Search Console inspection, firewall check or provider inclusion is implied.

## Access policy

The production robots file permits public paths under the wildcard group and advertises the canonical sitemap. It currently permits training too. Set RESTRICT_TRAINING_BOTS=true at build time to exclude GPTBot and ClaudeBot independently of search. This is a limited preference for those agents. Robots rules cannot secure private files. Keep reports, customer data and credentials out of the hosted directory.

| Product | Search and request behaviour | Decision |
|---|---|---|
| [ChatGPT Search](https://developers.openai.com/api/docs/bots) | OAI-SearchBot supports search. GPTBot is separately controlled. ChatGPT-User handles initiated requests where robots rules may not apply. | Keep retrieval open. Review training separately. |
| [Google AI Overviews and AI Mode](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Googlebot needs accessible, indexable pages eligible for snippets. | Serve the same HTML, canonical and links to everyone. No special AI markup required. |
| [Gemini](https://developers.google.com/crawling/docs/google-extended) | Google-Extended controls specified training and grounding uses. It has no separate HTTP crawler and does not affect Google Search ranking. | Keep the existing default. Assess both effects before changing. |
| [Bing](https://www.bing.com/webmasters/help/help/which-crawlers-does-bing-use-8c184ec0) and [Copilot](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/) | bingbot indexes content. Microsoft separately describes training and grounding preferences. | Keep indexing available. Recheck provider controls before restricting reuse. |
| [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) | PerplexityBot supports search. Perplexity-User can fetch for users outside ordinary crawl rules. | Allow both. |
| [Claude](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) | Claude-SearchBot supports search, Claude-User fetches for users and ClaudeBot supports model development. | Separate training preference above. |
| [Grok](https://docs.x.ai/developers/tools/web-search) | Web search exists. A dedicated search crawler token could not be confirmed from the reviewed documentation. | Retain wildcard access. Check actual responses manually. |

## Published format and verification

The build reads src/data/knowledge.js and src/data/contact.js. Keep the visible product, FAQ and pricing pages aligned with [feature evidence](25-FEATURE-VERIFICATION.csv). Stable identifiers /#org and /#software connect Organization, SoftwareApplication and guides. The approved India software price is ₹9,999 per year or ₹999 per month per restaurant. Setup and tax treatment require written confirmation. Do not infer a zero price, rating or a permanent discount.

Use /product.json for structured facts and /help.xml for guide RSS. /feed.xml contains approved articles only. /llms.txt and /llms-full.txt are optional [experimental indexes](https://llmstxt.org/). Set GENERATE_LLMS=false to omit both. They contain public facts and source links. Provider use is unconfirmed.

Run npm run audit:seo then npm run test:browser. The build checks rules, XML, links, verification token, schema and contact destinations. Local HTTP checks vary eight user agents across six paths and inspect the HTML without client rendering. Staging omits the sitemap directive and uses noindex. User-agent simulation cannot verify crawler identity. After a separately approved release, check actual HTTP status, DNS, redirects, CDN challenges and provider logs. Compare indexed canonicals against the sitemap and review [Bing AI performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) separately from the benchmark.
