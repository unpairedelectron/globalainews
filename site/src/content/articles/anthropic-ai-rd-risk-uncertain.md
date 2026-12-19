---
title: "Anthropic Moved Its Automated-AI-R&D Risk From \"Low\" to \"Uncertain\" and Delayed a Training Run"
seoTitle: "Anthropic: AI R&D Risk Now \"Uncertain\""
description: "A frontier lab says it crossed its own capability threshold, reclassified catastrophic risk from automated AI R&D, and pushed a pretraining run back six weeks. What the documents say."
category: "safety"
image: "/images/articles/anthropic-ai-rd-risk-uncertain/hero.jpg"
imageAlt: "Anthropic Moved Its Automated-AI-R&D Risk From \"Low\" to \"Uncertain\" and Delayed a Training Run"
tags: ["Anthropic", "AI safety", "Responsible Scaling", "Governance"]
date: "2026-12-27T07:30:00Z"
takeaways:
  - "On 10 December 2026 Anthropic reassessed catastrophic risk from automated AI R&D from \"low\" to \"uncertain\", which it defines as no longer confidently low while calling \"medium\" or \"high\" an overstatement."
  - "It says the central reason is security: no frontier developer currently has measures strong enough to stop the most sophisticated actors stealing model weights."
  - "It delayed its next frontier pretraining run by at least six weeks, from November 2026 to January 2027, and says it may delay further."
  - "It states plainly that AI R&D is not fully automated, but reports cases where a model produced an improvement end to end that was good enough to use in production."
  - "A new 14-day waiting period before using a frontier model for capabilities research is experimental and was not in effect for the deployments this update covers."
---
## The bottom line

On 10 December 2026 Anthropic published two updates to its August Risk Report. One concerns misalignment. The other concerns automated AI research and development — using AI models to help build their successors — and it is the one worth reading closely.

The company moved its assessment of catastrophic risk from that activity from "low" to **"uncertain"**, and it defined the word rather than leaving it to interpretation:

> "We now assess the risk to be 'uncertain,' by which we mean that we can no longer confidently say that the risk is low, although we think calling it 'medium' or 'high' would be an overstatement." [1]

Alongside it, the company says it has crossed a threshold in its own Responsible Scaling Policy, and that it has **delayed its next frontier pretraining run by at least six weeks**. [2]

Two things this is not. It is not a report of an incident — Anthropic says the alignment update in particular "is not based on any internal incident or specific observation about alignment-related behavior". [1] And it is not a claim that models now build models. The company is explicit: "We have not fully automated AI R&D—that is, we have not reached a stage where models successfully build their successors entirely from scratch." [1]

## What threshold, and what crossing it means

Anthropic's Responsible Scaling Policy defines capability thresholds that trigger obligations when reached. The one at issue is "Automated R&D in key domains", and the risk update says an internal model it calls **Model 7** crosses it. [2]

The policy's own gloss on what "doubling the rate of progress" means is concrete: it describes AI that would "compress two years of 2018 – 2024 AI progress into a single year". [3] The update is careful that this is not the same as doubling researcher productivity — "doubling inputs does not necessarily double the rate of progress" — and gives the arithmetic that a 3× improvement in algorithmic efficiency, a 9× effective scaleup, would need something like an **81× effective scaleup** to count as doubling the rate of progress. [2]

The measure Anthropic tracks for this is its **Anthropic Epoch Capabilities Index**, or AECI. The threshold "triggers if we observe or expect both of these values to be at least 2×". [2]

The "or expect" matters, and the company flags it: "we declared ourselves to have crossed the threshold before Model 7 had finished training, since our best estimate of the degree of acceleration at the time was already close to the RSP threshold and we expected Model 7's increased capabilities to accelerate progress further". [2] It adds that the call is "a complex judgment call", and that it "could have been reasonable to instead identify a slightly earlier or later model as the first model to cross" it. [2]

That is a declaration made on expectation, by the company whose policy it is, about its own unreleased model. Anthropic says so itself, which is the right way to publish it — but it is the sort of detail that disappears in summary.

## Why the risk rating moved, in the company's words

Not because the models misbehaved. Because of **security**.

> "A central reason for the change in our risk assessment is security. Although the steps we've been taking have improved the strength of our security … as we said in August, we don't think any frontier model developer currently has strong enough security measures to stop the most sophisticated, well-resourced threat actors from stealing model weights or other key assets." [1]

Read that twice. It is a claim about the whole industry, published by one of its members, and it is the stated reason a risk rating moved. The argument runs: if models meaningfully accelerate the work of building better models, then the value of stealing them rises, and nobody can currently stop a top-tier actor from doing so.

The one concrete capability claim is narrower than the headline but more interesting than a benchmark:

> "We have, however, started to see some cases where models develop an improvement on their own from start to finish that's good enough to be used directly in production." [1]

Not models designing successors. Models occasionally producing a usable improvement end to end.

## What the company says it is doing

The update lists mitigations. Three are specific enough to check later.

**Delaying the pretraining run.** "We have chosen to delay this training run by at least six weeks, from November 2026 to January 2027, primarily in order to allow time for us to strengthen the security measures protecting its model weights and to make general progress on alignment. We may extend this delay further if we are not satisfied with our progress by January." [2]

The scope is bounded, and the document says so: "We have not paused smaller-scale R&D, sub-frontier or experimental pretraining runs, or post-training of existing base models", and smaller-scale work "will permit us to make up some—though far from all—of the delay". [2]

**A waiting period before models are used on capabilities work.** "for the first 14 days after training each model that advances the frontier of capabilities, we will not apply that model to research aimed at improving the capabilities of future frontier AI models." Safety, security and alignment work are allowed in that window. [2]

The caveat is in the same paragraph and belongs with the policy: "(This policy was not in effect for the internal deployment of existing models described in this update and may be revised over time.)" [2] So it is experimental, forward-looking, and did not apply to Model 7.

**Restricted clusters.** Anthropic says it has "built highly restricted computing clusters designed to make model weights much harder to steal", that it now requires them for its most sensitive frontier models, and that "All Model 7 internal deployments now run within these clusters". [2]

## The other update, which got less attention

The same announcement carries an alignment reassessment, in the opposite direction from what the headline suggests: catastrophic risk from misalignment is **"low" but has increased** since August, when the evidence suggested "very low" and was rated "low" as a precaution. [1]

The stated reason is not behaviour but capability: Model 7 "is substantially more capable than the models covered by our August Risk Report, which makes it inherently harder than before to be confident in our assessments", and the new assessment "partly relies on subjective judgments". [1]

A lab saying its confidence has fallen because its models got harder to evaluate is a different kind of statement from a lab reporting a failure, and the two should not be collapsed. We made the same distinction reading [OpenAI's Skydive safety appendix](/article/openai-skydive-computer-use-safety/), where evaluation flag rates are not incident reports.

## What this means for everyone else

**It is self-assessment, and self-published.** Anthropic set the threshold, decided it was crossed, rated the risk and chose the mitigations. That is more than most labs publish, and it is still not independent verification. The update lists external evaluation among its mitigations, which is an acknowledgement of the same gap. [2]

**The security claim is the part that generalises.** Anthropic's position that it does not think "any frontier model developer currently has strong enough security measures" is not a statement about one company's models. If you are deciding how much to depend on frontier capability staying where it is, that sentence is the load-bearing one. [1]

**For teams in India and elsewhere building on these APIs**, nothing changes operationally today: this concerns internal models and internal R&D, not the deployed products. The reason to read it is forecasting — a frontier lab publicly slowing itself down for security reasons is information about the shape of the next year, not about this week's API.

## What we don't know

- **Whether the delay held.** The run was moved to January 2027 with a stated possibility of extension. At the time of writing that date is still in the future and we have seen no further announcement.
- **What Model 7 is.** It is an internal model. There is no model card, no benchmark table and no external access, so nothing about its capabilities can be independently checked.
- **How AECI is constructed.** The update devotes appendix sections to its methodology and its uncertainty. We have not audited it, and nobody outside Anthropic can.
- **Whether other labs assess this the same way.** We did not find comparable published assessments from other frontier developers, and we are not inferring their positions from silence.
- **What "uncertain" implies operationally.** The RSP ties obligations to thresholds; how a rating of "uncertain" rather than "low" changes day-to-day practice beyond the listed mitigations is not something we could establish from these documents.

## FAQ

### Did Anthropic say AI is now building AI?

No. The opposite: "We have not fully automated AI R&D—that is, we have not reached a stage where models successfully build their successors entirely from scratch." [1] It does report cases of a model producing a production-ready improvement end to end. [1]

### What does "uncertain" mean here?

Anthropic's own definition: no longer confidently low, while "medium" or "high" "would be an overstatement". [1]

### Why did the rating change if nothing went wrong?

Security, primarily — the company's position that no frontier developer can currently stop the most sophisticated actors from stealing model weights, which matters more as models get more useful for building models. [1]

### Is the pretraining pause a full stop on training?

No. It covers the next frontier base model. Smaller-scale R&D, sub-frontier and experimental pretraining, and post-training of existing base models all continue. [2]

### Does the 14-day waiting period apply to current models?

Not to the ones in this update. Anthropic calls it experimental and states it "was not in effect for the internal deployment of existing models described in this update". [2]

### Does any of this affect the Claude products I use?

Not directly. The documents concern internal models and internal research pacing, not the deployed API or apps.

## Sources

**Primary**

1. Anthropic, *Updating the alignment and AI R&D risk assessments from our August Risk Report*, 10 December 2026 — the "low" to "uncertain" reassessment and its definition, the security rationale including the statement about frontier developers generally, the "we have not fully automated AI R&D" sentence and the production-ready improvement observation, and the alignment reassessment from "very low" to "low" with its stated reason. Accessed 19 December 2026. https://www.anthropic.com/news/risk-report-updates
2. Anthropic, *AI R&D Risk Update: December 2026*, 10 December 2026 — the Model 7 threshold crossing and the "observe or expect" basis for declaring it, the AECI metric and the 2× trigger, the 81× effective-scaleup illustration, the six-week pretraining delay from November 2026 to January 2027 and its stated scope, the experimental 14-day waiting period with its caveat, and the restricted-cluster security measures. Accessed 19 December 2026. https://assets.claude.com/5138206ba4bff1f425c849a6198b806a4d962ad5.pdf
3. Anthropic, *Responsible Scaling Policy* — the capability-threshold framework and the policy's own gloss on the AI R&D threshold, including "compress two years of 2018 – 2024 AI progress into a single year". Accessed 19 December 2026. https://www.anthropic.com/rsp

## Methodology note

Research and drafting for this article were AI-assisted and checked against the cited sources. Every quotation was taken by literal string search from the documents as fetched on 19 December 2026 — the announcement post, the 16,000-word risk update PDF and the Responsible Scaling Policy page — and not from secondary coverage, which is how we found that the widely repeated paraphrase "can no longer confidently describe the risk as low" is Anthropic's own gloss on a one-word change from "low" to "uncertain", and that the same announcement carries a second, separate reassessment of misalignment risk that most summaries omit. Where the company attaches a limit to a claim we have carried the limit with it: that the threshold was declared on expectation before the model finished training, that the pretraining delay excludes smaller-scale and post-training work, and that the 14-day waiting period did not apply to the models this update covers. We have **no** independent access to Model 7, the AECI methodology or Anthropic's security arrangements, and nothing here verifies the company's assessments — it reports what a frontier developer has published about itself, which is a different thing and is treated as such throughout. This article concerns Anthropic, which also makes the assistant used in producing it; that is disclosed here rather than buried, and the article quotes the company's documents rather than characterising them. See our [editorial policy](/editorial-policy/).
