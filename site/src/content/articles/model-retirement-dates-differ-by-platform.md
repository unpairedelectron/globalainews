---
title: "The Same Model Dies on Different Days Depending on Where You Call It"
seoTitle: "Model Retirement Dates Differ by Platform"
description: "gpt-4o-2024-08-06 shuts down on 14 January 2027 at OpenAI and 14 April on Microsoft Foundry. One Gemini model is retired on Vertex AI and not deprecated on the Gemini API."
category: "models"
image: "/images/articles/model-retirement-dates-differ-by-platform/hero.jpg"
imageAlt: "The Same Model Dies on Different Days Depending on Where You Call It"
tags: ["Deprecations", "OpenAI", "Anthropic", "Bedrock", "Vertex AI"]
date: "2026-12-18T07:30:00Z"
takeaways:
  - "`gpt-4o-2024-08-06` and `gpt-4o-mini-2024-07-18` shut down on 14 January 2027 on OpenAI's own API, and on 14 April 2027 on Microsoft Foundry — three months apart."
  - "The offset is not constant. `gpt-4o-transcribe-2025-03-20` retires on the same day in both places, so you cannot derive one platform's date from another's."
  - "Google disagrees with itself. `gemini-2.5-flash-lite` carries a 20 October 2026 retirement date on Vertex AI, while the Gemini API says it \"is not deprecated and will continue to be served until further notice\"."
  - "AWS says it plainly: \"Model lifecycle dates are specific to Amazon Bedrock and may differ from dates published by model providers\"."
  - "Anthropic retired `claude-sonnet-4-5` on its own platforms on 30 November 2026. The same model is \"available as a deprecated model on Amazon Bedrock\"."
# Paused by the 12 Dec 2026 content audit: overlaps another page. To be merged, not published as-is.
# 13 Dec 2026: the core finding has been merged into /trackers/model-retirements/ as the
# "These dates are first-party only" section (the Foundry vs OpenAI gpt-4o date gap, the AWS
# "only the dates on the model card apply" note, and Anthropic's partner-platform scoping),
# with every figure re-verified that day. What remains unmerged here is the Vertex AI vs
# Gemini API contradiction over gemini-2.5-flash-lite and the four-way lifecycle-vocabulary
# table. Do not publish this as a standalone piece without re-checking every date first.
draft: true
---
## The bottom line

Every deprecation page you have bookmarked is scoped to one platform, and almost none of them say so in the headline.

A model ID is not a thing with a single end date. It is a thing with one end date per place you can call it, and those dates differ by months. The vendor's own page is authoritative only for the vendor's own endpoint. If you call that model through Bedrock, Vertex AI or Microsoft Foundry, a different page governs, and the one you read does not apply.

This is not a theoretical risk. Here are three cases, all confirmed on 10 December 2026 from the platforms' own documentation.

## Case 1: three months apart, inside OpenAI's own model line

OpenAI's deprecations page lists GPT-4o (`gpt-4o-2024-08-06`, `gpt-4o-2024-11-20`) and GPT-4o mini (`gpt-4o-mini-2024-07-18`) with a shutdown date of **14 January 2027**. [3]

Microsoft Foundry's retirement table lists the same versions with a retirement date of **14 April 2027**. [2]

| Model version | OpenAI's own API [3] | Microsoft Foundry [2] |
|---|---|---|
| `gpt-4o` 2024-08-06 | **14 Jan 2027** | **14 Apr 2027** |
| `gpt-4o` 2024-11-20 | **14 Jan 2027** | **14 Apr 2027** (Legacy) |
| `gpt-4o-mini` 2024-07-18 | **14 Jan 2027** | **14 Apr 2027** |
| `gpt-4o-transcribe` 2025-03-20 | 26 Feb 2027 | 26 Feb 2027 |
| `gpt-4o-mini-transcribe` 2025-12-15 | 26 Feb 2027 | **15 Jun 2027** |

Read the last two rows together, because they are the important part. One transcription model retires on the same day in both places. The other is nearly four months apart. **The divergence is not a constant offset you can apply**, so you cannot take OpenAI's date and add a quarter. You have to read the table for the platform you are actually calling.

## Case 2: Google disagrees with Google

The sharpest example is inside one company.

On Vertex AI, the GA model table gives `gemini-2.5-flash-lite` a release date of 22 July 2025 and a **retirement date of 20 October 2026** — a date that has already passed — with `gemini-3.8-flash`, `gemini-3.5-flash-lite` or Gemma 4 as replacements. [6]

On the Gemini API, the same model string carries a note saying the opposite: "`gemini-2.5-flash-lite` is not deprecated and will continue to be served until further notice through the API". [4]

Same model name, same company, two live documentation pages, opposite status. `gemini-2.5-pro` shows the same split more mildly: retired on Vertex AI on 20 October 2026 [6], while on the Gemini API its requests only began rerouting on 1 December 2026 [4] — six weeks apart, and with [a reroute rather than an error](/article/gemini-silent-model-reroutes/) at the end of it.

Vertex does make one commitment worth having: "While retirement timelines may be extended, they won't be moved to an earlier date than what is listed." [6] That is a floor, not a date.

## Case 3: a model that is retired and available at the same time

Anthropic retired `claude-sonnet-4-5-20250929` on 30 November 2026. Its own page records both halves of what that means: the model "was retired on Anthropic-operated platforms on November 30, 2026", and "It is available as a deprecated model on Amazon Bedrock (`bedrock-runtime`)". [1]

So on 1 December a request to that model ID failed on the Claude API and succeeded on Bedrock.

Anthropic is unusually explicit about the scope of its own page, and this sentence is the one to internalise: the dates "apply to Anthropic-operated platforms: the Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed), and Microsoft Foundry. Partner-operated platforms, Claude Models on Google Cloud (Google managed) and Amazon Bedrock, set their own retirement schedules, so a model's lifecycle status and dates can differ." [1]

Note what that splits. Google Cloud appears on **both** sides — Anthropic-managed Claude follows Anthropic's dates, Google-managed Claude does not. The distinction is in how you bought it, not which cloud you are in.

AWS states the same from its side, in a note box: "Model lifecycle dates are specific to Amazon Bedrock and may differ from dates published by model providers (such as Anthropic or Cohere). For Amazon Bedrock usage, only the dates on the model card apply." [5]

## Four different lifecycle vocabularies

Because each platform runs its own schedule, each also invented its own words. Assembled from the four pages:

| | States | Programmatic check | Notice commitment |
|---|---|---|---|
| **OpenAI** [3] | Active, Deprecated, Shutdown | `shutdown_date` on the List models endpoint | 6 months GA; 3 months specialised and image; ~2 weeks preview |
| **Anthropic** [1] | Active, Legacy, Deprecated, Retired | none | "at least 60 days", plus a per-model "not sooner than" date |
| **Amazon Bedrock** [5] | Active, Legacy, End-of-Life | `modelLifecycle` field on `GetFoundationModel` / `ListFoundationModels` | a Legacy period of 6 months or 45 days, named on the model card |
| **Vertex AI** [6] | GA with a retirement date | none documented on this page | dates "won't be moved to an earlier date than what is listed" |

Two things in that table are worth more than the rest.

**Bedrock gives you a programmatic check that the model's own vendor does not.** Anthropic publishes no equivalent field, so a Claude model called through Bedrock is actually easier to monitor automatically than the same model called through Anthropic.

**Bedrock's notice period is per model, and can be 45 days.** "There are two Legacy periods: 6 months and 45 days. Most models have a 6-month Legacy period." [5] A 45-day model is outside every planning assumption built on OpenAI's six months or Anthropic's sixty days, and the only way to know which you have is the model card.

One exception complicates it usefully: Bedrock says GPT-6.1 Sol "follows the OpenAI first-party model's lifecycle and end-of-life terms" and "has no separate Bedrock minimum-availability date". [5] So some models on a reseller inherit the original vendor's schedule and some do not — which is, again, not derivable without reading.

## What this means for teams in India

Most Indian teams reach these models through a cloud rather than a first-party API, because that is where the credits, the billing relationship and often the data-residency commitment live. That makes the reseller's page the governing one, and the vendor's page — the one that gets written about, including by us — the wrong one.

The practical consequence is a calendar, not a concept. If you run Claude on Bedrock and GPT models on Foundry, the dates in Anthropic's and OpenAI's own tables do not govern a single one of your calls. Our [model retirement tracker](/trackers/model-retirements/) carries the first-party dates and says so; it is a starting point, not your migration plan.

Two habits follow. Record, next to each model ID in your code, **which platform you call it on** — not just the vendor. And when a shutdown date is announced, check whether your platform has published its own, rather than assuming inheritance in either direction. The migration itself is [its own piece of work](/article/model-migration-not-a-drop-in/), and it starts later than you think on some platforms and sooner on others.

## What we don't know yet

- **Why the offsets differ.** We can show that `gpt-4o` is three months later on Foundry and that one transcription model is not, but neither page explains the rule, and we are not going to invent one.
- **Whether the Vertex and Gemini API disagreement over `gemini-2.5-flash-lite` is an error or a policy.** Both pages are live and current as of 10 December 2026. We did not find a note on either reconciling them, and we did not ask Google.
- **What happens to a model already past a published retirement date.** Vertex lists 20 October 2026 for three Gemini 2.5 models; we did not test whether calls to them still succeed.
- **Whether the 45-day Legacy period applies to any model a reader is likely to use.** Bedrock says most models get 6 months but names the exception only on individual model cards, which we did not enumerate.

## FAQ

### Which page governs my calls?

The page belonging to the endpoint you send the request to. If your base URL is Bedrock, Bedrock's model card governs; AWS says "For Amazon Bedrock usage, only the dates on the model card apply". [5] The model's original vendor does not decide this.

### Is a model on a cloud always supported for longer?

No. `gpt-4o` lasts three months longer on Foundry than at OpenAI [2][3], but there is no rule that the reseller's date is later. The transcription rows go both ways, and Bedrock's shortest Legacy period is 45 days. [5]

### Can I detect this automatically?

Partly. OpenAI exposes `shutdown_date` on its List models endpoint [3] and Bedrock exposes `modelLifecycle` on `GetFoundationModel` and `ListFoundationModels`. [5] Anthropic publishes no equivalent field, and the Vertex page we read documents none, so those two need a human reading a page.

### Does Google Cloud follow Anthropic's dates for Claude?

It depends which Google Cloud offering you bought. Anthropic lists "Claude Models on Google Cloud (Anthropic managed)" as following its dates, and "Claude Models on Google Cloud (Google managed)" as setting their own. [1]

### What should I write down?

The model ID, the platform, and the date from that platform's page — three fields, not two. Most teams record the first and assume the rest.

## Sources

**Primary**

1. Anthropic, *Model deprecations* — the platform-scope statement, the `claude-sonnet-4-5` retirement with its Amazon Bedrock availability note, the lifecycle definitions and the 60-day notice commitment. Read 10 December 2026. https://platform.claude.com/docs/en/about-claude/model-deprecations
2. Microsoft, *Foundry Models retirements* — the retirement table giving `gpt-4o` 2024-08-06 and 2024-11-20, `gpt-4o-mini` 2024-07-18, and the transcription model versions with their lifecycle stages and dates. Read 10 December 2026. https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/model-lifecycle-retirement
3. OpenAI, *Deprecations* — the 14 January 2027 and 26 February 2027 shutdown dates, the lifecycle states, the notice periods and the `shutdown_date` field. Read 10 December 2026. https://developers.openai.com/api/docs/deprecations
4. Google, *Gemini API models* and *changelog* — the note that `gemini-2.5-flash-lite` "is not deprecated and will continue to be served until further notice through the API", and the 1 December 2026 rerouting of `gemini-2.5-pro`. Read 10 December 2026. https://ai.google.dev/gemini-api/docs/models

**Supporting**

5. Amazon Web Services, *Model lifecycle* (Amazon Bedrock User Guide) — the Active / Legacy / EOL states, the `modelLifecycle` field, the "EOL no sooner than" date, the 6-month and 45-day Legacy periods, the note that Bedrock dates may differ from the provider's, and the GPT-6.1 Sol exception. Read 10 December 2026. https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html
6. Google Cloud, *Model versions and lifecycle* (Vertex AI) — the GA retirement table including `gemini-2.5-pro`, `gemini-2.5-flash` and `gemini-2.5-flash-lite` at 20 October 2026, and the commitment that timelines "won't be moved to an earlier date than what is listed". Read 10 December 2026. https://cloud.google.com/vertex-ai/generative-ai/docs/learn/model-versioning

## Methodology note

Research and drafting for this article were AI-assisted and checked against the cited sources. Every date and quoted sentence was read on 10 December 2026 from the platform's own documentation and confirmed by searching the fetched page text, not from secondary coverage or from memory.

The comparisons are like-for-like by model version string where the platforms publish one: `gpt-4o` dated 2024-08-06 at OpenAI is matched to the row labelled 2024-08-06 at Microsoft, and so on. Where a platform lists a model only by family, we have not compared it. The Vertex AI and Gemini API disagreement over `gemini-2.5-flash-lite` is reported as it stands on both pages; we did not contact Google, and we do not assert which page is correct.

We did not test any API call. Every claim here is about what the documentation says, which is what a team plans against — but a published date and a server's behaviour on the day are not the same thing, and we say so rather than implying we verified the latter. Nothing here is procurement advice. See our [editorial policy](/editorial-policy/).
