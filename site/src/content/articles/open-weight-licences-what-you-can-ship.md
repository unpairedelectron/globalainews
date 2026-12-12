---
title: "Five Open-Weight Licences, One Question: Can You Actually Ship It?"
seoTitle: "Open-Weight Model Licences Compared"
description: "MIT, Apache-2.0 and GPL-3.0 are OSI-approved. Amazon's and Krutrim's custom licences are not, and their commercial gates trigger on completely different things."
category: "business"
image: "/images/articles/open-weight-licences-what-you-can-ship/hero.jpg"
imageAlt: "Five Open-Weight Licences, One Question: Can You Actually Ship It?"
tags: ["Open weights", "Licensing", "Compliance", "Amazon", "Krutrim"]
date: "2026-12-21T07:30:00Z"
takeaways:
  - "\"Open weights\" says nothing about what you may ship. Two of the five licences here are not OSI-approved, and both add conditions no OSI licence would carry."
  - "Amazon's gate is revenue-based: a separate agreement is needed only if you run a \"Model as a Service business\" **and** group revenue exceeds \"US$20,000,000 … during any consecutive 12 month period\"."
  - "Krutrim's gate is user-based: \"Commercial Use\" means commercial use \"where more than 1 million monthly active users of the Licensee use the Software\". Below that, the separate-agreement clause does not appear to bite."
  - "Krutrim also bars using the model to \"develop, market, sell, or otherwise support products or services that compete with Krutrim's core offerings\" — with no threshold at all."
  - "Amazon's licence grants the right to \"sublicense, and/or sell\" copies, which the other custom licence here never mentions."
# Paused by the 12 Dec 2026 content audit: overlaps another page. To be merged, not published as-is.
draft: true
---
## The bottom line

A model card saying "open weights" tells you the files are downloadable. It tells you nothing about whether you can put the thing in a product and charge for it.

Five licences, all on models you can download today, answer that question in five different ways. Three are OSI-approved and behave as developers expect. Two are custom, and their commercial gates trigger on completely unrelated measurements — one on your **revenue**, the other on your **user count** — so the same company can be caught by one and not the other.

Here is what each actually permits, read from the licence texts and the model cards' own declarations on 11 December 2026.

## The five, and where they sit

| Model | Declared licence | OSI-approved? [3] |
|---|---|---|
| `ai4bharat/indictrans2-en-indic-dist-200M` | `mit` | **Yes** |
| `sarvamai/sarvam-30b`, `Qwen/Qwen4-35B-A3B` | `apache-2.0` | **Yes** |
| `sarvamai/sarvam-translate` | `gpl-3.0` | **Yes**, but copyleft |
| `Amazon-FMR/Ergo` | `other` → `amazon-ergo-open-weight-license` | **No** |
| `krutrim-ai-labs/Krutrim-2-instruct` | `other` → `krutrim-community-license-agreement-version-1.0` | **No** |

Declarations are from each repository's `cardData.license` field. [4] The `other` value is the tell: Hugging Face has no standard identifier for these, because they are one-off documents.

## The two permissive ones do what you expect

MIT and Apache-2.0 impose attribution and little else. Apache-2.0 adds an express patent grant and a patent-retaliation clause; MIT does not address patents at all. Both appear on the OSI list. [3] If the model you want carries one of these, the licence is not your constraint.

**GPL-3.0 is the one people misread.** `sarvam-translate` is GPL-3.0 — OSI-approved, genuinely free software, and **copyleft**. The obligations attach on distribution: if you convey the work or a derivative, the recipient gets the corresponding source under the same terms. Running it as an internal service is not distribution; shipping it inside something you hand to customers may be. Of the three OSI licences here, this is the one that changes your release engineering rather than just your NOTICE file.

## Amazon Ergo: a revenue gate aimed at competitors

The grant is unusually broad for a custom licence. It permits the licensee "to use, run, deploy, copy, fine-tune or otherwise modify, merge, publish, distribute, **sublicense, and/or sell** copies of the Model, and permit persons to whom the Model is furnished to do the same". [1]

Sublicense and sell are the two verbs most custom model licences spend paragraphs removing. Here they are granted outright.

The conditions are then narrow and specific:

- **Include the licence** in all copies or substantial portions. [1]
- **Comply with the Acceptable Use Policy** attached as Exhibit A, incorporated as a binding condition rather than a separate guideline. [1]
- **A separate written agreement with Amazon**, but only where **both** tests are met: the licensee or an affiliate "operates a Model as a Service business" **and** "the aggregate gross revenue of Licensee and its affiliates exceeds US$20,000,000 … during any consecutive 12 month period". [1]
- **No reconstructing the training data**: the licensee must not "attempt to reverse engineer or reconstruct the data used to train Amazon Ergo". [1]

The carve-outs are what make this liveable. Clause 3 "does not apply to (a) Licensee's internal use, research, or any commercial activity that is not part of a Model as a Service business, or (b) Licensee's use of the Model as a component to power features of the Licensee's own product or service". [1]

Read that plainly: a services firm, a product startup and an internal platform team are all outside the gate **at any revenue**, because none of them is a Model-as-a-Service business. The clause is aimed at people reselling the model itself, not at people building with it.

Note also what is *absent*. There is no ban on training other models on Ergo's outputs. The only training-related restriction targets reconstructing the training data, which is a different thing from distillation.

## Krutrim: a user gate, plus a non-compete with no gate at all

Krutrim's licence runs the other way: non-commercial by default, with commercial use unlocked only by agreement.

"Commercial Use is permitted only through a separate commercial license agreement with Krutrim, which Krutrim may grant to you in its sole discretion." [2]

Taken alone that reads as a hard stop. But the definition narrows it sharply: "Commercial Use" means "any use of the Software intended for commercial advantage or monetary compensation **where more than 1 million monthly active users of the Licensee use the Software**". [2]

So the gate is a user-count threshold, not a revenue one and not a blanket ban. Below a million monthly active users, the separate-agreement clause does not appear to bite — which covers the overwhelming majority of Indian startups that might want an Indic model.

The restriction with real reach is the one with no threshold. Clause 5: the software "may not be used, directly or indirectly, by any person or any entity to develop, market, sell, or otherwise support products or services that compete with Krutrim's core offerings". [2]

That applies at one user or a million, and "core offerings" is not defined in the text we read. If you build anything adjacent to Ola Krutrim's products, this is the clause to take to a lawyer — not the commercial-use one.

## The axes that actually decide things

| | MIT / Apache-2.0 | GPL-3.0 | Amazon Ergo [1] | Krutrim CLA v1.0 [2] |
|---|---|---|---|---|
| Sell copies / sublicense | Yes | Yes, with source obligations | **Yes, expressly** | Not addressed |
| Offer as a hosted service | Yes | Yes | Yes, until the $20m MaaS gate | Only within the user threshold |
| Power your own product | Yes | Yes, with source obligations on distribution | **Expressly carved out** | Within the threshold |
| Train on outputs | Yes | Yes | Not restricted | Not addressed |
| Field-of-use limits | None | None | AUP as a binding condition | **Competing products barred** |
| OSI-approved [3] | Yes | Yes | No | No |

Two practical conclusions.

**The word "commercial" is doing different work in each document.** Amazon asks what business you are in and how much you earn. Krutrim asks how many people use your product. A twelve-person company with 2 million free users is outside Amazon's gate and inside Krutrim's; a quiet enterprise reseller earning $30m is the reverse.

**An acceptable-use policy incorporated by reference is a licence condition, not advice.** Ergo's AUP is Exhibit A, and it carries specific regulatory language: the model "is not intended to be used for any prohibited practices under the EU AI Act … and is not intended, designed, or validated for any use classified as high-risk under Article 6 of the EU AI Act". [1] If you deploy into a high-risk use case, you are outside the licence as well as exposed under the Act.

## What this means for teams in India

Most of the models an Indian team would reach for first are covered here, and the answers diverge usefully.

If you want certainty, AI4Bharat's MIT and Sarvam's Apache-2.0 models give it to you with no reading required. If you want Krutrim's Indic embeddings — the most-downloaded Indian model on either of Hugging Face's two counters, as we found when we [compared the four families](/article/indian-open-ai-models-compared/) — you take the competing-use clause with them, and that clause has no small-user exemption.

Amazon Ergo is the surprise. For an Indian services firm or product startup, its carve-outs are more generous than the headline "custom licence" suggests; we looked at the full text when it launched in [Amazon's Ergo licence runs the opposite way](/article/amazon-ergo-open-weights-licence/). The practical blocker is not the licence but the hosting: a model of that size is datacentre-scale to self-host.

And none of these five is settled by the phrase "open source", which is why the distinction between [open weights and open source](/article/open-weights-vs-open-source-ai/) keeps mattering commercially rather than just semantically.

## What we don't know yet

- **What "Krutrim's core offerings" covers.** The licence text we read does not define it, and the scope of a non-compete is the whole question for anyone building nearby. [2]
- **Whether the 1 million MAU threshold is measured per model, per product or per company.** The definition says "of the Licensee", which is not the same as per-deployment, and the text does not elaborate. [2]
- **How Amazon counts "aggregate gross revenue" for a group.** The clause names the test but not the accounting basis. [1]
- **Whether either custom licence has been revised.** We read the versions published in those repositories on 11 December 2026.
- **How a court would read an AUP incorporated as a licence condition.** We found no case law and are not qualified to supply any.

## FAQ

### Is "open weights" the same as open source?

No. Three of these five licences are OSI-approved; two are not, and both of those add field-of-use or commercial conditions that an OSI licence would not carry. [3] Downloadable weights and an open-source licence are independent facts.

### Can I build a paid product on Amazon Ergo?

On the licence's own terms, yes, and it says so twice: the grant includes the right to "sell" copies, and the separate-agreement clause expressly does not apply to using the model "as a component to power features of the Licensee's own product or service". The gate applies to Model-as-a-Service businesses above $20m group revenue. [1]

### Can a small Indian startup use Krutrim's models commercially?

The licence's definition of "Commercial Use" is limited to use "where more than 1 million monthly active users of the Licensee use the Software", so below that the separate-agreement requirement does not appear to apply. The competing-use bar in clause 5 applies regardless of size. [2]

### Which licence here is the most restrictive?

It depends on what you are building, which is the point. Krutrim's is the most restrictive on *what you may build* because of the non-compete; Amazon's is the most restrictive on *who you may be* because of the revenue gate; GPL-3.0 is the most demanding on *how you ship*.

### Does any of these stop me distilling the model?

Not among these five. Ergo restricts reconstructing the training data, which is not the same as training on outputs, and the Krutrim text we read does not address distillation. [1][2] Hosted-API terms from OpenAI and Anthropic do restrict it — but those are terms of service, not model licences.

## Sources

**Primary**

1. *Amazon Ergo Open Weight License* — the grant including "sublicense, and/or sell", the Acceptable Use Policy incorporated as Exhibit A, the Model-as-a-Service and US$20,000,000 tests with their carve-outs, the training-data reconstruction restriction, and the EU AI Act language. Read 11 December 2026. https://huggingface.co/Amazon-FMR/Ergo/raw/main/LICENSE.md
2. *Krutrim Community License Agreement Version 1.0* — the definition of "Commercial Use" including the one-million-monthly-active-users threshold, the separate-agreement requirement, and the clause 5 restriction on competing products. Read 11 December 2026. https://huggingface.co/krutrim-ai-labs/Krutrim-2-instruct/raw/main/LICENSE.md
3. Open Source Initiative, *Licenses* — confirming that the MIT License, the Apache License 2.0 and GPL version 3 appear on the approved list, and that neither custom licence named here does. Read 11 December 2026. https://opensource.org/licenses
4. Hugging Face model API, `cardData.license` and `license_name` fields for each repository named in this article. Read 11 December 2026. https://huggingface.co/api/models

## Methodology note

Research and drafting for this article were AI-assisted and checked against the cited sources. The two custom licences were read in full from the `LICENSE.md` files in their own repositories on 11 December 2026, and every quoted clause was confirmed by searching the fetched text. Licence identifiers for all six models were read from the Hugging Face API rather than from the rendered model cards.

MIT, Apache-2.0 and GPL-3.0 are described from their standard terms and their presence on the OSI list; we did not re-read those three licence texts in full today, and say so rather than implying otherwise.

Where a licence's own wording is open — "core offerings", the basis for counting monthly active users or group revenue — we have said it is open rather than resolving it. Nothing here is legal advice, and a licence question with money attached deserves a lawyer who has read your specific deployment. See our [editorial policy](/editorial-policy/).
