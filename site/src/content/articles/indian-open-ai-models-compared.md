---
title: "India's Open AI Models: What Each One Is For, and What the Licence Lets You Do"
seoTitle: "India's Open Models: What Each Licence Allows"
description: "Sarvam, Krutrim, BharatGen and AI4Bharat publish open weights, but the licences do not match. Hugging Face's two download counts rank the models differently."
category: "models"
image: "/images/articles/indian-open-ai-models-compared/hero.jpg"
imageAlt: "India's Open AI Models: What Each One Is For, and What the Licence Lets You Do"
tags: ["India AI", "Open weights", "Licensing", "Sarvam", "BharatGen"]
date: "2026-12-07T07:30:00Z"
updated: "2026-12-11"
evidence:
  - label: "Confirmed"
    items:
      - "Licences, read from each model card and licence text: AI4Bharat publishes under MIT, Sarvam's LLMs under Apache-2.0, sarvam-translate under GPL-3.0. Krutrim's Community License Agreement v1.0 is not OSI-approved. [3][5]"
  - label: "Platform data"
    items:
      - "Hugging Face reports two download figures. All time: 5,515,053 for AI4Bharat's indic-parler-tts against 593,102 for sarvam-30b, the top Indian chat LLM, about nine to one. Recent window: 352,699 for IndicTrans2 against 4,710, about 75 to one. [1]"
  - label: "Government-reported"
    items:
      - "Sarvam AI is one of 12 organisations selected under the IndiaAI Mission's Innovation Centre pillar, with support of ₹246.72 crore. [13]"
  - label: "Still uncertain"
    uncertain: true
    items:
      - "Exactly what period the recent download figure covers, and who the downloaders are: counts include automated traffic and are not deduplicated. [12]"
      - "Independent Indic benchmark results, which are missing or uneven across organisations. [11]"
takeaways:
  - "Hugging Face reports two download figures and they tell different stories. On `downloads`, a rolling recent window, AI4Bharat's IndicTrans2 leads on 352,699 against 4,710 for the best Indian chat LLM — about 75 to one. On `downloadsAllTime`, it is 5,515,053 against 593,102 — about nine to one."
  - "The licences are not interchangeable. AI4Bharat publishes under MIT, Sarvam's LLMs under Apache-2.0 — but sarvam-translate is GPL-3.0, a copyleft licence with very different obligations."
  - "Krutrim's models carry the Krutrim Community License Agreement v1.0, which is not an OSI-approved licence. It bars use to support products that compete with Krutrim, and requires a separate agreement for \"Commercial Use\" — a term it defines as commercial use \"where more than 1 million monthly active users of the Licensee use the Software\"."
  - "Krutrim's most-downloaded model on either measure is Vyakyarth, an Indic embedding model on 98,848 recent downloads and 383,772 all time — and it carries that same restrictive licence."
  - "Gating follows the publisher, not the model: 13 of the 19 repositories we checked are gated — every AI4Bharat and BharatGen one, and none of Sarvam's or Krutrim's."
---
## The bottom line

India now has four substantial open-weight model families: **Sarvam AI**, **Krutrim AI Labs**, **BharatGen** and **AI4Bharat**. Most comparisons rank them on chat quality. That is the least useful thing to know, for two reasons.

First, **"nobody uses the Indian chatbots" depends entirely on which download number you read.** Hugging Face exposes two: `downloads`, a rolling recent window, and `downloadsAllTime`, a lifetime total. On the rolling figure the chat models trail translation and speech by about 75 to one. On the lifetime figure the gap is nine to one, and Sarvam's most-downloaded model of all time is its 30B chat LLM, not its translation model. The API returns only the first unless you ask for the second, which is the one almost every comparison quotes.

Second, **the licences differ far more than the models do.** One of these families is not open source at all in the sense most developers assume, and one widely used translation model is copyleft. Those facts decide whether you can ship, long before benchmark scores matter.

This piece maps what each organisation publishes, what its licence permits, and what the usage signals will and will not support. Every figure comes from Hugging Face's own model metadata, read on 7 December 2026, with both download measures given side by side throughout. [1]

## Key facts at a glance

| Organisation | Backing | Licence(s) seen | Most-downloaded model, all time | `downloadsAllTime` | `downloads` (recent) |
|---|---|---|---|---|---|
| AI4Bharat | IIT Madras initiative; Nilekani Centre since 2022 [6] | MIT | `indic-parler-tts` (text-to-speech) | 5,515,053 [1] | 196,741 [1] |
| Sarvam AI | IndiaAI Mission Innovation Centre pillar; ₹246.72 crore [13] | Apache-2.0; GPL-3.0 for sarvam-translate | `sarvam-30b` (**chat LLM**) | 593,102 [1] | 4,710 [1] |
| Krutrim AI Labs | Ola Krutrim | Krutrim Community Licence v1.0 (not OSI-approved) [3][5] | `Vyakyarth` (embeddings) | 383,772 [1] | 98,848 [1] |
| BharatGen | NM-ICPS / DST, led by IIT Bombay; ₹1,293 crore of government support [7] | Apache-2.0 | `Param2-17B-A2.4B-Thinking` (**chat LLM**) | 168,942 [1] | 2,404 [1] |

## The four organisations

**AI4Bharat** is the oldest and, by usage, the most successful: an IIT Madras initiative building open-source language AI for Indian languages. In July 2022 IIT Madras launched the Nilekani Centre at AI4Bharat, supported by a "grant of Rs. 36 crore through Nilekani Philanthropies". [6] Its Hugging Face organisation carries 146 models and 93 datasets. [1] It publishes no chatbot — only the infrastructure underneath one: translation, speech recognition, text-to-speech and encoders.

**Sarvam AI** is the commercial startup building a sovereign model under the [IndiaAI Mission](/trackers/india-ai/) — "one of the 12 organisations selected under the Innovation Centre pillar", with support of "₹ 246.72 crore", per a February 2026 government release. [13] It publishes the largest Indian open-weight LLMs we found: `sarvam-105b` at 106,031,767,424 parameters and `sarvam-30b` at 32,152,650,368, both Apache-2.0, both created 3 March 2026. [1]

**BharatGen** is the government-funded academic consortium: "supported under NM-ICPS" and "led by IIT Bombay", spanning "text, speech and vision-language technologies", with Param-2 at "17 billion parameters" supporting "all 22 Scheduled Indian languages". [8] A December 2024 Lok Sabha answer named the members as "IIT Bombay, IIIT Hyderabad, IIT Mandi, IIT Kanpur, IIT Hyderabad, IIM Indore, and IIT Madras". [9] In November 2025 the government put the support at "₹1,293 Crore". [7]

Its catalogue shows that structure: alongside Param-2 sit domain models `AyurParam`, `AgriParam`, `FinanceParam` and `LegalParam`, plus `Shrutam-2` (speech-to-text) and `sooktam2` (text-to-speech). [Lifetime download counts](/article/huggingface-download-counts-explained/) of 9,942 (`AyurParam`), 5,129 (`AgriParam`), 4,317 (`LegalParam`) and 3,492 (`FinanceParam`), against 168,942 for Param-2 itself, mark them as research outputs. [1]

**Krutrim AI Labs** is Ola's AI arm, publishing `Krutrim-2-instruct`, the vision-language `Chitrarth`, and `Vyakyarth`, "A Multilingual Sentence Embedding Model for Indic Languages". [4]

## What people actually download

This is the finding that reframes everything else — but only once you read both of Hugging Face's download fields, because they rank these models differently. Sorted by lifetime total:

| Model | What it does | `downloadsAllTime` | `downloads` (recent) |
|---|---|---|---|
| `ai4bharat/indic-parler-tts` | Text-to-speech | 5,515,053 | 196,741 |
| `ai4bharat/indic-conformer-600m-multilingual` | Speech recognition | 1,908,539 | 204,928 |
| `ai4bharat/indictrans2-en-indic-dist-200M` | Translation | 1,533,120 | 352,699 |
| `sarvamai/sarvam-30b` | **Chat / general LLM** | 593,102 | 4,710 |
| `sarvamai/sarvam-translate` | Translation | 488,144 | 55,263 |
| `krutrim-ai-labs/Vyakyarth` | Sentence embeddings | 383,772 | 98,848 |
| `sarvamai/sarvam-105b` | **Chat / general LLM** | 210,111 | 3,716 |
| `bharatgenai/Param2-17B-A2.4B-Thinking` | **Chat / reasoning LLM** | 168,942 | 2,404 |
| `krutrim-ai-labs/Krutrim-2-instruct` | **Chat / general LLM** | 10,071 | 325 |

Hugging Face metadata, 7 December 2026. [1]

Read the recent column alone and the story is a hundredfold gap. Read the lifetime column and it narrows to nine to one, with `sarvam-30b` — a chat LLM — ahead of every Indian embedding model and most translation ones.

The two measure different things. Lifetime totals show the chat models were downloaded heavily, mostly in bursts around release. The recent window shows what is being pulled into running systems **now**, and there the work is translation, speech and embeddings: jobs a frontier model does badly or expensively, like translating into Odia or embedding Indic text for search. A model with 593,102 lifetime downloads and 4,710 recent ones is not in wide production use; it is one a great many people tried once.

That is not a verdict on quality. It says where an Indian open model currently has an advantage, and it matches the demand we described in [why Indian languages cost more per token](/article/what-is-a-token-indian-languages-cost-more/).

## The licences differ more than the models

Here the detail matters, because it is binding.

**MIT (AI4Bharat) and Apache-2.0 (Sarvam's LLMs, BharatGen).** Both are permissive and both appear on the Open Source Initiative's approved list, where each is categorised "Popular / Strong Community". [2] Apache-2.0 adds an express patent grant; MIT does not.

**GPL-3.0 (`sarvam-translate`).** Sarvam's most-downloaded model is licensed differently from its flagship LLMs. The model card's front matter reads `license: gpl-3.0`. [3] GPL-3.0 is OSI-approved [2] — but it is strong copyleft, not permissive, so distributing a modified version triggers reciprocal obligations. A team that cleared `sarvam-105b` under Apache-2.0 and assumed the rest of the catalogue matched has not done the check it thinks it has.

**The Krutrim Community License Agreement v1.0.** This one is different in kind. `Krutrim-2-instruct` and `Vyakyarth` both declare `license: other` with `license_name: krutrim-community-license-agreement-version-1.0`. [3][4] It does not appear on the OSI's approved list. [2] Reading the licence text itself: [5]

- **Commercial use requires a separate agreement — above a threshold.** "Commercial Use is permitted only through a separate commercial license agreement with Krutrim, which Krutrim may grant to you in its sole discretion." The definition is narrower than that phrase suggests: "Commercial Use" means use "intended for commercial advantage or monetary compensation **where more than 1 million monthly active users of the Licensee use the Software**". Below that threshold the separate-agreement clause does not appear to bite, which covers most Indian startups. The competing-use bar in clause 5 carries no threshold and applies regardless.
- **But "Commercial Use" is defined by scale.** It means use "intended for commercial advantage or monetary compensation where more than 1 million monthly active users of the Licensee use the Software." So the commercial-use clause, read literally, bites above a million MAU.
- **The grant itself is narrower than that implies.** Section 2 grants rights to "Use the Software for permitted purposes... including research, academic, and personal projects", and to "Modify the Software for research and personal use". Whether ordinary small-scale commercial use is affirmatively licensed is genuinely unclear on the face of the text. We will not resolve that for you; if you are deploying it, have a lawyer read it.
- **A non-compete clause applies at any scale.** "The Software may not be used, directly or indirectly, by any person or any entity to develop, market, sell, or otherwise support products or services that compete with Krutrim's core offerings." That covers "both internal development activities and any derivative works".
- **No sub-licensing, and no patent grant.** "Sub-licensing is strictly prohibited." And: "This license does not grant any express or implied patent rights."
- **Audit rights and Indian governing law.** Krutrim "reserves the right to request proof of compliance", which "may include... usage logs"; disputes go to arbitration in Bangalore.

The sting is the combination. Krutrim's most-downloaded artefact, by a factor of 800, is `Vyakyarth` — a 278-million-parameter embedding model, exactly the kind of component a team drops into a production retrieval pipeline without a second thought. It carries all of the above. [4]

"Open weights" and "open source" are not the same claim, and this is the clearest live example of the gap in the Indian ecosystem.

## Gating follows the publisher, not the model

A detail that breaks automated pipelines, and it splits cleanly by organisation. Of the 19 repositories we checked, 13 are gated: **every AI4Bharat and BharatGen repository**, and **none of Sarvam's or Krutrim's**. [1]

Hugging Face's documentation explains what gating means: "users must submit an access request to access the model files, which shares their Hugging Face information (username and email address) with the model authors unless the authors opted out of collecting it". With automatic approval — the `auto` setting every one of these uses — "any user can access your model once they've shared their personal information with you". [10]

So `auto` is not a wait; it is a form. But an anonymous `git clone` or unauthenticated CI job still gets HTTP 401, and your contact details go to the authors. India's two most-downloaded models of all time are both in this group.

## What the benchmark evidence can and cannot settle

If you want a capability ranking, the honest answer is that the public evidence is thinner than it looks, and a recent paper says so directly.

A structured assessment of India's foundation-model ecosystem, published on arXiv, compared Indian models against global frontier models across eight capability domains and proposed a "Benchmark Maturity Index" scoring each domain on "standardization, participation, independent verification". [11] Its findings:

> "Indian models achieve strong scores on established benchmarks such as MMLU and MATH-500. However, these are now widely regarded as saturated, and frontier developers no longer report them. Indian models participate far less frequently in newer, agentic, and domain-specialized evaluations, and participation is highly uneven across organizations. Sarvam AI reports the broadest coverage by a substantial margin." [11]

And the conclusion that should govern how anyone reads an Indian-model leaderboard:

> "Many apparent capability gaps cannot be distinguished, on available evidence, from evaluation-ecosystem gaps." [11]

In other words, a low score may mean a weaker model or merely that nobody ran the newer evaluation — and on published evidence you often cannot tell which. Run your own test on your own task, as [our guide to reading a model card](/article/how-to-read-an-ai-model-card/) argues.

## How to choose

- **Translating or transcribing Indian languages?** Start with AI4Bharat: MIT licence, deepest catalogue, heaviest real-world use. Budget for the gating step.
- **Need a general-purpose Indian LLM on clean commercial terms?** Sarvam's `sarvam-30b` and `sarvam-105b` are Apache-2.0 and ungated. Check `sarvam-translate` separately — it is GPL-3.0.
- **Building a product on embeddings?** Check the licence before the benchmark. Vyakyarth's terms are not permissive.
- **Working in Ayurveda, agriculture, finance or law?** BharatGen's domain models exist and nothing comparable does. Treat them as research artefacts: counts in the low hundreds mean few people have hit the bugs.

On where to run any of this, see [IndiaAI compute against commercial cloud prices](/trackers/gpu-prices/); on when to fine-tune rather than prompt, [fine-tuning versus RAG versus prompting](/article/fine-tuning-vs-rag-vs-prompting/).

## What we don't know yet

- **Exactly what period the `downloads` field covers.** On these repositories it differs from `downloadsAllTime` by four to thirty times, consistent with a rolling recent window. Hugging Face's download-stats page explains how downloads are counted but never states the period. [12] Its Publisher Analytics page offers organisations a toggle between "All Time" and "Last Month" views, which is the clearest indication that the shorter measure is a month. [14] We still label the column "recent" rather than putting a number of days on an API field the documentation does not label.
- **Who the downloaders are.** The documentation is explicit that every GET and HEAD request counts, that all files in a GGUF repository count, and that deduplicating users or excluding CI/CD traffic requires Publisher Analytics. [12] A heavily automated repository looks busier than a human-popular one.
- **Whether Krutrim's licence has since been revised.** We read version 1.0 as published on 28 November 2026.
- **Independent Indic benchmark results.** The arXiv assessment's central point is that these are missing or uneven. [11]

## FAQ

### Which is the best Indian open-source LLM?

On published evidence it cannot be answered cleanly: the arXiv assessment found Indian models participate unevenly in current evaluations, so apparent gaps may be evaluation gaps. [11] On licence clarity and scale, Sarvam's Apache-2.0 models are the straightforward choice for commercial work.

### Are Indian AI models free for commercial use?

It depends entirely on which one. AI4Bharat's MIT and Sarvam's and BharatGen's Apache-2.0 models are permissive. `sarvam-translate` is GPL-3.0, with copyleft obligations on distribution. Krutrim's models are under a custom licence that requires a separate agreement for commercial use as it defines that term, and bars competing uses outright. [3][5]

### Is the Krutrim licence open source?

Not by the Open Source Initiative's reckoning — the Krutrim Community License Agreement v1.0 does not appear on OSI's approved licence list, whereas MIT, Apache-2.0 and GPL-3.0 all do. [2] It contains field-of-use and non-compete restrictions that an OSI-approved licence would not.

### Why can't I download some of these models?

13 of the 19 we checked are gated, and the split follows the publisher: every AI4Bharat and BharatGen repository carries `gated: auto`, none of Sarvam's or Krutrim's do. You must be signed in and submit an access request, which shares your username and email with the authors; approval is automatic, but unauthenticated requests are rejected. [1][10]

### Why are translation models downloaded so much more than Indian chatbots?

On recent downloads they are, by roughly 75 to one; on lifetime totals the gap is nine to one and Sarvam's 30B chat model outranks every Indian embedding model. [1] The recent gap reflects a durable edge: frontier models are already adequate in major Indian languages, whereas translation, speech recognition and Indic embeddings are specialised jobs where a purpose-built 200M-parameter model beats a general one on cost and often quality. The chat models were downloaded heavily too, but in bursts around release rather than steadily since.

### Does a higher download count mean a better model?

No. It is a noisy usage signal: it counts automated and CI/CD traffic, does not deduplicate users, and counts every file in some repositories. [12] Treat it as evidence a model is embedded in working systems, not as a quality ranking.

## Sources

**Primary**

1. Hugging Face model API metadata for `sarvamai/*`, `krutrim-ai-labs/*`, `bharatgenai/*` and `ai4bharat/*` repositories (fields: `downloads`, `downloadsAllTime`, `likes`, `gated`, `cardData.license`, `safetensors.total`, `createdAt`; `downloadsAllTime` must be requested explicitly with `?expand[]=downloadsAllTime`). Read 7 December 2026. https://huggingface.co/api/models
2. Open Source Initiative, *Licenses*. Accessed 28 November 2026. https://opensource.org/licenses
3. Hugging Face model cards, front-matter licence declarations: `sarvamai/sarvam-translate` (`license: gpl-3.0`), `krutrim-ai-labs/Krutrim-2-instruct` (`license: other`, `license_name: krutrim-community-license-agreement-version-1.0`). Accessed 28 November 2026. https://huggingface.co/sarvamai/sarvam-translate
4. Krutrim AI Labs, *Vyakyarth: A Multilingual Sentence Embedding Model for Indic Languages*, model card. Accessed 28 November 2026. https://huggingface.co/krutrim-ai-labs/Vyakyarth
5. *Krutrim Community License Agreement Version 1.0*, LICENSE.md. Accessed 28 November 2026. https://huggingface.co/krutrim-ai-labs/Krutrim-2-instruct/raw/main/LICENSE.md
6. Press Information Bureau, *IIT Madras launches 'Nilekani Centre at AI4Bharat' to advance Indian language technology*, 28 July 2022. Accessed 28 November 2026. https://www.pib.gov.in/PressReleasePage.aspx?PRID=1845807
7. Press Information Bureau, *Dr. Jitendra Singh hails "BharatGen" as India's first sovereign multilingual and multimodal AI driven Large Language Model*, 25 November 2025. Accessed 28 November 2026. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2194204
8. Press Information Bureau, *Cyber-Physical Systems: Foundation for a Technology-Driven Future* (backgrounder), 31 August 2026. Accessed 28 November 2026. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2304858
9. Press Information Bureau, *Parliament Question: Launch of BharatGen*, 18 December 2024. Accessed 28 November 2026. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2085534
10. Hugging Face, *Gated models* (Hub documentation). Accessed 28 November 2026. https://huggingface.co/docs/hub/models-gated
11. Agarwal and Jain, *Benchmark-Based Comparative Assessment of Publicly Benchmarked Indian Foundation Models: A Capability and Evaluation-Maturity Framework*, arXiv:2608.11891. Accessed 28 November 2026. https://arxiv.org/abs/2608.11891
12. Hugging Face, *Models Download Stats* (Hub documentation) — how downloads are counted, the GGUF rule, and what Publisher Analytics adds. Re-read 7 December 2026. https://huggingface.co/docs/hub/models-download-stats
13. Press Information Bureau, *Sarvam AI: Powering a Made-in-India AI Revolution*, 21 February 2026. Accessed 28 November 2026. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2231169
14. Hugging Face, *Publisher Analytics* (Hub documentation) — "Toggle between “All Time” and “Last Month” views". Accessed 7 December 2026. https://huggingface.co/docs/hub/publisher-analytics

## Methodology note

Research and drafting for this comparison were AI-assisted, and every figure was read from Hugging Face's model API and cards on 28 November 2026 rather than from any aggregator or press summary. Licence characterisations come from the licence texts and the cards' front-matter fields; the Krutrim clauses are quoted from LICENSE.md in the `Krutrim-2-instruct` repository. Where that licence's own definitions leave small-scale commercial use ambiguous, we say so rather than resolving it — this is not legal advice. Download counts are the platform's reported repository counts, presented with the caveats Hugging Face documents, including that the page we read does not state the period covered; they are not a like-for-like usage comparison. Funding figures, consortium membership and the IndiaAI Mission selection are quoted from the Press Information Bureau releases cited, using the ₹1,293 crore figure from the November 2025 release in preference to lower figures reported elsewhere. We benchmarked no model ourselves. See our [editorial policy](/editorial-policy/).

## Update

**10 December 2026.** The download counts in this comparison were not re-queried. They remain the Hugging Face API snapshot read on 7 December 2026, including the distinction between the recent `downloads` window and `downloadsAllTime`. Licences were not re-read today. The headline and description were tightened. [1]

**11 December 2026.** Re-read the Krutrim Community License Agreement v1.0 in full. Its definition of "Commercial Use" carries a threshold — commercial use "where more than 1 million monthly active users of the Licensee use the Software" — which the takeaway and the licence section previously omitted. Both now carry it, and the small-scale ambiguity the methodology note flags is resolved by the licence's own definition rather than left open. The competing-use restriction is unchanged.
