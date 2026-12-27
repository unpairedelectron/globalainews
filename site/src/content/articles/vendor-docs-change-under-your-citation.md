---
title: "The Vendor Doc You Cited Last Week Says Something Else Today"
seoTitle: "AI Vendor Docs Change: How to Cite Them Safely"
description: "One OpenAI URL served \"Using GPT-6.2\" on 9 December and \"Using GPT-6.3\" on the 17th. Eight of nine sentences a guide quoted had vanished. How to cite docs that move."
category: "guides"
image: "/images/articles/vendor-docs-change-under-your-citation/hero.jpg"
imageAlt: "The Vendor Doc You Cited Last Week Says Something Else Today"
tags: ["Documentation", "OpenAI", "Anthropic", "Research"]
date: "2026-12-29T07:30:00Z"
takeaways:
  - "OpenAI's `/api/docs/guides/latest-model` is a rolling URL. On 17 December it served \"Using GPT-6.3\"; the versioned `/latest-model/gpt-6.2-astra` still served \"Using GPT-6.2\" on the same day."
  - "After self-serve fine-tuning shut down on 15 December, OpenAI rewrote both affected pages. Eight of nine sentences one of our guides quoted were no longer findable on them two days later."
  - "A shutdown date does not just pass — the row moves. The GPT-5 models left OpenAI's \"Upcoming deprecations\" table for \"Past deprecations\"."
  - "Whole hosts move. `docs.anthropic.com` still returns 301 to `platform.claude.com`, and four `ai.google.dev` addresses we cited now redirect to `aistudio.google.com` and `gemma.ai`. An old link that resolves is not an old link that still says what you quoted."
  - "Cite the versioned URL, record the date you read it, and keep the sentence you relied on. A URL is a pointer, not evidence."
---
## The bottom line

If you quote vendor documentation in a runbook, a compliance file, a board paper or an article, you are citing something that can be rewritten without notice and without a visible trace. This is not hypothetical. Here is what we measured on **17 December 2026**, all of it from the vendors' own pages.

One OpenAI URL served a different model's documentation than it had eight days earlier. A page our own guide quoted nine times had been rewritten so thoroughly that eight of those nine sentences could no longer be found. A set of models moved from one table to another on the same page. And a documentation domain we used to cite still answers, but only as a redirect.

None of this is bad faith. Documentation *should* be updated when a product changes. The problem is that the citation conventions most of us use — paste the URL, quote the sentence — quietly assume the page will still say that. It often will not.

## The rolling URL

OpenAI publishes a guide for its newest model at `developers.openai.com/api/docs/guides/latest-model`. The name is honest about what it does, and it is easy to miss what that means for a citation.

We fetched both of these on 17 December 2026, minutes apart: [1] [2]

| URL | First heading served |
|---|---|
| `/api/docs/guides/latest-model` | **# Using GPT-6.3** |
| `/api/docs/guides/latest-model/gpt-6.2-astra` | **# Using GPT-6.2** |

On 9 December, the first URL served the GPT-6.2 page. GPT-6.3 Astra shipped on 11 December, and the address moved on. Any citation of the bare `/latest-model` path made before the 11th now points at a different model's documentation, with no redirect, no error and nothing to tell a reader that the ground has shifted.

The fix is available and costs nothing: OpenAI keeps the versioned page at `/latest-model/gpt-6.2-astra`, and it still carried the older text on the same day. **Cite the versioned URL.** If a vendor offers one, the convenience URL is for browsing, not for evidence.

## When a product shuts down, the page stops describing the future

OpenAI's self-serve fine-tuning API and dashboard shut down on 15 December 2026. [3] Two days later we re-read the two pages that documented it, because one of our own guides quoted them.

Nine quoted sentences. **Eight were no longer findable.** [3] [4]

The pattern is consistent and, in hindsight, obvious: every sentence written in anticipation had been replaced by a sentence written in retrospect. "Eligible existing customers can create training jobs until December 15, 2026" became "The self-serve fine-tuning API and dashboard shut down on December 15, 2026". [4] The milestone table was rewritten from conditional phrasing to flat statements of fact. The announcement that the cutoff was being *moved* — "We previously announced January 6, 2027…" — simply went, because there is nothing left to pre-announce. [3]

What replaced it is more informative, not less. The deprecations page now documents exactly what stopped working, including a table of `/v1/fine_tuning` endpoints that return **HTTP 410** and the flat statement that "Job history is no longer available". [3] A reader arriving today is better served than one arriving in November.

But a *citation* made in November now points at a page that does not contain the quoted words. If that citation was in a compliance file or a contract annexe, the evidence has evaporated while the link still resolves — which is the worst of both worlds, because nothing looks broken.

We corrected our own guide on 17 December rather than leave it quoting sentences that no longer exist; the detail is in the update note on [our fine-tuning explainer](/article/fine-tuning-vs-rag-vs-prompting/).

## Rows move between tables

A subtler version of the same problem: the page is fine, the URL is fine, and the content you cited has moved within it.

OpenAI's deprecations page keeps two tables, **Upcoming deprecations** and **Past deprecations**. On 17 December we found `gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5-pro`, `o3` and `o3-pro` all listed at `Dec 11, 2026` in the past table, with their recommended replacements intact. [3] Before the 11th they were in the upcoming one.

If your monitoring greps the page for a model ID, it still matches. If it greps the *upcoming* table, it silently stops matching on the day the shutdown happens — which is precisely the day you would want an alert. We [wrote about what migration actually involves](/article/model-migration-not-a-drop-in/) separately; this is the narrower point that a scrape can go quiet for the wrong reason.

## The host can change too

`docs.anthropic.com` was the canonical home of Anthropic's developer documentation. Fetched on 17 December 2026, `docs.anthropic.com/en/docs/about-claude/model-deprecations` returns **HTTP 301** to `platform.claude.com/docs/en/about-claude/model-deprecations`. [5]

A permanent redirect is the considerate way to move a site, and the old links keep working. But two things follow. First, an archived link check that only looks for a 200 will pass without telling you the publisher reorganised. Second, and more practically: a redirect preserves the *address*, not the *text*. The page you land on is today's page, not the one you read when you wrote the citation.

## A third vendor, a week later

Everything above was measured on 17 December. Between then and publication a third vendor did the same thing, and we found it the way most people will — by having a citation stop pointing where it used to.

On 24 December, `ai.google.dev/gemini-api/docs/pricing` was returning **301** to `aistudio.google.com/docs/pricing`. Checking the rest of our own back catalogue the following day turned up three more, all 301: [6]

| Cited URL | Now redirects to |
|---|---|
| `ai.google.dev/gemini-api/docs/pricing` | `aistudio.google.com/docs/pricing` |
| `ai.google.dev/gemini-api/docs/models` | `aistudio.google.com/docs/models` |
| `ai.google.dev/gemma/docs/core` | `gemma.ai/models/gemma-4/` |
| `ai.google.dev/gemma/terms` | `gemma.ai/resources/terms/` |

Google has not only moved the Gemini documentation to a new host; it has split the Gemma documentation onto a **separate domain** entirely. Both are permanent redirects, so nothing is broken, and that is exactly the problem described above: every one of those citations still resolves, and every one now lands somewhere its author never read.

One of them is a good illustration of why a redirect deserves a look rather than a blind update. `/gemma/docs/core` lands on a page for a specific model version, `gemma-4`, which could easily have been a move onto *different* content. It is not — the citation reads "Gemma 4 model overview" and the destination page is titled exactly that. But you only know that by opening it.

## What to do instead

Five habits, none of them expensive.

1. **Prefer the versioned URL.** If the vendor publishes both a rolling and a dated or model-specific address, cite the latter. OpenAI does for model guides.
2. **Record the date you read it.** "Accessed 17 December 2026" is not boilerplate. It is the only thing that makes a later mismatch legible rather than embarrassing.
3. **Keep the sentence, not just the link.** Paste the quoted text into your own file. A link proves where you looked; the saved sentence proves what it said.
4. **Fetch the machine-readable version if there is one.** OpenAI states that "Markdown versions of documentation pages are available by appending `.md` to the page URL". [3] Markdown diffs cleanly; rendered HTML does not.
5. **Re-check before you rely on it again.** Not continuously — before the moment it matters: the audit, the board paper, the migration, the publication date.

For a newsroom this is a daily discipline rather than advice: we re-fetch every source of the next article due and re-check every quotation by literal string search before it publishes, which is how the eight missing sentences above were found at all.

## What this means for teams in India

Two situations make this sharper than it looks.

**Compliance evidence.** If you are documenting a processing activity or a vendor assessment under the DPDP Act, a URL in an annexe is weak evidence on its own. The retained artefact should be the quoted text with its access date, because the page is the vendor's to change and your file has to stand up months later.

**Procurement and contracts.** Terms incorporated "as published at <URL>" inherit this problem directly. Where a commitment matters — a retention promise, a notice period, a deprecation policy — capture the wording in the contract or an annexe rather than pointing at a living page.

## What we don't know

- **Whether the removed sentences were edited or deleted.** We can only observe that they are not on the pages now. Neither vendor publishes a visible page-level changelog, so we cannot date the edits.
- **How often this happens.** We measured four instances across two vendors on 17 December, and four more at a third vendor on 24 and 25 December, because our own work surfaced them. Eight instances at three vendors between 17 and 25 December is still not a rate, and we do not present it as one.
- **Whether other vendors version their docs.** We checked OpenAI, Anthropic and Google. We did not survey the field, and we did not look for migrations that left no redirect behind, which would be invisible to this method.
- **Whether archived copies exist.** We did not test third-party archives for these specific pages, and a third-party archive is in any case not the publisher's own record.

## FAQ

### Is this vendors being evasive?

We have no evidence of that, and the rewritten pages are generally *better* than what they replaced. The issue is a mismatch between how documentation is maintained and how citations are assumed to work.

### What is a rolling URL?

An address that always serves the current version of something, like `/latest-model`. Useful for browsing, unreliable as a citation, because the thing it points to changes without the address changing.

### Does a 301 redirect mean my old link is fine?

It means the link resolves. It does not mean the destination still says what you quoted. Those are different guarantees, and only the second one matters for evidence.

### How should I cite a vendor doc in a document that has to last?

Versioned URL, access date, and the quoted sentence saved in your own file. If the commitment is contractual, get the wording into the contract.

### Do you do this for your own articles?

Yes, and it is the reason this article exists: re-checking the queue before publication is what surfaced every example above. Our approach to reading vendor material is set out in [how to read an AI model card](/article/how-to-read-an-ai-model-card/).

## Sources

**Primary**

1. OpenAI, *Using GPT-6.3* — served at the rolling address `developers.openai.com/api/docs/guides/latest-model`, which returned the heading "# Using GPT-6.3" when fetched on 17 December 2026. Accessed 17 December 2026. https://developers.openai.com/api/docs/guides/latest-model
2. OpenAI, *Using GPT-6.2* — the versioned page, which returned the heading "# Using GPT-6.2" when fetched minutes apart from source 1 on the same day. Accessed 17 December 2026. https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra
3. OpenAI, *Deprecations* — the "Update to OpenAI's self-serve fine-tuning" section including the HTTP 410 endpoint table and "Job history is no longer available", the rewritten milestone table, the `Dec 11, 2026` past-deprecation rows for the GPT-5 and o3 models with their recommended replacements, and the statement that "Markdown versions of documentation pages are available by appending `.md` to the page URL". Accessed 17 December 2026. https://developers.openai.com/api/docs/deprecations
4. OpenAI, *Supervised fine-tuning* — the rewritten opening stating that "The self-serve fine-tuning API and dashboard shut down on December 15, 2026", used here as the replacement for the anticipatory wording the page previously carried. Accessed 17 December 2026. https://developers.openai.com/api/docs/guides/supervised-fine-tuning
5. Anthropic, *Model deprecations* — reached at `platform.claude.com`, and the HTTP 301 returned by the former `docs.anthropic.com` address for the same page. Accessed 17 December 2026. https://platform.claude.com/docs/en/about-claude/model-deprecations
6. Google, *Gemini API pricing*, *Models*, *Gemma 4 model overview* and *Gemma Terms of Use* — reached by HTTP 301 from the four `ai.google.dev` addresses listed above, recorded on 24 and 25 December 2026. The destination pages carry Google LLC and DeepMind. https://aistudio.google.com/docs/pricing

## Methodology note

Research and drafting for this article were AI-assisted and checked against the cited sources. Every observation here is a measurement we made on 17 December 2026, not a report of someone else's finding: we fetched the rolling and versioned OpenAI model-guide URLs minutes apart and compared their first headings; we re-fetched the two fine-tuning pages and tested nine previously quoted sentences against them by literal string search, of which one matched; we located the GPT-5 and o3 rows in the past-deprecations table; and we requested the former `docs.anthropic.com` address and recorded the 301 and its target. The "eight of nine" figure counts sentences quoted in our own earlier guide, so it describes that guide's citations rather than the pages as a whole, and we say so rather than presenting it as a general rate. We did **not** establish when any edit was made, because neither vendor publishes a page-level changelog, and we do not infer intent from the changes. We checked two vendors on one day and a third a week later; nothing here should be read as a measured frequency. The Google section is dated separately and deliberately: those four redirects were recorded on 24 and 25 December 2026, a week after the rest, when a routine check of our own citations found them. We added them rather than publishing a piece about citation rot that was itself a week out of date, and we have kept the two measurement dates apart rather than folding the later ones into the original sweep. Each of the four destinations was opened and checked against what the citing article had used it for, because a redirect that resolves is not the same as a redirect that lands on the document you cited. See our [editorial policy](/editorial-policy/).
