---
title: "Google Doesn't Fail Deprecated Model Calls. It Reroutes Them — Into Breaking Changes"
seoTitle: "Gemini 2.5 Deprecation: Silent Reroutes"
description: "Since 1 December, requests to gemini-2.5-pro are rerouted to a Flash model and billed at its rates. Google lists breaking API changes in the same notice. Nothing errors."
category: "models"
image: "/images/articles/gemini-silent-model-reroutes/hero.jpg"
imageAlt: "Google Doesn't Fail Deprecated Model Calls. It Reroutes Them — Into Breaking Changes"
tags: ["Gemini", "Deprecations", "API", "Pricing"]
date: "2026-12-10T07:30:00Z"
updated: "2027-01-01"
takeaways:
  - "OpenAI and Anthropic fail requests to retired models. Google reroutes them: from 1 December 2026, calls to gemini-2.5-pro \"automatically route to gemini-3.8-flash and be billed at Gemini 3.8 Flash rates\"."
  - "The reroute is not a drop-in. Google's own notice lists breaking changes: function calling and thought_signature validation, thinking_level replacing thinking_budget, and removed sampling parameters and prefilled model turns."
  - "Both reroutes move you down a tier — Pro to Flash, and Flash to Flash-Lite."
  - "Gemini 4 Carbon and Argon introductory pricing ended on 30 November. Input went from $2.00 to $4.00 and output from $10.00 to $20.00 per million tokens. Gemini 3.8 Flash doubled on 1 January 2027."
  - "Access to the 2.5 models is now restricted to \"users who have actively used them in the past\"."
---
## The bottom line

We recently mapped [the deprecation wave at OpenAI and Anthropic](/article/ai-model-deprecations-december-2026/), where the rule is simple: on the shutdown date, requests fail. Anthropic's wording is "Requests to retired models fail." OpenAI's is "no longer accepts requests through the standard API." [4][5]

**Google does something else entirely.** From **1 December 2026**, "all API requests to `gemini-2.5-pro` will automatically route to `gemini-3.8-flash` and be billed at Gemini 3.8 Flash rates". [1][2] Nothing errors. Your code keeps running. You are now on a different model, in a lower tier, at a different price.

If that sounds gentler, read the next sentence of Google's own notice. It lists the "Breaking API changes" that come with the destination model: "function calling and thought_signature validation, thinking_level replacing thinking_budget, and removed sampling parameters and prefilled model turns". [2]

So a team that did nothing is not safely coasting on a substitute. It has been moved onto a model whose API contract differs, without an error to tell it so.

## What changed on 1 December 2026

| Deprecated | Requests now go to | Billed at | Effective |
|---|---|---|---|
| `gemini-2.5-pro` | `gemini-3.8-flash` | Gemini 3.8 Flash rates | 1 Dec 2026 [1][2] |
| `gemini-2.5-flash` | `gemini-3.5-flash-lite` | Gemini 3.5 Flash-Lite rates | 1 Dec 2026 [1][2] |
| `gemini-omni-1.1-flash` | `gemini-omni-1.2-flash` | Gemini Omni 1.2 Flash rates | 3 Dec 2026 [1][2] |
| `gemini-2.5-flash-image` | — shuts down, not rerouted | — | 15 Mar 2027 [1] |

Note the direction of the first two. **Pro becomes Flash. Flash becomes Flash-Lite.** Google is not routing you to the next version of what you had; it is routing you to a cheaper class of model.

This is also not a one-off. The changelog shows reroutes as routine practice: `gemini-3.7-flash` requests "are automatically routed to `gemini-3.8-flash`", and `gemini-3.5-flash` to `gemini-3.6-flash`. [2]

## Three vendors, three things that happen on the date

This is the comparison worth keeping.

| | What happens when the date arrives |
|---|---|
| **Anthropic** | "Requests to retired models fail." [5] |
| **OpenAI** | The model "no longer accepts requests through the standard API". [4] |
| **Google** | Requests "automatically route to" another model "and be billed at [its] rates". [1][2] |

A hard failure is loud, immediate and unambiguous. You find it in staging, or in the first minute of production, and you know exactly what broke.

A silent reroute is the opposite. Latency shifts, output quality shifts, the bill shifts, and your monitoring sees HTTP 200 throughout. The failure mode is not an outage — it is a slow drift in the quality of whatever your product does, with no event to anchor an investigation to.

Our [model retirement tracker](/trackers/model-retirements/) lists the dated OpenAI and Anthropic shutdowns.

## Except when a reroute really is safe — and Google says which

It would be unfair to present every Google reroute as a trap, because the documentation distinguishes them, and the distinction is the useful part.

For the embedding model, Google is explicit that nothing else needs to change: `gemini-embedding-2-preview` requests route to `gemini-embedding-2`, and "`gemini-embedding-2` uses the same API schema, pricing, and embedding space, so no other code changes or vector re-indexing are needed". [2]

That is a genuinely drop-in reroute, and naming the three things that match — schema, pricing, and embedding space — is exactly the disclosure a developer needs. Re-indexing a vector store because an embedding space moved underneath you is a weekend; being told it has not is valuable.

Compare that with the 2.5 notices, which instead carry a list of breaking changes. Same mechanism, opposite consequence. **The mechanism tells you nothing; only the notice does.** So read the notice for the specific model, every time, rather than assuming either way.

## What it costs

Two separate price events. The change itself is recorded in Google's API changelog; the current rates are on the pricing page. Both were re-read on 10 December 2026, and the pricing page again on 1 January 2027.

**Gemini 4 Carbon and Gemini 4 Argon introductory pricing has ended.** Google's changelog states that the introductory period "ended on November 30, 2026" and that "Standard paid-tier rates are now $4.00 per 1M input tokens, $20.00 per 1M output tokens (including thinking tokens), and $0.20 per 1M cached input tokens". Per million tokens: [1][2]

| | Through 30 Nov 2026 | From 1 Dec 2026 |
|---|---|---|
| Input | $2.00 | **$4.00** |
| Output (including thinking tokens) | $10.00 | **$20.00** |
| Context caching (cached input) | not published | **$0.20** |

Argon itself is now gone as a separate model. Since 15 December, requests to `gemini-4-argon` from existing projects go to `gemini-4-carbon` at the same rates, and new projects cannot call it. Google warns that Carbon “can spend more thinking tokens on complex tasks”, which can raise both cost and waiting time. [2]

A doubling, on both models, on the same day. And on Carbon the billing base is wide: "Every token the model processes is counted and billed, including thinking tokens and internal tool system instructions and function declarations when using grounding." [1] Neither model is on the free tier.

**Gemini 3.8 Flash — the destination of the 2.5 Pro reroute — doubled on 1 January 2027**, from $0.75 to $1.50 input and $3.75 to $7.50 output. [1] So traffic rerouted in December had one month at the introductory price.

On the reroutes themselves, the effect in December was cheaper rather than dearer. Gemini 2.5 Pro was $1.25 input and $10.00 output for prompts up to 200k tokens; 3.8 Flash was $0.75 and $3.75 until 31 December. Since 1 January it is $1.50 and $7.50, so input now costs more than it did on 2.5 Pro and output still costs less. [1] For the 2.5 Flash reroute, text input and output are unchanged at $0.30 and $2.50, and audio input actually falls from $1.00 to $0.30. [1]

**Do not read "cheaper" as "fine".** You did not choose a cheaper model; you were moved to one, and a lower tier at a lower price is the expected shape of a quality reduction. Check your own evaluations before you accept the saving. You can work the numbers for your own volumes with our [token cost calculator](/tools/token-cost-calculator/).

## The grounding allowance moved too

Easy to miss, and it matters for anything that searches.

Gemini 2.5 Pro's grounding allowance was "1,500 RPD (free), then $35 / 1,000 grounded prompts". On Gemini 3 and newer it is "5,000 free search requests per month (shared across all Gemini 3 and newer models), then $14 per 1,000 requests (subject to a daily cap of 1,500 requests per day)". [1]

The per-unit price falls sharply. The free allowance, though, moves from a daily figure to a monthly one that is shared across models — and the units are not the same, since one counts grounded prompts and the other counts individual search queries. Google spells out why that distinction bites: "A customer-submitted request to Gemini may result in one or more queries to Google Search. You will be charged for each individual search query performed." [1]

So one user request is not necessarily one billable search. We are not going to convert these into a single comparable figure, because the published units genuinely differ; the point is to check your grounded volume against a monthly shared cap rather than the daily one you may have planned around.

## You may not be able to go back

A detail with real operational weight: access to the 2.5 family is now gated. Google says it is "limiting access to the 2.5 models to users who have actively used them in the past", explaining that "This helps us maintain sufficient capacity for both ongoing legacy workflows and new applications". [3]

`gemini-2.5-flash-lite` is the exception — "not deprecated and will continue to be served until further notice". [3]

So if you are on 2.5 and have not migrated, you cannot assume a new project can pin the same model while you take your time. For new work Google points to Gemini 4 Hydrogen or 3.5 Flash-Lite. [3]

## What this means for teams in India

**The silent reroute is worse for small teams, not better.** A team with a platform engineer and per-model dashboards notices a latency and cost step-change on the day it lands. A three-person team sees nothing: no error, no alert, a slightly different bill at the end of the month. The cost-sensitivity that makes Indian startups careful about model choice is exactly what a reroute bypasses, because it happens without a decision.

**The practical step is cheap.** Pin a dated model string, log which model ID actually served each response, and alert on it changing. That turns a silent substitution into an event you can see. For how token accounting drives these bills in the first place, see [why Indian languages cost more per token](/article/what-is-a-token-indian-languages-cost-more/).

**And check `thinking_budget` today.** If your code sets it, the 2.5 notices say it has been replaced by `thinking_level` in the destination models. [2] That is the single most likely line to break quietly.

## What we don't know yet

- **Whether a rerouted response identifies the model that served it.** Google's notices do not say what the response reports, and we did not test against a live key. If it still echoes the requested ID, detection is harder than the fix.
- **Google's notice policy.** OpenAI publishes minimum notice periods and Anthropic publishes a per-model floor. We found no equivalent class-wide commitment for Gemini — only per-model notices.
- **How the breaking changes behave through a reroute.** Google lists them for a direct migration. Whether a request in the old shape is rejected, silently adjusted, or served differently is not stated. [2]
- **Whether more 2.5-era reroutes follow.** `gemini-2.5-flash-lite` is explicitly not deprecated "until further notice", which is not a commitment. [3]

## FAQ

### Will my gemini-2.5-pro calls start failing?

No — and that is the problem. From 1 December 2026 they are "automatically route[d]" to `gemini-3.8-flash` and billed at that model's rates. You get a response, not an error. [1][2]

### Is the replacement model a drop-in?

Not for the 2.5 models. Google's notices list breaking changes: function calling and `thought_signature` validation, `thinking_level` replacing `thinking_budget`, and removed sampling parameters and prefilled model turns. [2] For the embedding reroute it is drop-in, and Google says so explicitly — same schema, pricing and embedding space. [2]

### Did Gemini prices go up on 1 December?

For Gemini 4 Carbon and Argon, yes: introductory pricing ended, taking input from $2.00 to $4.00 and output from $10.00 to $20.00 per million tokens. Gemini 3.8 Flash followed on 1 January 2027, from $0.75 to $1.50 input and $3.75 to $7.50 output. [1]

### Will the reroute make my bill bigger or smaller?

It was smaller for both reroutes in December, on the published rates. Since 1 January 2027, the 2.5 Pro reroute costs more for input ($1.50 against $1.25 per million tokens) and less for output ($7.50 against $10.00), for prompts up to 200k tokens, so the answer depends on your mix. [1] Either way, you are on a lower model tier than you chose.

### Can I keep using Gemini 2.5?

Access is now limited to "users who have actively used them in the past", so a new project generally cannot pin them. `gemini-2.5-flash-lite` is not deprecated and continues "until further notice". [3]

### How do I tell whether I have been rerouted?

Log the model ID from each response and alert when it changes, rather than relying on the ID you sent. We could not confirm what a rerouted response reports, so treat your own logging as the source of truth.

## Sources

**Primary**

1. Google, *Gemini API pricing* — the current Gemini 4 Carbon and Argon rates, the Gemini 3.8 Flash tiers dated "through December 31, 2026" and "starting January 1, 2027", Gemini 3.5 Flash-Lite, Gemini 2.5 Pro and Flash rates, grounding allowances and the per-search-query billing note. This page shows rates in force, not the change itself. Accessed 1 December 2026; re-read 10 December 2026. https://aistudio.google.com/docs/pricing
2. Google, *Gemini API changelog* — the deprecation and automatic-routing notices for `gemini-2.5-pro`, `gemini-2.5-flash`, `gemini-omni-1.1-flash`, `gemini-3.7-flash`, `gemini-3.5-flash` and `gemini-embedding-2-preview`, including the listed breaking API changes. The Argon routing notice of 15 December was read on 23 December 2026. Accessed 1 December 2026; re-read 10 December 2026. https://aistudio.google.com/docs/changelog
3. Google, *Gemini API models* — the restriction of 2.5 access to prior users, the capacity rationale, and the status of `gemini-2.5-flash-lite`. Accessed 1 December 2026; re-read 10 December 2026. https://aistudio.google.com/docs/models
4. OpenAI, *Deprecations* — the "Shutdown" lifecycle state. Re-read 10 December 2026. https://developers.openai.com/api/docs/deprecations
5. Anthropic, *Model deprecations* — the "Retired" lifecycle state. Re-read 10 December 2026. https://platform.claude.com/docs/en/about-claude/model-deprecations

## Methodology note

Research and drafting for this article were AI-assisted, and every price, date, model ID and quoted phrase was read on 1 December 2026 from Google's own pricing, changelog and models pages, plus the OpenAI and Anthropic deprecation pages for the comparison. Those Google pages are rendered with JavaScript and return almost no text to a plain HTTP request, so they were loaded in a headless browser to read the published tables; the figures are Google's, transcribed, not computed by us, except where we say we are comparing two of its published rates. We have not tested a rerouted request against a live API key, so everything here describes what the documentation states rather than observed behaviour, and we say explicitly where that leaves a gap — notably whether a rerouted response identifies the model that served it. The grounding allowances are quoted in Google's own units, which differ between the old and new tiers, and we decline to reduce them to a single ratio for that reason. See our [editorial policy](/editorial-policy/).
