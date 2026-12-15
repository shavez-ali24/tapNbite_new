# Restaurant answers

The [owner question bank](AI_OWNER_QUESTIONS.csv) holds 200 original questions across 20 buying and operating intents. Each row records a topic reference, review date, language and nearest relevant page. The questions are research hypotheses drawn from operating workflows, software selection, [menu pricing](https://www.venditas.in/guides/how-to-price-a-menu) and [Hindi menu planning](https://fandbos.com/hi/restaurant-menu-card-kaise-banaye). A topic source supplies context only. No observed query volume or user testimony is claimed.

## How to answer

1. Start with the owner's immediate decision. State what works, the condition and one test they can run. For example, scan a table code with a guest phone and check whether the kitchen receives the correct table number.
2. Keep a short answer in /faq. Use /help for tasks that need steps, failure checks or an example. Link to the relevant feature and a next step. Keep schema consistent with visible answers.
3. Route service setup to /help/first-service, sold-out edits to /help/menu-changes, kitchen checks to /help/ticket-handover, reports to /help/closing-checks and quotes to /help/buying-checks. Use /tools for calculations with explicit assumptions.
4. For buying questions, disclose ₹9,999 per year or ₹999 per month per restaurant in India and ask for written confirmation of setup and taxes. Let the owner choose a demo, pricing, WhatsApp or resources. Count contact clicks separately from a submitted lead.
5. For comparisons, use scripts/comparisons.mjs and [review evidence](05-COMPETITOR-RESEARCH.md). Require an official feature source, pricing source, dated review, comparable test and independent trademark notice. Hold stale, unsupported or ambiguous pages. Review nominative brand use, changed names, territorial pricing and any requested media rights before publication. Use original copy only.
6. Collect [case evidence](AI_CASE_STUDY_TEMPLATE.md) before publishing outcomes. Require editorial and customer sign-off.

The [benchmark](AI_PROMPT_BENCHMARK.csv) selects five questions per intent. Keep the 50 Hindi and 50 English results separate. Check Hindi terminology with operators before expanding the site. Prefer one useful page answering a question cluster over a page per wording. Revisit the target mapping when real enquiries identify a missing step.
