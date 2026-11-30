# Social copy: The Deprecation Wave

URL: https://www.globalainews.in/article/ai-model-deprecations-december-2026/

## WhatsApp Channel (≤60 words + link)

If something in your stack broke this weekend, this is why. On 30 November Anthropic retired Claude Sonnet 4.5 and OpenAI shut down prompt objects, deprecated Agent Builder and made Evals read-only. On 11 December the whole GPT-5 generation goes, o3 included. Here is the dated calendar to 22 January.

https://www.globalainews.in/article/ai-model-deprecations-december-2026/

## X (≤270 chars)

30 Nov: Claude Sonnet 4.5 retired. OpenAI's Agent Builder deprecated, Evals read-only.

11 Dec: gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3, o3-pro all shut down.

Pinned one of those?

https://www.globalainews.in/article/ai-model-deprecations-december-2026/

## LinkedIn (≤120 words)

Pinning the undated model alias does not protect you.

Anthropic retired Claude Sonnet 4.5 on 30 November, and its documentation is explicit: the retirement "includes claude-sonnet-4-5, the same model's ID without a date". Teams pin the alias precisely to avoid version churn. It does not help — it only hides which version you were on.

Two more things worth knowing:

Anthropic has a lifecycle stage OpenAI doesn't — "Legacy", a model that still works, has no retirement date, and will never improve. That is the label to check before building on something for two years.

And OpenAI exposes a `shutdown_date` field on `GET /v1/models`. A weekly cron turns this entire problem into an afternoon's work.

https://www.globalainews.in/article/ai-model-deprecations-december-2026/

## Telegram

**The deprecation wave: what stopped working on 30 November**

**Gone or changed on 30 Nov 2026:**
• Anthropic retired `claude-sonnet-4-5` (and the dated ID). "Requests to retired models fail." → `claude-sonnet-5-5`
• OpenAI `/v1/prompts` and reusable prompt objects — shut down
• OpenAI Evals dashboard, API and graders — now **read-only**
• OpenAI Agent Builder — deprecated

**Coming:**
• **1 Dec** — `gpt-image-1-mini`, `gpt-image-1.5`, `chatgpt-image-latest`
• **11 Dec** — `gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5-pro`, `o3`, `o3-pro`
• **15 Dec** — no organisation can create new self-serve fine-tuning jobs (moved **forward** from 6 Jan 2027)
• **14 Jan** — GPT-4o, GPT-4o mini, GPT-4.1, GPT-4.1 mini
• **22 Jan** — `claude-opus-4-5`

**Two vocabularies, one lifecycle.** OpenAI ends at "Shutdown", Anthropic at "Retired". Anthropic has a stage OpenAI lacks — "Legacy": still works, no retirement date, will never improve.

**How much warning?** OpenAI publishes minimums: 6 months for GA models, 3 for image and specialised variants, and for `preview` models "as little as 2 weeks" — with its own advice not to put them in business-critical production.

**The fix is a cron job:** `GET /v1/models` exposes an optional `shutdown_date` per model. Flag anything inside 90 days.

https://www.globalainews.in/article/ai-model-deprecations-december-2026/
