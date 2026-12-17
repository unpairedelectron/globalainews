---
title: "Your Model's Recommended Replacement Is Not a Drop-In: What Actually Breaks"
seoTitle: "Migrating Off a Deprecated AI Model"
description: "Both OpenAI and Anthropic now reject the sampling parameters you have been sending, and both changed how instructions and tokens are handled. Swapping the model ID is the easy part."
category: "models"
image: "/images/articles/model-migration-not-a-drop-in/hero.jpg"
imageAlt: "Your Model's Recommended Replacement Is Not a Drop-In: What Actually Breaks"
tags: ["Deprecations", "OpenAI", "Anthropic", "API", "Migration"]
date: "2026-12-17T07:30:00Z"
takeaways:
  - "Both vendors now reject parameters that used to be routine. Anthropic removed `temperature`, `top_p` and `top_k` in API version `2026-10-21`, where they return a 400; OpenAI tells you to omit `temperature`, `top_p`, `logprobs` and `top_logprobs` when moving to GPT-6.2."
  - "Anthropic rejects `thinking: {\"type\": \"disabled\"}` and manual thinking budgets outright on `claude-opus-5-5`. Adaptive thinking is always on, and `effort` is the only parameter that controls depth."
  - "A model change can itself degrade quality. OpenAI documents that changing models drops reasoning items, after which \"answer quality can decline and the model may use more tokens to repeat earlier work\"."
  - "A swap can silently break prompt caching. From GPT-6.2 the top-level `instructions` field is appended after `input`, so reusable instructions have to move into a `developer` message to stay cacheable."
  - "Anthropic tells you to re-benchmark cost and latency \"under the updated tokenization\", re-tune `max_tokens`, and re-test client-side token counting. Token maths does not carry over."
---
## The bottom line

When a model is deprecated, the vendor gives you a named successor. That name is the smallest part of the job.

Both OpenAI and Anthropic have, in their current migration documentation, a list of request parameters that are no longer merely discouraged but **rejected**. Both have changed something about how text is counted or how instructions are positioned, in ways that alter cost and cached-prefix behaviour without producing an error. And both tell you, in their own words, to re-run your own tests rather than trust the mapping.

OpenAI's own migration guidance says to measure before you switch: "Before switching production traffic, use the same tasks to compare quality, latency, and cost per successful task, including usage from retries and corrections." It adds the case that applies once a deadline has passed: "If the old model has shut down, use saved outputs, timings, and usage as your baseline." [4]

If you are looking at a shutdown date — and `gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5-pro`, `o3` and `o3-pro` stopped accepting requests on 11 December 2026, and now sit in OpenAI's past-deprecations table [4] — the useful question is not "what do I rename it to". It is "what in my request body is now invalid, and what will change silently".

Here is what each vendor documents.

## What is now rejected outright

This is the category that fails loudly, which makes it the easy one.

**Anthropic.** Its migration guide states that "a request to `claude-opus-5-5` must meet the following. Where an item says a setting is rejected, the API returns a 400 error." [2] Coming from Claude Opus 4.6 or earlier, you must "Remove `temperature`, `top_p`, and `top_k` from request payloads". [2]

The deprecations page records the same change at the API-version level, and its qualifier matters: `temperature`, `top_p` and `top_k` are "Removed in API version `2026-10-21`", where the behaviour is "Returns a 400 error" — while "[e]arlier API versions return it when set to a non-default value on Claude 4.7 and later models and Claude Mythos Preview." [3] So whether you get an error depends on your pinned API version as well as your model, and the recommended replacement is to "Omit and use prompting to guide model behavior". [3]

Thinking controls are stricter still. On `claude-opus-5-5` you send either no `thinking` field or `thinking: {"type": "adaptive"}`, which Anthropic says is equivalent because "adaptive thinking is always on". Both `thinking: {"type": "disabled"}` and manual budgets of the form `thinking: {"type": "enabled", "budget_tokens": N}` are **rejected**. [2] Depth is controlled only by the `effort` parameter, which has five levels and defaults to `medium`. [2]

So if your code disables thinking to keep latency down, there is no equivalent setting on the new model. You change strategy, not a value.

**OpenAI.** Migrating to GPT-6.2, you are told to omit `temperature`, `top_p`, `logprobs` and `top_logprobs` from Chat Completions requests; for Responses requests, to omit `temperature`, `top_p` and `top_logprobs`, and to remove `message.output_text.logprobs` from `include`. [1]

There is also an architectural condition that catches agent code: GPT-6.2 Astra and GPT-6.2 Sol "support Chat Completions, but tool calling requires Responses". [1] If you call tools through Chat Completions today, the migration is an API change, not a model change.

And reasoning effort does not map one-to-one. OpenAI's guidance is to start at `medium`, and specifically that if you currently use `none` or `minimal`, you should use `low`. [1] There is no `none`.

## What changes silently

This is the category that costs money and quality without raising an error, and it is the reason the vendors tell you to re-benchmark.

**A model change drops reasoning items.** OpenAI documents that from GPT-6.2 the Responses API drops reasoning items after mid-conversation edits to the history, "certain model changes (including downgrades), or changes to the end user or organization". The consequence is stated plainly: "When the model loses access to reasoning items, answer quality can decline and the model may use more tokens to repeat earlier work." [1]

Read that again in the context of a migration. The act of changing models mid-conversation is itself one of the triggers. A phased rollout that moves traffic between old and new models inside live sessions can degrade both quality and token spend, and nothing in the response tells you so.

**Instructions moved, so prompt caching breaks.** From GPT-6.2 the API "append[s] top-level `instructions` after `input`". [1] Because caching matches on a stable prefix, a long reusable system instruction in that field is no longer at the front of the request. OpenAI's fix is explicit: "To make reusable instructions eligible for prompt caching, put them in a `developer` message as the first item in `input`." [1] Leave it alone and the request still works — you simply stop getting cache hits, and the bill goes up.

**Tokenisation changed, so your token maths is stale.** Anthropic's migration list for anyone coming from Opus 4.6 or earlier includes three separate re-tests: "Re-benchmark end-to-end cost and latency under the updated tokenization", "Re-tune `max_tokens` to account for the updated tokenization, including compaction triggers", and "Re-test any client-side token-count estimations". [2]

If you estimate tokens client-side to enforce budgets or to decide when to summarise, those estimates are now wrong by an unknown margin. Images are worse: Anthropic tells applications sending images to re-budget for high-resolution support at "up to approximately 3x more image tokens". [2]

**Behaviour changes even when the interface does not.** OpenAI notes GPT-6.2 is "more concise and direct by default than earlier models", and suggests revisiting instructions like "be concise" that you may have added to compensate for an older model. [1] Anthropic says the same in reverse — "Instructions tuned for Claude Opus 5's behavior might no longer be needed". [2] Prompts are tuned against a model; replace the model and the tuning is untested.

## A migration test plan that matches what the vendors ask for

Neither vendor publishes a checklist, but both describe the same shape of work. Assembled from what they do say:

1. **Diff your request body against the rejected list** for your specific source and target model. This is the only step that fails loudly, so do it first and in code, not by reading.
2. **Run the same tasks against both models and compare quality, latency and cost per successful task** — OpenAI's own instruction, "including usage from retries and corrections". [4] Keep the set small enough to inspect by hand the first time.
3. **Re-measure tokens rather than assuming.** Re-run cost and latency benchmarks, re-tune `max_tokens`, and re-test any client-side counting. [2]
4. **Check cached-prefix behaviour explicitly.** Confirm you are still getting cache hits after the move, because nothing will tell you if you are not. [1]
5. **Re-read your own prompt for compensations** that targeted the old model, and remove them before deciding the new model is worse. [1][2]
6. **Avoid switching models inside live conversations** during rollout, given the documented loss of reasoning items on model change. [1]
7. **Re-check the date on your target**, because successors get deprecated too. Our [model retirement tracker](/trackers/model-retirements/) carries the current dates for both vendors.

## What this means for teams in India

Two things make this sharper here than in the vendors' framing.

Cost first. Several of these changes move spend without changing a line of visible behaviour — a lost cache prefix, a re-tokenised prompt, reasoning items regenerated after a model switch. For a team buying inference in dollars and billing in rupees, a 20% silent increase in tokens per request is a margin problem discovered at the end of the month. The re-benchmarking step is not optional diligence; it is the step that protects the unit economics.

Second, the Chat Completions detail deserves attention. A lot of Indian product code, and most tutorial-derived code, calls Chat Completions. If that code calls tools, the GPT-6.2 move requires the Responses API [1] — a larger change than any team planning a one-line model swap has scheduled. Finding that out two days before a shutdown is the avoidable failure.

If you are deciding whether to move at all, the dated calendar of what stops working is in [the deprecation wave](/article/ai-model-deprecations-december-2026/), and the question of whether to fine-tune or retrieve instead is in [fine-tuning versus RAG versus prompting](/article/fine-tuning-vs-rag-vs-prompting/).

## What we don't know yet

- **How large the tokenisation change actually is.** Anthropic says to re-benchmark under "the updated tokenization" but does not publish a ratio, so we cannot tell you whether to expect 5% or 30%. [2]
- **Whether reasoning items are dropped on every model change or only some.** The documentation says "certain model changes (including downgrades)", without enumerating which. [1]
- **What the practical quality delta is.** Both vendors describe behavioural differences and point to their own prompting guides; neither publishes a before-and-after benchmark for a migrating application, and we have not run one.
- **Whether platform-hosted copies behave identically.** Anthropic's requirements name per-platform model IDs on Bedrock, AWS, Google Cloud and Microsoft Foundry [2], but we have not tested whether the rejected-parameter behaviour is identical on each.

## FAQ

### Can I just change the model string and deploy?

Only if your request body sends none of the rejected parameters and you use no prompt caching, no client-side token counting and no tools through Chat Completions. For most production code at least one of those applies.

### What breaks loudly, and what breaks quietly?

Loudly: `temperature`, `top_p`, `top_k`, `logprobs`, `top_logprobs`, disabled thinking and manual thinking budgets — these return errors. [1][2] Quietly: prompt-cache misses after the `instructions` change, stale token estimates after re-tokenisation, and regenerated reasoning after a mid-conversation model change. [1][2]

### Is there a replacement for disabling thinking on Claude?

No. Adaptive thinking is always on for `claude-opus-5-5`, and `thinking: {"type": "disabled"}` is rejected. The nearest control is a lower `effort` level, of which there are five, defaulting to `medium`. [2]

### Why would my costs go up after moving to a cheaper model?

Three documented reasons: you may have lost a cached prefix because top-level `instructions` is now appended after `input`; your prompt may tokenise differently; and if you switch models mid-conversation the model may "use more tokens to repeat earlier work" after reasoning items are dropped. [1]

### How much notice do I get before this happens again?

OpenAI publishes at least 6 months for generally available models, 3 for specialised and image variants, and as little as 2 weeks for `preview` models. [1] Anthropic gives "at least 60 days' notice before retirement" for publicly released models, plus a per-model "not sooner than" date. [3]

## Sources

**Primary**

1. OpenAI, *Using GPT-6.2* (the versioned page; `/guides/latest-model` is a rolling URL that has since moved on to GPT-6.3 Astra) — the migration quickstart, the unsupported-parameter list, the Responses-API requirement for tool calling, reasoning-effort mapping, the prefix-edit and reasoning-item behaviour, and the `instructions` and prompt-caching change. Read 9 December 2026; re-read 17 December 2026. https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra
2. Anthropic, *Claude Opus 5.5 migration guide* — the requirements every request must satisfy, the rejected `thinking` settings, the `effort` parameter, and the Opus 4.6-or-earlier list including parameter removal, re-benchmarking under the updated tokenization, `max_tokens` re-tuning and client-side token-count re-testing. Read 9 December 2026; re-read 17 December 2026. https://platform.claude.com/docs/en/models/opus-5-5/migration-guide
3. Anthropic, *Model deprecations* — the API-version removal of `temperature`, `top_p` and `top_k` with its 400 behaviour and recommended replacement, and the 60-day notice commitment. Read 9 December 2026; re-read 17 December 2026. https://platform.claude.com/docs/en/about-claude/model-deprecations
4. OpenAI, *Deprecations* — the 11 December 2026 shutdown date for the GPT-5 generation, the per-model recommended replacements, the notice periods, and the migration guidance quoted above. Read 9 December 2026; re-read 17 December 2026. https://developers.openai.com/api/docs/deprecations

## Methodology note

Research and drafting for this article were AI-assisted and checked against the cited sources. Every quoted requirement was read on 9 December 2026 from the vendors' own migration and deprecation documentation and confirmed by searching the fetched page text, not from secondary coverage or from memory of earlier versions of these pages. Every source was re-fetched and every quotation re-checked on 17 December 2026 before publication.

That re-check changed two things, and the reason is worth passing on. OpenAI's `/api/docs/guides/latest-model` is a **rolling URL**: on 9 December it served "Using GPT-6.2", and after GPT-6.3 Astra shipped on 11 December the same address serves "Using GPT-6.3". Source 1 therefore now points at the versioned page for GPT-6.2, which still holds the quoted text. One sentence previously attributed to that page could not be found on either version on 17 December, so it was removed and replaced with the migration guidance OpenAI's deprecations page carries today, which is fuller. If you cite vendor documentation in your own runbooks, prefer the versioned URL over the "latest" one for exactly this reason.

Anthropic's developer documentation now lives on `platform.claude.com`; requests to the former `docs.anthropic.com` paths return a 301 redirect to it, which we verified on 7 and 9 December 2026. We cite the current host.

We have not run a migration ourselves, so nothing here is a measured quality or cost delta — where we say a change can increase token use or degrade answers, that is the vendor's own description, quoted. The test plan is assembled from the steps the two vendors tell you to perform; it is not a vendor-published checklist, and we say so above. Nothing here is legal or procurement advice. See our [editorial policy](/editorial-policy/).
