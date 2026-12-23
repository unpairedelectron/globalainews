---
title: "The Deprecation Wave: What Stopped Working on 30 November, and the Six Weeks After"
seoTitle: "AI Model Deprecations: Dec 2026 Calendar"
description: "Claude Sonnet 4.5 retired on 30 November, with OpenAI's Agent Builder and Evals. The calendar runs to 22 January, with each vendor's lifecycle words."
category: "models"
image: "/images/articles/ai-model-deprecations-december-2026/hero.jpg"
imageAlt: "The Deprecation Wave: What Stopped Working on 30 November, and the Six Weeks After"
tags: ["Deprecations", "OpenAI", "Anthropic", "API"]
date: "2026-12-09T07:30:00Z"
updated: "2026-12-22"
takeaways:
  - "Three OpenAI features reached their shutdown date on 30 November 2026: reusable prompt objects, Agent Builder, and the Evals API and dashboard. OpenAI's own migration guides say each \"shut down on November 30, 2026\"."
  - "Anthropic retired claude-sonnet-4-5 the same day. Its documentation is blunt about what that means: \"Requests to retired models fail.\""
  - "The undated alias dies with the dated one. Anthropic states the retirement \"includes claude-sonnet-4-5, the same model's ID without a date\"."
  - "Both vendors publish minimum notice. OpenAI: at least 6 months for generally available models, 3 for image and specialised variants, as little as 2 weeks for preview models. Anthropic: \"at least 60 days’ notice\", plus a per-model \"not sooner than\" floor."
  - "OpenAI moved its self-serve fine-tuning cutoff forward, from 6 January 2027 to 15 December 2026."
---
## The bottom line

If something in your stack stopped working in the last week or two, this is probably why. **Monday 30 November 2026 was a shutdown date at both OpenAI and Anthropic**, and it was not a small one.

Anthropic retired Claude Sonnet 4.5. OpenAI shut down reusable prompt objects, Agent Builder, and the Evals API and dashboard along with Datasets, the prompt optimizer and graders. [1][3][5][6]

None of this was a surprise — every item had been on a published page for months, with notice dates in June and September. That is the point worth taking away. These calendars are public, machine-readable in OpenAI's case, and almost nobody reads them until something fails.

Here is the dated list, and the part that is more useful than any single date: how the two vendors describe a model's life, because they do not use the same words for the same thing.

## What changed on 30 November 2026

| Vendor | What | New state | Where to go |
|---|---|---|---|
| Anthropic | `claude-sonnet-4-5-20250929` **and** `claude-sonnet-4-5` | Retired — "Requests to retired models fail" | `claude-sonnet-5-6` [3] |
| OpenAI | `/v1/prompts` and reusable prompt objects | Shut down | Move the prompt content "out of the managed `prompt` object and into your application code" [1][4] |
| OpenAI | Evals API and dashboard, Datasets, prompt optimizer and graders | Shut down | Promptfoo [1][6] |
| OpenAI | Agent Builder | Shut down | Agents SDK or ChatGPT Workspace Agents [1][5] |

Notice dates: 3 June 2026 for all three OpenAI items, 30 September 2026 for the Anthropic retirement. [1][3]

Two details that will catch people. First, the **Evals shutdown is wider than the dashboard**: it took Datasets, the prompt optimizer and the graders used in eval workflows with it. [1] OpenAI's migration guide assumes the hosted copies are no longer reachable — it tells you to "[l]ook for exported datasets, prompts, grader definitions, and results in your repository or saved CI artifacts", and to write fresh cases from your requirements if you have none. [6] Second, **an Agent Builder export is not a guaranteed port**. The guide's own limitations say "[w]orkflows with strong determinism at their core may not migrate faithfully to a workspace agent", and it tells you to "[v]alidate the migrated behavior before using it in production". [5] Budget time to re-test, not just to export.

## The next six weeks

| Date | What shuts down | Replacement |
|---|---|---|
| **1 Dec 2026** | `gpt-image-1-mini`, `gpt-image-1.5`, `chatgpt-image-latest` | `gpt-image-2.6-sunburst` or `gpt-image-2.6-flare` [1] |
| **11 Dec 2026** | `gpt-5`, `o3` | `gpt-6.2-sol` [1] |
| **11 Dec 2026** | `gpt-5-pro`, `o3-pro` | `gpt-6.2-sol` with `reasoning.mode: pro`, in the Responses API [1] |
| **11 Dec 2026** | `gpt-5-mini` | `gpt-6.1-terra` [1] |
| **11 Dec 2026** | `gpt-5-nano` | `gpt-6-luna` [1] |
| **15 Dec 2026** | Self-serve fine-tuning **job creation**, for every organisation | No hosted replacement [1][2] |
| **6 Jan 2027** | `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts` | `gpt-realtime-2.1-mini` [1] |
| **11 Jan 2027** | GPT-5.2, GPT-5.4 and GPT-5.4 mini **on EU data residency** with `service_tier: fast` or `priority` | Same models on Standard processing (`service_tier: default`), or the GPT-6.2 family [1] |
| **14 Jan 2027** | GPT-4o, GPT-4o mini, GPT-4.1, GPT-4.1 mini | `gpt-6-luna` [1] |
| **20 Jan 2027** | `gpt-realtime`, `gpt-audio`, `gpt-4o-realtime`, `gpt-4o-audio` and the mini variants | `gpt-realtime-2.1`, `gpt-audio-1.5` [1] |
| **22 Jan 2027** | `claude-opus-4-5-20251101` **and** `claude-opus-4-5` | `claude-opus-5-6`, or `claude-opus-5-5` if you can’t meet Opus 5.6’s data retention requirement [3] |

The 11 December row is the one to look at hardest: `gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5-pro`, `o3` and `o3-pro` stop accepting requests on one day — **Friday 11 December 2026**, six months after the 11 June notice. Later GPT-5.x snapshots are not on that row. The `-pro` variants move to a reasoning mode on a different endpoint, not to a drop-in model ID. [1]

The 15 December row is also newly tighter. OpenAI had announced 6 January 2027 as the cutoff for creating self-serve fine-tuning jobs and has **moved it forward**: "We previously announced January 6, 2027... We're moving that cutoff up to December 15, 2026." [1] Inference on existing fine-tuned models continues "until OpenAI retires its underlying base model". [1] We have updated our [fine-tuning versus RAG versus prompting](/article/fine-tuning-vs-rag-vs-prompting/) guide for the new date.

## Two vocabularies for one lifecycle

This is the part that saves you later. Both vendors publish a lifecycle, and they do not match.

| Stage | OpenAI | Anthropic |
|---|---|---|
| Fully supported | **Active** — "You can use the model through the API. OpenAI hasn't announced its retirement." [1] | **Active** — "fully supported and recommended for use" [3] |
| Warning stage | *no equivalent* | **Legacy** — "will no longer receive updates and might be deprecated in the future" [3] |
| Dated for removal | **Deprecated** — "You can still use it until its shutdown date." [1] | **Deprecated** — "still functional but no longer recommended", with a replacement and a retirement date [3] |
| Gone | **Shutdown** — "no longer accepts requests through the standard API" [1] | **Retired** — "no longer available for use. Requests to retired models fail." [3] |

Three consequences:

- **Anthropic has a stage OpenAI does not.** "Legacy" is a model that still works and has no retirement date, but will not improve. If you are picking a model to build on for two years, that label is the one to check.
- **"Deprecated" means working, in both systems.** It is a notice, not a failure. People lose days to this word, treating a deprecation email as an outage.
- **The end state has two names.** Searching OpenAI's docs for "retired" or Anthropic's for "shutdown" will mislead you.

Anthropic also adds a caution OpenAI does not: "Deprecated models are likely to be less reliable than active models." [3] So the gap between deprecation and shutdown is not free time.

## How much warning you actually get

OpenAI publishes a policy. Anthropic publishes dates.

**OpenAI's minimum notice periods**, "unless safety or compliance concerns require a faster timeline": [1]

- Generally available models: "At least 6 months."
- Specialised variants and image generation models: "At least 3 months."
- Preview models: "may be retired with much shorter notice, such as 2 weeks."

With an explicit warning attached to that last one: "We don't recommend using preview models for business-critical production workloads unless you can migrate on short notice." [1] If you have a `-preview` model in production, that is the sentence to take to your next planning meeting.

**Anthropic instead gives a floor per model** on its deprecations table — a "not sooner than" date rather than a class-wide promise. Currently, for example, `claude-opus-5` is listed as not sooner than 24 July 2027 and `claude-sonnet-5-5` not sooner than 28 September 2027. [3] That is arguably more useful than a policy, because it is specific; it is also a floor, not a commitment to that date.

## Two traps in the fine print

**The undated alias goes too.** Anthropic states the Sonnet 4.5 retirement "includes `claude-sonnet-4-5`, the same model's ID without a date". [3] Teams often pin the undated alias precisely to avoid version churn. It does not protect you from retirement — it only hides which version you were on.

**Your dates may not be the published dates.** Anthropic is explicit that its table "appl[ies] to Anthropic-operated platforms: the Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed), and Microsoft Foundry", and repeats that if "you use a platform other than the Claude API, see Overview for which dates apply". [3] On the OpenAI side, "Fine-tuned versions of the models listed above follow the same shutdown schedule as their underlying base models" — so a fine-tune does not extend a base model's life. [1]

There is one escape hatch worth knowing about: OpenAI says "developers may be able to provision dedicated capacity for continued access after a model's shutdown date", via its sales team. [1] That is not a self-serve option, and it is the only continuation route either vendor documents.

## Stop reading pages, start reading the API

The single most practical line in either document is OpenAI's: monitor shutdowns "programmatically" by calling "the List models endpoint (`GET /v1/models`) and check each model's optional `shutdown_date` field", also available from the retrieve-a-model endpoint. [1]

That turns this whole article into a cron job. A weekly check that lists your in-use model IDs and flags any with a `shutdown_date` inside 90 days costs an afternoon and removes the entire class of problem.

Anthropic offers no equivalent field. It "announces the retirement on this page" and "also emails customers with active deployments", then tells you not to lean on that: "If you use a cloud platform, even one that Anthropic operates, check which retirement dates apply to you instead of relying on an email." [3] So there is no programmatic check, the email is explicitly not sufficient on a cloud platform, and the address on an API account is often not the one whoever maintains the code reads.

## What this means for teams in India

Two things, neither of them about cost.

**Small teams carry this risk differently.** A startup without a platform engineer typically pins one model ID in one config file and moves on. The 11 December date takes out an entire model generation at once, so the "we will deal with it when it breaks" approach fails on a Friday with no rollback. The `GET /v1/models` check above is the cheapest insurance available.

**Deprecation risk is an argument for weights you hold.** A model you run yourself does not get retired by someone else's calendar. That is a real advantage of open-weight models, and the reason it is worth knowing which Indian open models exist and what their licences permit — which we mapped in [India's open AI models](/article/indian-open-ai-models-compared/). The trade-off is that you inherit the maintenance you were previously renting.

Once you have picked a replacement, check [what actually breaks when you switch](/article/model-migration-not-a-drop-in/). Google works differently: it [reroutes some old model names instead of failing them](/article/gemini-silent-model-reroutes/). For the current dates in one place, use our [model retirement tracker](/trackers/model-retirements/).

For how to read what a model actually is before you commit to it, see our guide to [reading a model card](/article/how-to-read-an-ai-model-card/). For the policy rules that now govern building on these APIs, see [what changed in OpenAI's usage policies](/article/openai-usage-policies-november-2026/).

## What we don't know yet

- **What happens to eval data you did not export.** The migration guide points you to your own repository and CI artifacts to recover datasets, prompts and graders, which implies the hosted copies are gone, but neither page says whether or when stored eval results are deleted. [1][6]
- **What happens to Claude on third-party platforms.** Anthropic points to an overview for non-Claude-API platforms rather than listing those dates in the same table, so we cannot state them here. [3]
- **Whether dedicated capacity is realistically available to small customers.** OpenAI documents the option but names no price, minimum or eligibility. [1]
- **How the two notice commitments interact for Anthropic.** The page gives both a class-wide floor of "at least 60 days" and a longer per-model "not sooner than" date, but does not say which governs if a model is retired early. [3]

## FAQ

### What happened to Claude Sonnet 4.5?

It was retired from Anthropic-operated platforms on 30 November 2026, having been deprecated on 30 September. The recommended replacement is now `claude-sonnet-5-6`, and the retirement covers the undated `claude-sonnet-4-5` ID as well. Requests to it now fail. [3]

### Is Agent Builder gone?

Yes. Its migration guide says "Agent Builder shut down on November 30, 2026", and points to the Agents SDK or a ChatGPT Workspace Agent. If you saved the TypeScript or Python code from the Code dialog you can run that with the Agents SDK; if not, OpenAI tells you to rebuild from your workflow requirements. Its stated limitations include that "[w]orkflows with strong determinism at their core may not migrate faithfully to a workspace agent". [5]

### Can I still use the OpenAI Evals dashboard?

No. OpenAI's migration guide states that "[t]he OpenAI Evals API and dashboard shut down on November 30, 2026". The shutdown also covered Datasets, the prompt optimizer and graders for eval workflows. The recommended path is Promptfoo; for fine-tuning graders OpenAI points to its fine-tuning timeline. [1][6]

### Does "deprecated" mean it has stopped working?

No, in both systems. OpenAI: "You can still use it until its shutdown date." Anthropic: "still functional but no longer recommended." But Anthropic adds that deprecated models "are likely to be less reliable than active models", so the window is for migrating, not for waiting. [1][3]

### How much notice will I get before a model disappears?

From OpenAI, at least 6 months for generally available models, at least 3 for image and specialised variants, and possibly as little as 2 weeks for `preview` models. Anthropic publishes both: "[f]or publicly released models, Anthropic gives at least 60 days’ notice before retirement", and a per-model "not sooner than" date in its status table. [1][3]

### How do I track this automatically?

For OpenAI, call `GET /v1/models` and read each model's optional `shutdown_date` field. Anthropic has no equivalent field: it announces retirements on its page and emails affected customers, but tells cloud-platform users to check the dates that apply to them "instead of relying on an email". So make sure someone reads the page, not just the inbox. [1][3]

## Sources

**Primary**

1. OpenAI, *Deprecations* — lifecycle states, the upcoming model and feature/endpoint tables, notice periods, best practices, and the self-serve fine-tuning update. Accessed 7 December 2026; re-read 10 December 2026. https://developers.openai.com/api/docs/deprecations
2. OpenAI, *Supervised fine-tuning* guide — the 15 December 2026 cutoff for creating training jobs and the base-model shutdown dates. Accessed 7 December 2026. https://developers.openai.com/api/docs/guides/supervised-fine-tuning
3. Anthropic, *Model deprecations* — lifecycle definitions, the Claude Sonnet 4.5 retirement, the 60-day notice commitment, the platform-scope statement and the per-model table. Accessed 7 December 2026; re-read 10 and 22 December 2026. https://platform.claude.com/docs/en/about-claude/model-deprecations
4. OpenAI, *Migrate from prompt objects* — the recommended migration out of the managed `prompt` object. Accessed 7 December 2026. https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object
5. OpenAI, *Migrate from Agent Builder* — "Agent Builder shut down on November 30, 2026", the export path and the stated limitations. Accessed 7 December 2026. https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder
6. OpenAI, *Migrate from OpenAI Evals* — "The OpenAI Evals API and dashboard shut down on November 30, 2026", and how to recover datasets and graders. Accessed 7 December 2026. https://developers.openai.com/api/docs/guides/evals

## Methodology note

Research and drafting for this article were AI-assisted, and every date, model ID and quoted phrase was read on 30 November 2026 from the vendors' own deprecation and migration pages rather than from any roundup or newsletter. Dates are reproduced exactly as each vendor publishes them, including the distinction between OpenAI's "shutdown" and Anthropic's "retired", because the words are not interchangeable. Where a vendor states a minimum notice period we quote it; where one publishes only a per-model floor we say so instead of inferring a policy. We checked OpenAI's supervised fine-tuning guide against its deprecations page specifically to see whether the two agreed on the moved fine-tuning cutoff, and they do — both now say 15 December 2026. This calendar is current as of the access date only; the whole subject of the piece is that these pages change, so re-read them rather than trusting this table in a month. See our [editorial policy](/editorial-policy/).

## Update

**22 December 2026.** Anthropic has changed two of its recommended replacements. For Claude Opus 4.5, which retires on 22 January 2027, it now recommends Claude Opus 5.6, or Claude Opus 5.5 for organisations that can’t meet the newer model’s data retention requirement. For Claude Sonnet 4.5 it now recommends Claude Sonnet 5.6. This article previously named Opus 5.5 and Sonnet 5.5. The retirement dates have not changed. [3]

**10 December 2026.** Re-read OpenAI’s deprecations page and Anthropic’s model-deprecations page. The 11 December shutdowns (`gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5-pro`, `o3` and `o3-pro`), the 15 December fine-tuning cutoff, the January dates in the table, Claude Sonnet 4.5’s 30 November retirement and Claude Opus 4.5’s 22 January 2027 retirement are unchanged. One phrase was wrong: 11 December is those model lines, not every later GPT-5.x snapshot. OpenAI’s page also lists later shutdowns outside this calendar, including `whisper-1` on 26 February 2027. [1][3]
