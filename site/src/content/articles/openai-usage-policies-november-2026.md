---
title: "OpenAI's New Usage Policies: What Changed on 20 November, and Who It Catches"
seoTitle: "OpenAI Usage Policies: What Changed on 20 Nov"
description: "OpenAI's 20 November 2026 rules reach anyone who supplies training data or labels, even if they never train a model. The competing-model ban itself is older."
category: "policy"
image: "/images/articles/openai-usage-policies-november-2026/hero.jpg"
imageAlt: "OpenAI's New Usage Policies: What Changed on 20 November, and Who It Catches"
tags: ["OpenAI", "Policy", "Distillation", "Compliance"]
date: "2026-12-08T07:30:00Z"
updated: "2026-12-10"
takeaways:
  - "OpenAI's usage policies took effect in a new version on 20 November 2026. The word \"train\" does not appear anywhere in the version they replaced."
  - "The ban on building a competing model is not new — it was already in the Terms of Use and the Services Agreement. What is new is how far down the supply chain it now reaches."
  - "The restrictions apply \"whether you perform the work yourself, for another party, or through someone acting on your behalf, even if you do not train the resulting model\" — which catches annotation and evaluation vendors."
  - "The old \"automation of high-stakes decisions\" became \"automation of high-stakes actions\", now defined to cover \"actions, decisions, transactions, submissions, and other steps\". That is aimed at agents."
  - "If you operate a gateway, router or reseller that gives third parties direct access to OpenAI models, you now need OpenAI's \"prior review and approval\"."
---
## The bottom line

OpenAI's usage policies took effect in a new version on **20 November 2026**. [1] Most coverage will describe it as a new ban on distillation. That is wrong, and the real change is more interesting.

**A prohibition on using OpenAI output to build a competing model already existed.** The consumer Terms of Use say plainly: "Use Output to develop models that compete with OpenAI." [4] The business Services Agreement says the same at more length. [3] Neither is new.

What changed is **who the rule binds and what counts as breaking it**. The prohibition used to attach to the party training the model. It now attaches to anyone supplying the ingredients — and it says so in terms that catch people who train nothing at all.

For a country with a large AI data-services industry, that is the sentence to read twice.

## Key changes at a glance

| Clause | Before (effective 29 Oct 2025) | Now (effective 20 Nov 2026) |
|---|---|---|
| Training on OpenAI output | No mention. The word "train" does not appear. [2] | A full section specifying prohibited "training material or signals" [1] |
| Who is bound | The party developing the model [3][4] | Also anyone supplying inputs, "even if you do not train the resulting model" [1] |
| High-stakes automation | "automation of high-stakes **decisions**... without human review" [2] | "high-stakes **actions**", defined to include "transactions, submissions, and other steps" [1] |
| Gateways and resellers | No mention of intermediaries [2] | "model-access intermediary" needs "prior review and approval" [1] |
| Review-and-approval gate | "national security or intelligence purposes" [2] | "national security, **law enforcement**, or intelligence purposes" [1] |
| Licensed advice | "provision of tailored advice that requires a license" [2] | "**building or offering AI tools** that provide others with tailored advice" [1] |
| Minors | Section "Keep minors safe" [2] | Renamed "Keep young people safe", restructured — **mostly not new** [1][2] |

We established the "before" column by reading the superseded version OpenAI still publishes at its revisions URL. [2]

## The rule that actually matters

Here is the new language in full, because paraphrase loses it:

> "You must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for models that are intended as alternatives to or substitutes for OpenAI models or services." [1]

Then it enumerates what that covers: [1]

- "Creating or preparing training data, training tasks, rubrics, or reinforcement-learning environments."
- "Providing feedback used in training, including labels, scores, rankings, preferences, rewards, or corrections."
- "Selecting, filtering, or validating training data, tasks, or trajectories."

Read that list as a description of a job, not a crime. Preparing rubrics, scoring outputs, ranking preferences, filtering trajectories — that is the day-to-day work of a data-annotation and model-evaluation vendor. The policy now names each activity individually.

And then the reach clause:

> "These restrictions apply whether you perform the work yourself, for another party, or through someone acting on your behalf, even if you do not train the resulting model. They also apply when outputs from product use or evaluation are later used or supplied for those training purposes." [1]

Three consequences follow. You can breach this without training anything. You can breach it on a client's instruction. And you can breach it retroactively, in the sense that output you generated for a legitimate evaluation becomes a breach if it is later supplied for training a substitute.

There is also a separate prohibition on trying to "extract protected reasoning through unauthorized access, reverse engineering, or circumvention of safeguards" — reasoning traces, named as their own protected category. [1]

## What is still allowed

The policy is explicit that ordinary work continues: "You may use OpenAI models for research, software development, model evaluation and benchmarking, and product development, within these boundaries." [1]

It also preserves contractual carve-outs: "These restrictions do not prohibit uses expressly permitted by your applicable Agreement with OpenAI, including any Permitted Exception under the Services Agreement." [1]

That matters, because the Permitted Exception is narrower than most people assume. The Services Agreement defines it as using Output to: [3]

> "(a) develop artificial intelligence models primarily intended to categorize, classify, or organize data (e.g., embeddings or classifiers), if these models are not distributed or made commercially available to third parties; and (b) fine tune or customize models provided as part of OpenAI's fine-tuning or other Services set forth on the Pricing Page."

So building an internal classifier on OpenAI output is permitted — but only if you do not distribute it or make it commercially available. Fine-tuning is permitted for the models OpenAI itself offers for it, not for any model you like. Training a general-purpose model meant as an alternative is not. On where fine-tuning fits in the first place, see our guide to [fine-tuning versus RAG versus prompting](/article/fine-tuning-vs-rag-vs-prompting/).

## "Decisions" became "actions", which is about agents

The old policy prohibited "automation of high-stakes decisions in sensitive areas without human review". [2] The new one prohibits "automation of high-stakes **actions**", and defines the term: [1]

> "This includes actions, decisions, transactions, submissions, and other steps that materially affect a person's rights, safety, access to essential services, or other consequential interests"

One word, and the scope moves from *deciding* to *doing*. An agent that files a form, moves money or submits an application is now squarely covered even where no decision is automated. The sensitive areas named include "financial activities and credit", insurance, "essential government services", housing, employment, legal, medical and migration. [1]

For Indian builders that list maps almost exactly onto the sectors where agent demos are most common: lending and credit decisioning, insurance onboarding, and government-service workflows. If an agent completes a submission in any of them, "human review" is not a nice-to-have under this policy.

## Gateways, routers and resellers need approval now

A short clause with real consequences: [1]

> "If you operate a model-access intermediary platform or other service that enables third parties to directly access OpenAI models, you must obtain our prior review and approval. This requirement does not apply solely because an application integrates OpenAI models to power its features or functionality."

The second sentence is the dividing line. Embedding GPT in your product is fine. Operating something whose purpose is to hand third parties direct access to the models — an AI gateway, a model router, a reseller, a proxy — requires approval before you operate it. There was no equivalent in the previous version. [2]

## Is OpenAI unusual here? No

Worth checking rather than assuming, because "OpenAI cracks down" is the easy story. Anthropic's commercial terms already carry a shorter version of all of this: [5]

> "Customer may not and must not attempt to (a) access the Services to build a competing product or service, including to train competing AI models or resell the Services except as expressly approved by Anthropic; (b) reverse engineer or duplicate the Services; or (c) support any third party's attempt at any of the conduct restricted in this sentence."

Clause (c) — "support any third party's attempt" — is the same supply-chain reach OpenAI has now spelled out at length. And Anthropic's usage policy separately prohibits using "outputs to train an AI model (e.g., 'model scraping' or 'model distillation') without prior authorization", and reselling, proxying "or otherwise provide access to Claude through unauthorized means, including services that route requests through consumer subscriptions". [6]

So this is convergence, not an outlier. Anthropic got there in one compact clause; OpenAI has arrived with a far more specific enumeration of what counts. The practical difference is that OpenAI's version is much harder to argue your way around, because it names the artefacts — rubrics, rewards, trajectories — rather than the intent.

Both companies also gate capability behind approval elsewhere, a pattern we covered in [why you now have to apply to use AI for security work](/article/ai-cyber-access-tiers-cvp-daybreak/).

## What this means for Indian teams

**If you do outsourced AI data work**, read the enumeration against your statements of work. Preparing rubrics, writing RL environments, producing preference rankings or filtering trajectories using OpenAI output, for a client building a substitute model, is now explicitly covered — and the policy says it applies even though you train nothing and even though the client instructed you. The question to put to a client is no longer "are we training a model?" but "what is the model this data is for intended to substitute for?"

**If you run a gateway or reseller**, you need approval, not a disclaimer.

**If you ship agents in finance, insurance or government services**, the "actions" wording means your human-review design is now a policy requirement, not just good practice.

**If you were planning to distil your way to an Indian model**, the honest alternative is open weights with licences that permit it — which is a real option, with real licence traps of its own, as we found when we mapped [India's open AI models](/article/indian-open-ai-models-compared/).

## What we don't know yet

- **How "intended as alternatives to or substitutes for" will be read.** A model that competes in one narrow task is not obviously a substitute for OpenAI's services. The policy does not define the term, and that ambiguity sits at the centre of the rule.
- **How approval for intermediaries works.** The policy states the requirement but names no form, criteria or timeline. We found no published process.
- **Whether enforcement reaches vendors directly.** The policy binds those who accept it. A subcontractor with no OpenAI account is bound by its own contracts, not by this document — the exposure runs through the client relationship.
- **Whether the Terms of Use will be updated to match.** The consumer Terms still carry only the one-line version. [4]

## FAQ

### Did OpenAI just ban distillation?

No. A prohibition on using Output to develop competing models was already in both the Terms of Use and the Services Agreement. [3][4] The 20 November usage policies expand how it is specified and extend it to parties who supply training inputs without training a model. [1]

### Can I still fine-tune a model on OpenAI outputs?

The Services Agreement's Permitted Exception covers fine-tuning or customising "models provided as part of OpenAI's fine-tuning or other Services set forth on the Pricing Page". [3] Using OpenAI output to train a non-OpenAI model intended as a substitute is what the policy targets. [1]

### Can I build an internal classifier using OpenAI output?

The Permitted Exception covers models "primarily intended to categorize, classify, or organize data (e.g., embeddings or classifiers)" — but only "if these models are not distributed or made commercially available to third parties". [3] Distribute it and you leave the exception.

### I only label data for clients. Does this apply to me?

If you use OpenAI models or outputs to produce training material or signals for a substitute model, the policy says yes — the restrictions apply "whether you perform the work yourself, for another party, or through someone acting on your behalf, even if you do not train the resulting model". [1] Whether you are contractually bound depends on your own agreement with OpenAI.

### Does my app need approval now?

Only if it is a model-access intermediary. The policy says the requirement "does not apply solely because an application integrates OpenAI models to power its features or functionality". [1] Gateways, routers, proxies and resellers need approval; ordinary products built on the API do not.

### Were the child-safety rules newly added?

Mostly no, and this is easy to get wrong. The previous version already had a section called "Keep minors safe" prohibiting CSAM, grooming, age-inappropriate exposure, body shaming, dangerous challenges and underaged roleplay. [2] The new version renames it "Keep young people safe", splits it into child-abuse and teen sub-sections and adds items such as sextortion. [1] It is a restructure with additions, not a new protection regime.

## Sources

**Primary**

1. OpenAI, *Usage policies*, effective 20 November 2026 (including the 2026-10-21 changelog entry). Accessed 29 November 2026; re-verified 8 December 2026 and 10 December 2026. https://openai.com/policies/usage-policies/
2. OpenAI, *Usage policies* — superseded version, effective 29 October 2025, used for the before/after comparison. Accessed 29 November 2026; re-verified 8 December 2026. https://openai.com/policies/usage-policies/revisions/2025-10-29/
3. OpenAI, *OpenAI Services Agreement*, including the definition of "Permitted Exception". Accessed 29 November 2026; re-verified 8 December 2026. https://openai.com/policies/services-agreement/
4. OpenAI, *Terms of use*. Accessed 29 November 2026; re-verified 8 December 2026. https://openai.com/policies/row-terms-of-use/
5. Anthropic, *Commercial Terms of Service*, clause D.4 Use Restrictions. Accessed 29 November 2026; re-verified 8 December 2026. https://www.anthropic.com/legal/commercial-terms
6. Anthropic, *Usage Policy*. Accessed 29 November 2026; re-verified 8 December 2026. https://www.anthropic.com/legal/aup

## Methodology note

Research and drafting for this article were AI-assisted, and every quoted clause was read on 29 November 2026 from the policy documents themselves, not from secondary coverage. The before/after comparison is the core of the piece and was done by fetching the superseded 29 October 2025 usage policies that OpenAI still publishes at its revisions URL, then comparing section headings and clause wording directly; the claim that the word "train" is absent from that version is the result of searching its full text. Because the subject of the article is one company's own policy, most sources are that company's documents — this is deliberate, and the Anthropic terms are included so the comparison does not rest on OpenAI's framing alone. We checked OpenAI's Terms of Use and Services Agreement specifically to test whether the competing-models prohibition was new, found that it was not, and corrected our framing accordingly rather than reporting it as a new ban. Nothing here is legal advice; where the policy's own wording is ambiguous, notably "intended as alternatives to or substitutes for", we say so instead of resolving it. See our [editorial policy](/editorial-policy/).

## Update

**10 December 2026.** Re-read the live usage-policies page. It is still headed “Effective: November 20, 2026”, and the training, high-stakes-actions and model-access-intermediary sentences quoted above are still on that page. The superseded 29 October 2025 text, the services agreement, the terms of use and Anthropic’s terms were not re-fetched today, so the before/after comparison is unchanged from the 8 December check. [1]
