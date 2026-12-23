---
title: "Gemini 4 Carbon: Now Open to Developers. What Its Cyber Benchmarks Really Show"
seoTitle: "Gemini 4 Carbon: Access, Benchmarks and What’s Missing"
description: "Google opened Gemini 4 Carbon to all paying developers on 10 November, 13 days after a defenders-first launch. What it costs now, and who ran each benchmark."
category: "models"
tags: ["Google DeepMind","Gemini","Cybersecurity","Benchmarks"]
takeaways: ["Google DeepMind announced Gemini 4 Carbon on 28 October as a frontier model for cybersecurity and long-horizon work.","It started with a small group of cyber defenders. Google made it generally available to paying developers on 10 November, and there is no free tier.","The headline security scores come from different places—some self-computed by Google, others from public leaderboards—so they are not one comparable score."]
date: "2026-11-05T07:30:00Z"
updated: "2026-12-23"
reviewer: "Aman Mishra"
reviewedAt: "2026-11-18"
image: "/images/articles/gated-frontier-models-gemini-4-carbon/hero-1200x675.webp"
imageAlt: "Gemini 4 Carbon: Who Gets Google’s Cyber Model First, and What Its Benchmarks Really Show"
---
## The bottom line

Google DeepMind announced Gemini 4 Carbon on 28 October as a frontier model for cybersecurity and long-horizon work. A subset of cyber defenders got it first. Thirteen days later, on 10 November, Google made it generally available through the Gemini API, on the paid tier only. [10][11] It now costs $4 per million input tokens and $20 per million output tokens. [11] Google has published a Carbon evaluation-methodology page, so this is not a case where every claim is undocumented. But the headline security scores have different origins: Google self-computed SEC-bench Pro and ExploitGym; CWE-bench uses a public leaderboard evaluated by Collinear AI; Artificial Analysis separately reports its Intelligence Index score. Readers should assess each result by its method, access and source—not treat the figures as one comparable safety score.

## Key facts at a glance

- Google announced Carbon on 28 October, about two weeks after Gemini 4 Argon’s release. [1]
- Google describes Carbon as aimed at cybersecurity defense and long-horizon capabilities. That is the company’s positioning, not an independent capability verdict. [1]
- Initial access is for a subset of cyber defenders; Google planned to add trusted partners through Fairwind, then offer it more widely “as soon as possible.” [1] General availability on the Gemini API followed on 10 November. [10]
- Google reports 88.2% on SEC-bench Pro, 54.8% on ExploitGym and 71.0% on CWE-bench. These are different tests with different provenance. [1][2]
- Google’s methodology page says it self-computed SEC-bench Pro and ExploitGym; CWE-bench results come from the public leaderboard evaluated across models by Collinear AI. [2]
- Artificial Analysis reports a score of 59 on its Intelligence Index v5. That third-party index is not one of Google’s specialized cybersecurity benchmarks. [3]
- The current Fairwind page documents controls for Gemini 4 Argon. Its partner count and access requirements should not be assumed to describe Carbon’s specific admission terms. [4]
- Google’s official Gemini page links an Argon Safety & Security Report; a Carbon evaluation-methodology page is public, but no Carbon-specific model card or safety report was located in official pages checked on 31 October. [2][5][6]
- Gemini 4 Argon is deprecated. Since 15 December, requests to it from existing projects go to Carbon at Carbon’s rates, and new projects cannot call it. [10]

## How access opened up

<img src="/images/articles/gated-frontier-models-gemini-4-carbon/access-ladder.svg" alt="Google's stated access sequence for Gemini 4 Carbon: a subset of cyber defenders first, then trusted Fairwind partners, then developers, businesses and consumers. The Gemini API opened to paying developers on 10 November." loading="lazy" decoding="async" width="1200" height="675" />

<details><summary>View data</summary>

| Stage | Google's stated audience | Timing in the 28 October announcement |
|---|---|---|
| 1 | A subset of cyber defenders | Starting the week of the announcement |
| 2 | Additional trusted partners through Fairwind | Gradual expansion; no dated schedule |
| 3 | Developers, businesses and consumers through product surfaces | “As soon as possible”. The Gemini API opened to paying developers on 10 November. [10] |

Source: Google DeepMind announcement. The announcement does not publish Carbon-specific application criteria or a general availability date. [1]
</details>

At launch, Google said it was taking part in the U.S. government’s voluntary pre-release testing process, would begin with a subset of cyber defenders, and would expand through trusted partners before product access. [1] The restricted stage was short: general availability on the Gemini API came 13 days later. [10]

“Fairwind” also needs careful attribution. Google’s Fairwind page currently says that the program works with more than 650 partners and describes background checks, phishing-resistant multifactor authentication, access controls, and limits on redistribution. But the page describes access to Gemini 4 Argon and its use in internal cybersecurity, incident response or penetration-testing teams. It is evidence about the program’s published Argon terms—not proof that the same exact conditions already govern Carbon. [4]

The announcement did not publish an application checklist or a list of the first partners. It said Google would gather feedback and work on guardrails before opening access more widely. [1] Google’s changelog entry for general availability does not say what changed in those guardrails. [10]

## The scores are not one leaderboard

<img src="/images/articles/gated-frontier-models-gemini-4-carbon/benchmark-provenance.svg" alt="Four Gemini 4 Carbon figures with source labels: SEC-bench Pro 88.2 and ExploitGym 54.8 are Google-computed, CWE-bench 71.0 comes from a Collinear AI evaluation, and Artificial Analysis Intelligence Index v5 is 59." loading="lazy" decoding="async" width="1200" height="675" />

<details><summary>View data</summary>

| Reported result | Figure | Provenance disclosed in checked sources |
|---|---:|---|
| SEC-bench Pro | 88.2% | Google says it self-computed the result using the open-source setup. |
| ExploitGym | 54.8% | Google says it self-computed the result using the open-source setup. |
| CWE-bench v1 | 71.0% | Google says results are from the public leaderboard evaluated across models by Collinear AI. |
| Artificial Analysis Intelligence Index v5 | 59 | Artificial Analysis reports its own score; this is a general capability index, not a security benchmark. |

Do not compare these percentages as if they shared a test, task set or scoring method. The 59 is an index score, not a percentage.
</details>

Google’s launch post describes the external cybersecurity evaluations as run “without guardrails.” Its detailed methodology adds important distinctions. SEC-bench Pro was self-computed by Google on a 183-task JavaScript-engine split, using three independent attempts per task and the Antigravity harness. ExploitGym was also self-computed; the page describes a single attempt per task, no internet access and mitigations off, with default and extended timeouts. These settings are part of the reported evaluation—not a general description of how Carbon is deployed to users. [1][2]

CWE-bench has a different origin. Google says its score comes from the public leaderboard, where Collinear AI evaluated the models. That is outside evaluation, not the same kind of Google-run result as SEC-bench Pro or ExploitGym. Artificial Analysis offers another external reference: it reports a 59 on its Intelligence Index v5. The index covers broader model capabilities and cannot validate the specialized security scores. [2][3]

The article should not say “no outside lab has tested Carbon.” That would overstate the case. A public third-party index score exists, and the CWE-bench result is described as an evaluation by Collinear AI. The narrower question is whether outsiders can reproduce each particular security result under the same conditions, with access to the same model version, settings and task data. The pages checked do not establish independent reproduction of Google’s self-computed SEC-bench Pro and ExploitGym figures. [2][3]

## What a benchmark means when access is limited

A benchmark number is conditional on its test set, scoring rule, model version, prompt or harness, tools, time limit, attempts and safety settings. “88.2%” does not tell a reader what counts as a success until those details are known. Google’s methodology page supplies more information than a launch headline alone, including which results are self-computed and which draw on third-party evaluations. That transparency helps readers ask sharper questions, but does not turn all reported figures into independently reproduced results. [1][2]

The no-guardrails disclosure also needs a boundary. It identifies the setup used for the external cybersecurity evaluations. It does not establish that consumer-facing Carbon will be released without safeguards, or that the model’s runtime policy is absent. Google’s launch post says it is iterating on guardrails during the staged rollout. A benchmark condition and a product deployment condition are separate facts. [1][2]

Use this checklist when a vendor publishes a capability score:

1. **Name the exact model and version.** Does the benchmark page identify the tested model, settings and evaluation date?
2. **Check who ran it.** Is the result computed by the vendor, a benchmark maintainer, an external evaluator, or a leaderboard that aggregates submissions?
3. **Inspect the task set and scoring rule.** What is the denominator? What qualifies as a pass? Are results averaged across attempts?
4. **Record the conditions.** Note tools, access to the internet, mitigations or guardrails, timeout, reasoning settings and whether test-time compute is limited.
5. **Check comparison fairness.** Were competing models tested on the same tasks, versions, harnesses and dates, or copied from separate reports?
6. **Look for replication.** Can another lab access the model and reproduce the same result? If not, distinguish a published method from a reproduced result.
7. **Keep the claim narrow.** A benchmark result supports performance on that task under those conditions—not overall security, safety or real-world operational success.

The checklist is a reporting method, not a claim that any single benchmark is useless. Tests can provide valuable evidence. They become misleading when a precise number is detached from its measurement design or treated as a complete account of a system.

NIST’s Generative AI Profile is a risk-management reference, not a benchmark or an evaluation of Carbon. Its role here is to reinforce that capability measurements sit within a broader process of identifying and managing risks; it cannot validate any of the figures above. [9]

## Access approaches: related controls, different jobs

<img src="/images/articles/gated-frontier-models-gemini-4-carbon/access-matrix.svg" alt="Comparison matrix separating Carbon's staged product access, Fairwind's documented Argon controls, and OpenAI's offline training environment as different types of control." loading="lazy" decoding="async" width="1200" height="675" />

<details><summary>View data</summary>

| Example | What is controlled | What the public source says | Boundary |
|---|---|---|---|
| Gemini 4 Carbon | External access to a frontier model | Selected cyber defenders first, then trusted partners, then general availability on the paid Gemini API from 10 November. [1][10] | The vetting used for the first group was not published. |
| Fairwind / Gemini 4 Argon | Partner access and use | Google documents due diligence, phishing-resistant MFA, internal security-team limits and non-redistribution. [4] | The page names Argon; do not transfer its exact requirements to Carbon without confirmation. |
| OpenAI frontier training environment | Isolation of model training infrastructure | OpenAI says it paused training after a DNS resolver misconfiguration, resumed in an offline environment and describes the containment measures. [7] | Training-environment isolation is not a public model access program. |

</details>

Access restriction and training containment solve different problems. Fairwind controls which organizations and teams can use a model under specified terms. OpenAI’s October account concerns the environment used to train frontier models after an infrastructure misconfiguration; OpenAI said it resumed training offline. Neither type of control proves a model’s benchmark claims, and an offline training setup does not tell a user who can access a released model. [4][7]

This distinction matters for organizations making a procurement or security decision. Ask separately: who can access the model; what controls apply to that access; what system documentation is public; and who can test the model independently? A vendor may answer one question clearly while leaving another open. For Carbon, access and price are now clear, and the benchmark methods are published. How the first partners were chosen is not. [1][2][4][10]

## A timeline: Argon, then Carbon

<img src="/images/articles/gated-frontier-models-gemini-4-carbon/argon-carbon-timeline.svg" alt="Gemini 4 Argon was announced in mid-October 2026, followed about two weeks later by the 28 October Gemini 4 Carbon announcement. Carbon became generally available on 10 November." loading="lazy" decoding="async" width="1200" height="675" />

<details><summary>View data</summary>

| Date | Event |
|---|---|
| 13 October 2026 | Gemini 4 Argon reached developers, according to the official Google launch chronology. [8] |
| 28 October 2026 | Google announced Gemini 4 Carbon and staged access. [1] |
| 31 October 2026 | Our official-page check found a Carbon evaluation-methodology page, an Argon model card and Argon safety report, but no Carbon model card or Carbon-specific safety report. [2][5][6] |
| 10 November 2026 | Carbon became generally available on the Gemini API. [10] |
| 30 November 2026 | Introductory pricing ended. [10] |
| 15 December 2026 | Requests to Gemini 4 Argon began routing to Carbon. [10] |

</details>

Google’s Carbon page now has a public evaluation-methodology document. The checked Gemini model page links to a Gemini 4 Argon model card and a Gemini 4 Argon Safety & Security Report. A direct Carbon model-card URL checked on 31 October returned 404; that response is a point-in-time check, not proof that a page will not be published later. The precise statement is that no Carbon-specific model card or safety report was found on the official pages we checked at the time of writing. [2][5][6]

Carbon launched on the API at an introductory $2 per million input tokens and $10 per million output tokens. That ended on 30 November, and both rates doubled to $4 and $20. [10][11] Thinking tokens are billed as output, and Google says Carbon can spend more of them on complex tasks than Argon did, so the bill per request can rise too. [10][11]

## What the record supports—and what it does not

| Claim | Evidence | Assessment |
|---|---|---|
| Google announced Carbon and staged access on 28 October. | Google DeepMind announcement. [1] | Supported as a vendor announcement. |
| Carbon is broadly available to developers. | Google’s changelog lists it as generally available from 10 November, paid tier only. [10][11] | Supported since 10 November. It was not true at launch. |
| Google reports 88.2% SEC-bench Pro, 54.8% ExploitGym and 71.0% CWE-bench. | Launch post and evaluation page. [1][2] | Supported as reported figures; provenance differs by benchmark. |
| No one outside Google has evaluated Carbon. | Artificial Analysis publishes an Index v5 result; Collinear AI evaluated CWE-bench across models. [2][3] | Not supported. |
| The 59 Artificial Analysis score confirms Google’s security results. | It is a general capability index, separate from SEC-bench Pro, ExploitGym and CWE-bench. [2][3] | Not supported. |
| Fairwind’s 650+ partner count and published Argon terms apply unchanged to Carbon. | The checked Fairwind page describes Argon access. [4] | Not established for Carbon. |
| Carbon has no public documentation. | Google’s Carbon evaluation-methodology page is public. [2] | Too broad. The precise gap is the lack of a Carbon-specific model card or safety report located in this check. |

## What this means for…

**Security teams:** You can now test Carbon yourself. Record the exact version, test settings and data handling terms. Do not treat Google’s reported score as a substitute for an evaluation against your own defensive tasks and policies.

**Startups that depend on APIs:** Budget with the current rates, not the launch price. If your code still calls `gemini-4-argon`, it is already being answered by Carbon, so check your output token spend and timeouts. Our explainer covers [how Google reroutes older models](/article/gemini-silent-model-reroutes/), and the [token cost calculator](/tools/token-cost-calculator/) has Carbon’s current price.

**Regulators and evaluators:** Separate capability claims from access rules and safety documentation. A published evaluation method helps scrutiny; independent replication requires suitable access, stable versions and enough task detail to reproduce outcomes. The Carbon case shows why a general index, a public leaderboard and a vendor-run benchmark should be reported as different evidence.

**Researchers and benchmark maintainers:** Record when a vendor uses a public leaderboard, a self-computed harness or an external index. Preserve version, evaluator and settings metadata so future comparisons do not silently combine unlike runs.

## What we don’t know yet

1. Which organizations were in Carbon’s first defender group, and how were they vetted?
2. What changed in Carbon’s guardrails between the restricted launch and general availability?
3. Will Google publish a Carbon-specific model card or Safety & Security Report, and how will it describe safety evaluations?
4. Can independent researchers reproduce the SEC-bench Pro and ExploitGym results with the same model version and test conditions?
5. How do real defensive deployments perform after accounting for false positives, human review, patch quality and operational constraints?

## What to watch next

- **If Google updates Fairwind materials:** check whether the page names Carbon and states Carbon-specific participant, authentication and redistribution requirements.
- **If a Carbon safety report or model card appears:** compare the documented safety scope with the existing evaluation-methodology page; do not substitute one document for the other.
- **If a new benchmark result is reported:** identify who ran it and whether its method is independent, public or vendor-computed.
- **If independent teams publish security tests:** Carbon is now open enough for outsiders to repeat some of Google’s results.

## FAQ

### Is Gemini 4 Carbon available to everyone?
It is available to any developer on the paid tier of the Gemini API, since 10 November 2026. There is no free tier. At launch on 28 October it was limited to a subset of cyber defenders. [1][10][11]

### How much does Gemini 4 Carbon cost?
The standard rate is $4 per million input tokens and $20 per million output tokens, including thinking tokens. The introductory rate of $2 and $10 ended on 30 November 2026. [10][11]

### Are Google’s cybersecurity benchmark results independently verified?
Not all in the same way. Google says it self-computed the SEC-bench Pro and ExploitGym results. It says CWE-bench comes from the public leaderboard evaluated by Collinear AI. Artificial Analysis reports a separate general capability index score. These sources provide different kinds of evidence and do not establish identical independent reproduction for each benchmark.

### Does “without guardrails” mean Carbon will ship without safeguards?
No. Google says its external cybersecurity evaluations were run without guardrails, and at launch it said it was still working on guardrails. Evaluation conditions describe how a test was run; they do not by themselves establish the safeguards in a future product deployment.

### Does Fairwind’s published MFA requirement apply to Carbon?
The Fairwind page we checked describes controls for Gemini 4 Argon, including phishing-resistant MFA, background checks and restrictions on which teams may use the model. The Carbon announcement refers to staged Fairwind access but does not state that every Argon-specific condition already applies to Carbon. Using Carbon through the paid Gemini API is a separate route from the Fairwind program.

### Is the 59 Artificial Analysis score a cybersecurity score?
No. Artificial Analysis calls it an Intelligence Index v5 score, a broader capability measure. It is separate from SEC-bench Pro, ExploitGym and CWE-bench. It provides an external evaluation reference, but it cannot validate or replace the specialized cybersecurity results for those separate tasks.

## Sources

**Tier 1 — primary / independent evaluation**

1. Google DeepMind, *Gemini 4 Carbon: our next frontier model*, 28 October 2026. https://deepmind.google/blog/gemini-4-carbon-our-next-frontier-model
2. Google DeepMind, *Gemini 4 Carbon Model Evaluation: Approach, Methodology & Results*, October 2026. https://deepmind.google/models/evals-methodology/gemini-4-carbon
3. Artificial Analysis, *Gemini 4 Carbon is the new #1 on the Artificial Analysis Intelligence Index v5*, 28 October 2026. https://artificialanalysis.ai/articles/gemini-4-carbon-new-number-1
4. Google DeepMind, *Fairwind Program*, accessed 31 October 2026. https://deepmind.google/fairwind-program/
5. Google DeepMind, *Gemini 4 Argon — Model Card*, accessed 31 October 2026. https://deepmind.google/models/model-cards/gemini-4-argon
6. Google DeepMind, *Gemini 4 Argon Safety & Security Report*, October 2026. https://storage.googleapis.com/deepmind-media/gemini/gemini_4_safety_report.pdf
7. OpenAI, *Securing our frontier model training environment*, 23 October 2026. https://openai.com/index/securing-our-frontier-model-training-environment
8. Google DeepMind, *Introducing Gemini 4 Argon*, 13 October 2026. https://deepmind.google/blog/gemini-4-argon-our-next-era-of-frontier-intelligence
9. NIST, *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile*, July 2024. https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
10. Google, *Gemini API release notes*, entries for 10 November, 1 December and 15 December 2026, accessed 23 December 2026. https://aistudio.google.com/docs/changelog
11. Google, *Gemini API pricing*, Gemini Carbon section, accessed 23 December 2026. https://aistudio.google.com/docs/pricing

## Update

**23 December 2026.** This article was published on 5 November, when Carbon was limited to selected cyber defenders and had no wider release date. Google made it generally available on 10 November, and we did not update the page until now. We have corrected the access, price and Argon details throughout, and changed the headline to match. The benchmark analysis is unchanged.

## Methodology note

Research and drafting for this article were AI-assisted; the text was reviewed against the cited sources before publication. Google’s launch claims are attributed to Google. Benchmark provenance is separated by source: vendor-computed SEC-bench Pro and ExploitGym, Collinear AI’s evaluation of the CWE-bench public leaderboard, and Artificial Analysis’s own Index v5 result. The Fairwind page was checked for its current Argon scope and is not treated as proof of Carbon-specific access requirements. No commercial relationship with Google is reported by Global AI News.
