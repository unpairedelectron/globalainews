---
title: "Anthropic Delayed Its Next Model Six Weeks, and Says Voluntary Isn't Enough"
seoTitle: "Anthropic's Frontier Pacing Plan Explained"
description: "Anthropic pushed its next pretraining run from November to January and moved 100+ staff off capabilities. Its CEO wants the law to make everyone wait 60 to 90 days."
category: "safety"
image: "/images/articles/anthropic-pacing-the-frontier-rsi-speed-limit/hero.jpg"
imageAlt: "Anthropic Delayed Its Next Model Six Weeks, and Says Voluntary Isn't Enough"
tags: ["Anthropic", "OpenAI", "AI policy", "Recursive self-improvement"]
date: "2026-12-11T07:30:00Z"
takeaways:
  - "Anthropic says it \"delayed the pretraining of our next model by at least six weeks, from November to January\" to improve model-weight security and alignment."
  - "It moved \"dozens\" of technical staff from capability teams to safety work and is \"now moving over 100 more\", indefinitely, including \"several of our most senior capabilities team leads\"."
  - "Its voluntary recursive self-improvement waiting period is 14 days. The legislation its CEO proposes would set it at 60 to 90 days, and he says so himself."
  - "The proposal would let government block not just model releases but internal training runs — a frontier lab asking for statutory power over its own R&D."
  - "OpenAI reached a similar destination in September by a different route: shared standards via AI safety institutes that would explicitly not be \"licenses, mandatory prerelease review, or approval requirements\"."
---
## The bottom line

Policy essays from AI labs are usually free. This one came with a bill attached.

In an essay published in November 2026, Anthropic's CEO Dario Amodei set out five principles he wants written into AI legislation — and then listed what his company has already done without being required to. The second part is what makes the first worth reading. [1]

Anthropic says it "delayed the pretraining of our next model by at least six weeks, from November to January, primarily in order to give us time to improve the security guarding its model weights and the quality of its alignment". It calls that "very substantial", and it is. [1]

It also reports moving "dozens of technical employees, primarily from RL, pretraining, and inference (the key capability teams) to alignment, security, monitoring, and safeguards projects for the indefinite future, and we are now moving over 100 more" — a shift that "constitutes a substantial fraction of those teams and includes several of our most senior capabilities team leads". [1]

Then the number that frames everything. The waiting period Anthropic has actually adopted before a new frontier model may be used to build the next one is **14 days**. The waiting period the essay proposes for law is **60 to 90 days**. Amodei names the gap himself: "This is much shorter than the 60+ day period I refer to above." [1]

## What Anthropic has actually done

Separating the commitments from the proposals, because the essay itself is careful to: "most of these steps are experiments or individual actions rather than permanent commitments". [1]

| Action | Status as stated |
|---|---|
| Pretraining of next model delayed ≥6 weeks, November → January | Done [1] |
| "Dozens" of technical staff moved from capabilities to safety; "over 100 more" moving | Under way, "for the indefinite future" [1] |
| 14-day ban on using a new frontier model for capabilities research | Adopted "as an experiment" [1] |
| Paused general release of new frontier models, "pushing back some model launches", until misuse classifiers improve | Done [1] |
| Delayed full internal deployment of a frontier model | Done [1] |
| Risk assessments for internal training and internal deployment | Recently begun [1] |
| Embedded evaluators with employee-like access | Begun; Accenture partnership [1][2] |
| Highly restricted computing clusters, required for inference and training | Set up [1] |

Two honest qualifications, both Anthropic's own. The six-week delay applies to the frontier pretraining run, not to everything: "We have not paused smaller-scale internal R&D, which will allow us to make up some (but far from all) of the delay." [1] And on internal risk assessments, a footnote gives a competitor the credit: "OpenAI began doing this over the summer. We're very glad to join them." [1]

The embedded-evaluator work has a price tag. Anthropic's September announcement of its partnership with Accenture — led by Faculty, Accenture's specialist AI business, covering "evaluating and red-teaming models, conducting alignment assessments, and testing model safeguards" — says the two companies "each expect to invest at least $1 billion in building capacity in this area over the next five years". [2]

## The five things it wants in law

The proposals are more aggressive than the voluntary steps, which is the essay's whole argument: these "will only be effective in the long run if they are enforced by law on every frontier AI company". [1]

1. **Risk assessment requirements** extended inward. Not just commercially released models but "deployment and training of models within AI companies, since internal models can cause alignment incidents — or be stolen and misused — just as easily as externally released ones", required "each time they commence training or internal deployment of a new frontier model". [1]
2. **Mandatory government testing, with a power to block.** "The government should have the ability to block both commercial model releases and internal frontier training/deployments if they present an unacceptable risk to the public" — qualified by "a well-defined administrative process to avoid arbitrary, secretive judgement calls". [1]
3. **Embedded evaluators with employee-like access**, required of all frontier companies, with the analogy named: "policymakers could take inspiration from bank supervision". [1]
4. **A speed limit to prevent full RSI.** A waiting period "set at perhaps 60 to 90 days initially, with discretion for a qualified agency … to increase it substantially", during which a significantly more capable model "cannot be used to enhance the capabilities of future frontier AI models". The essay calls it "a control rod that limits the speed of the AI automation loop". [1]
5. **Pacing the frontier**, by either capping compute for capabilities R&D or "blocking the training or deployment of models that reach certain capability thresholds without corresponding improvements in safety and security". He prefers the second, "because it more directly incentivizes making models safer". [1]

Point 2 is the one to sit with. A frontier lab is asking legislators for the power to stop its own internal training runs. That is not a familiar shape of corporate lobbying.

## RSI is a spectrum, not a switch

The essay's most useful conceptual move is to refuse the binary. Recursive self-improvement "is often treated as a binary when in fact it is a broad spectrum of activities" — from using models "to improve the efficiency of mathematical operations performed by our chips" and "to write code for filtering data", which labs have done "for years", to models that "autonomously build their successor, which in turn builds its successor, all without any human intervention and understanding". [1]

Only the far end — "full RSI" — is the target. Amodei says AI "isn't yet capable of this latter feat... but it may be capable of it in the near future, and I believe it would be dangerous and ill-advised for any AI company to do it". [1]

That framing matters because it makes the policy tractable. You cannot ban "AI improving AI" without banning ordinary engineering. A waiting period draws a line in time instead of in kind. The carve-out is scoped accordingly: the 14-day prohibition "only rules out capabilities work", with safety, security and alignment work free to proceed, and the essay concedes "these lines are not always sharp". [1]

We covered the capability-threshold side of this question in [OpenAI's High self-improvement threshold](/article/openai-high-self-improvement-threshold/).

## OpenAI got to a similar place by a different road

Worth setting out carefully, because the two positions are often flattened into "one lab wants rules, the other doesn't", and that is wrong.

OpenAI's public positions here predate Amodei's essay — these are September 2026 documents, not a reply to it. In them OpenAI says it is "Pushing for mandatory national AI safety requirements" and "Working with Congress" on them. [4] It commits to advocate "compatible international approaches to measuring capabilities, managing risk, preserving human control, and determining when and how development should slow or stop, even if that means slowing the advancement of model capabilities", and states plainly that "technical work inside individual labs will not be enough. We also need shared standards, including regarding when development should slow or stop." [4] It also records that its chief scientist, Jakub Pachocki, wrote that the rapid rise of machine intelligence, "including the potential of recursive self-improvement, calls for 'extreme caution.'" [4]

So both labs now say the frontier should be paced and that no lab can do it alone. The divergence is the instrument.

OpenAI's mechanism is a standards network built on "the emerging network of AI safety institutes", with a stated limit: "These technical standards would not be licenses, mandatory prerelease review, or approval requirements for AI models. National governments would decide whether and how to incorporate these standards into their own legal systems." [3]

Amodei's mechanism is a licensed, statutory gate with the power to stop a training run. [1]

Those are different answers to the same question: when the pacing decision arrives, who gets to say no? OpenAI's design keeps that with national legislatures and, in practice, with the companies. Anthropic's hands it to an agency.

## What this means for India

India is already inside OpenAI's proposed mechanism, by name. Its standards post lists AI safety institutes "already established in Australia, Canada, Germany, France, Kenya, Japan, Korea, Singapore, India, and the United Kingdom" as the network to "facilitate standard setting", focused on frontier models and on "benefit-risk management for automated AI research, including RSI". [3]

That is a concrete role, not a courtesy. If frontier standards are set through that network, Indian institutions are among the bodies setting them — which makes the capacity of India's institute a live question rather than an abstract one. It also sits oddly beside the domestic picture: as we found when mapping [India's open AI models](/article/indian-open-ai-models-compared/), the published evaluation evidence for Indian models is thin, and the arXiv assessment we quoted there could not distinguish capability gaps from evaluation gaps.

The practical read for Indian builders is narrower. Neither proposal touches a team fine-tuning open weights or building products on an API; both are aimed at the handful of companies training frontier models. What would reach you is the second-order effect: a 60-to-90-day statutory waiting period would slow the release cadence you plan around, and a government power to block internal deployments would make frontier model availability a regulatory variable rather than a purely commercial one.

## What we don't know yet

- **Whether 14 days becomes 60.** The essay calls the current period an experiment and promises to fold some steps into the Responsible Scaling Policy "over time", without committing to a figure or a date. [1]
- **What the delay actually cost.** Six weeks is stated; the competitive effect is not, and smaller-scale R&D continued. [1]
- **Who pays for embedded evaluators.** Anthropic is candid that "There are, as yet, no standards for what information embedded evaluators should have access to, or how they should report what they find. There is also no settled system for funding independent evaluation", and says funding "should come from pooled or government sources" long-term. [2]
- **Whether any of this becomes law.** These are proposals. Anthropic itself notes "we don't know when or if legislation will pass". [1]
- **Where other frontier labs stand.** We reviewed Anthropic's and OpenAI's published positions only, and make no claim about others.

## FAQ

### Did Anthropic really delay a model?

It says so: "we delayed the pretraining of our next model by at least six weeks, from November to January", to improve model-weight security and alignment quality. It adds that smaller-scale internal R&D was not paused, so some of the time can be made up. [1]

### What is the 14-day rule?

For the first 14 days after training a model that advances the capability frontier, Anthropic says it will not apply that model to research aimed at improving future models' capabilities. Safety, security and alignment work are excluded from the ban. It is described as an experiment. [1]

### Why propose 60 to 90 days but adopt 14?

The essay does not fully answer that, and it does not hide the gap — it states the voluntary period is "much shorter" than the proposed one. The implied logic is that unilateral costs are bearable only up to a point, which is the same argument for making the longer period a legal requirement on everyone. [1]

### Is this a call to pause AI?

No. The essay is explicit that pacing is not stopping, and frames the waiting period as "a control rod" on the automation loop rather than a halt. [1]

### Does OpenAI disagree?

Partly. OpenAI also pushes for mandatory national safety requirements and shared standards covering "when development should slow or stop". [4] But it says the technical standards it proposes "would not be licenses, mandatory prerelease review, or approval requirements", which is close to the opposite of Amodei's government power to block a training run. [1][3]

### Does any of this affect developers building on these APIs?

Not directly — both proposals target frontier model developers. The second-order effects would be release cadence and model availability, which is what a waiting period and a block power respectively change.

## Sources

**Primary**

1. Dario Amodei, *We Must Pace the Frontier, Part 2*, November 2026 — the five proposed legislative principles, the 60-to-90-day waiting-period proposal, and the section on voluntary actions including the six-week pretraining delay, the staff moves, the 14-day experiment and the footnoted qualifications. Accessed 2 December 2026; re-verified 11 December 2026. https://darioamodei.com/post/we-must-pace-the-frontier-part-2
2. Anthropic, *Partnering with Accenture on embedded evaluation*, 18 September 2026 — the embedded-evaluator partnership, the stated $1 billion each over five years, and the open questions on access standards and funding. Accessed 2 December 2026; re-verified 11 December 2026. https://www.anthropic.com/news/accenture-embedded-evaluation
3. OpenAI, *Building standards for the next phase of AI*, 21 September 2026 — the AI-safety-institute network including India, the RSI standards focus, and the statement that the standards "would not be licenses, mandatory prerelease review, or approval requirements". Accessed 2 December 2026; re-verified 11 December 2026. https://openai.com/index/building-standards-next-phase-ai/
4. OpenAI, *The AI policy window is open. We need to act.*, 9 September 2026 — the push for mandatory national requirements and the commitment on "when and how development should slow or stop". Accessed 2 December 2026; re-verified 11 December 2026. https://openai.com/index/ai-policy-window/

## Methodology note

Research and drafting for this article were AI-assisted, and every figure and quoted phrase was read on 2 December 2026 from the four documents above rather than from any aggregated digest. Two claims circulating in secondary coverage — a six-week pretraining delay and a move of more than 100 staff — were checked against the essay itself before use, and both are supported by it in those terms; we quote the essay's own numbers and include the qualifications it attaches, notably that smaller-scale R&D continued and that most steps are "experiments or individual actions rather than permanent commitments". We separate stated actions from legislative proposals throughout, because the essay does. The OpenAI documents are dated September 2026 and are therefore standing positions, not a response to a November essay; we say so rather than presenting them as a reply, and we set out OpenAI's support for mandatory national requirements alongside its limit on technical standards instead of reducing its position to opposition. See our [editorial policy](/editorial-policy/).
