---
title: "Hosted API vs Open-Weight Models: How to Choose in 2026"
seoTitle: "Hosted API vs Open-Weight Models: How to Choose"
description: "Compare provider-hosted Gemini access with documented Gemma and Mistral open-weight deployment options."
category: "guides"
image: "/images/articles/hosted-vs-open-weight-models/hero.jpg"
imageAlt: "Hosted API vs Open-Weight Models: How to Choose in 2026"
tags: ["Comparison","Buyer’s guide"]
date: "2026-10-06"
updated: "2026-12-30"
takeaways: ["Hosted APIs and open weights distribute control and operating responsibilities differently.","Model-card context and parameter counts are not equivalent hardware or quality measurements.","Check the exact endpoint terms and the full application data path.","Compare cost per accepted task, including operations, utilization, review and recovery."]
type: "guide"
---
Hosted APIs and downloadable model weights shift control and operational work in different ways. This guide compares published access, terms and deployment responsibilities for Gemini 3.8 Flash, Gemma 4 and Mistral Small 4; it does not claim a model-quality winner.

> Criteria: access route, published specifications, service or license terms, hardware responsibility and data boundary. Sources re-checked 30 December 2026; verify current terms before deployment.

## At a glance

| Product | What the vendor documents | Limitation | Source |
|---|---|---|---|
| **Gemini 3.8 Flash API** | Provider-operated API. The model card documents text, image, audio and video input with a token context window of up to 1M, and a knowledge cutoff of March 2026. | API terms vary by service tier; the card does not establish a customer-managed model-weight deployment or an independent quality result. | [Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash) (Published 2026-09-02; re-checked 2026-11-17) |
| **Gemma 4** | Downloadable weights in four architectures across five published sizes, which Google names E2B, E4B, 12B, 31B and 26B A4B: 2B and 4B "effective parameter" small models for ultra-mobile, edge and browser use, a 31B dense model, a 12B "encoder free" unified model and a 26B mixture-of-experts model. Small models have a 128K context window; medium models support 256K. | Hardware fit and output quality depend on the exact artifact, quantization, runtime and workload; the overview is not an independent benchmark. | [Gemma 4 model overview](https://gemma.ai/models/gemma-4/) (Re-checked 2026-12-30; page date not stated) |
| **Mistral Small 4** | Mistral’s model card lists open weights under Apache 2.0, 119B total parameters, 6.5B active parameters, a 256K context window and pricing of $0.15 per million input tokens and $0.60 per million output tokens. The same table now also carries an approximate memory figure, headed "≈ GPU RAM at bf16 - fp4 (GB)", reading **238 – 60**: roughly 238 GB to hold the weights at bf16, falling to roughly 60 GB at fp4. | The card's memory figure is the vendor's own approximation for loading weights at two precisions, not a hardware-fit or performance test on your workload. Active parameter count remains unrelated to storage. | [Mistral Small 4 model card](https://docs.mistral.ai/models/model-cards/mistral-small-4-0-26-03) (Published 2026-03-16; re-checked 2026-12-30) |

## The control boundary is the first decision

A provider-hosted API lets the customer call a service without operating the model runtime. The provider controls the underlying serving infrastructure, while the customer still owns decisions about prompts, application permissions, data handling and the endpoint selected. With downloadable weights, an organization can choose more of the runtime and network boundary, but must plan for hardware, installation, patching, monitoring, capacity and incident response. Neither arrangement is automatically private or automatically suitable; the complete application path determines where user data travels.

“Open weight” describes access to model parameters under stated terms. It does not by itself mean the training data, training process or every safety evaluation is public. It also does not remove license obligations or prove that a particular derivative is suitable for commercial use. Conversely, a managed API does not automatically mean the customer has no meaningful controls; the contract and product configuration determine what can be set. Compare exact service and artifact identifiers instead of treating broad labels as legal or technical guarantees.

## Published specifications do not settle deployment fit

The three records publish different kinds of specifications. The Gemini card reports modalities and a large context allowance; Gemma documentation explains variants and quantization options; Mistral lists total and active parameter counts and a context limit. Those statements help an operator plan a test, but they do not establish equivalent performance or resource use. A context limit is not a promise that a full-context request will meet a desired latency or cost, and an active parameter count is not the size of the complete stored model.

Both open-weight vendors now say this in their own words, which is worth quoting because it is the single most common sizing error. Google's Gemma documentation, on the 26B mixture-of-experts model: "While it only activates 4 billion parameters per token during generation, all 26 billion parameters must be loaded into memory to maintain fast routing and inference speeds. This is why its baseline memory requirement is much closer to a dense 26B model than a 4B model." The same page warns that its memory estimates are "Base Weights Only" and "don't include the additional VRAM needed for supporting software or the context window", and that a larger context window "require[s] significantly more VRAM on top of the base model weights". Mistral's card, similarly, gives a memory range rather than a single figure — roughly 238 GB at bf16 against roughly 60 GB at fp4 for the same 119B model.

So an active-parameter count tells you about compute per token, not about what you have to buy. For open-weight models, memory needs depend on the artifact, precision, runtime overhead, context length, batch size and concurrency. Quantization can reduce storage or compute requirements but may affect output behavior, which must be measured for the task. For a hosted API, the provider abstracts hardware but billing, quotas, service regions and operational limits remain relevant. Do not compare downloadable weights with per-token API rates as if they were the same unit of cost.

## Terms must be checked at the endpoint

The captured Gemini API Additional Terms distinguish unpaid and paid service handling. The source says unpaid inputs and outputs may be used to improve products and may be processed by human reviewers; it instructs users not to submit sensitive, confidential or personal information. It describes different terms for paid services and a specific regional exception. This is a dated, service-specific source. It should not be generalized to Gemini consumer apps, other Google Cloud services, or the API terms in force after the capture date.

For an organization evaluating any hosted route, check the exact service tier, account, endpoint, region, retention settings, logging behavior and contract. For a self-hosted route, inspect the license for the actual weight file and dependencies, then map what the surrounding application sends to external services. Weights may stay on a controlled network while telemetry, retrieval, authentication or monitoring still crosses a boundary. Document each data flow rather than relying on the word “local.”

## Build a total-cost comparison around accepted work

A useful estimate includes more than API pricing or a hardware quote. For a hosted model, add input and output usage, cache behavior, retries, tools, storage, support and any regional or service-tier differences. For a self-hosted model, include hardware purchase or rental, power, utilization, engineering, patching, monitoring, spare capacity, upgrades and recovery. Count the human time spent reviewing and correcting outputs for both routes. A lower infrastructure bill can still be worse value if the workflow requires more failed attempts or costly rework.

Measure cost per accepted task using the same held-out examples and quality threshold. Record exact model revision, endpoint or artifact, prompt length, output length, concurrency, quantization, tools and retry policy. Report accuracy, latency and cost separately; avoid hiding a failure in an average. If a data-handling requirement is mandatory, use it as an eligibility gate before comparing price. This method yields a workload-specific estimate without claiming that one model or deployment arrangement is universally cheaper.

## What it means for readers in India

The model records do not establish India-specific latency, local availability, language quality, residency or price. Before deployment from India, verify the selected endpoint’s region and terms, and test supported Indian languages with representative material. Self-hosting may change the data boundary, but it also transfers operations and capacity responsibilities to the deploying organization.

## Limitations of this comparison

- Open weights are not synonymous with open training data, complete transparency or unrestricted rights; inspect the exact artifact license.
- This report does not compare quality, latency, hardware cost, or total cost on a shared workload.
- Gemini API terms described here apply to the cited service and tier, not all Google products or other providers.

## How we review this guide

Sources last reviewed on 2026-12-30. Review cadence: monthly. Product features, plans and regional availability change often—check the linked vendor documentation before making a decision. See our [editorial policy](/editorial-policy/).

## Update

**30 December 2026:** All three vendor sources re-checked. Two changes. Mistral's card now publishes an approximate memory figure alongside the parameter counts — a column headed "≈ GPU RAM at bf16 - fp4 (GB)" reading 238 – 60 — so the earlier statement that the card provided no memory estimate is no longer accurate and has been corrected. Google's Gemma overview now sets out explicitly why a mixture-of-experts model's memory requirement tracks its total rather than its active parameters, and warns that its own estimates cover base weights only; both are quoted in the sizing section, because that is the error this guide exists to prevent. The Gemma row also now uses Google's own size identifiers (E2B, E4B, 12B, 31B, 26B A4B). No previously stated fact was found to be wrong: the Gemini card's 1M context and March 2026 cutoff, Gemma's four architectures and 128K/256K context windows, and Mistral's Apache 2.0 licence, 119B/6.5B parameters, 256K context and $0.15/$0.60 pricing all still match their sources.

**17 November 2026:** All three vendor sources were re-checked and remain live. The Gemma 4 row now lists the published architectures (2B and 4B small, 31B dense, 12B unified, 26B mixture-of-experts) and context windows (128K small, 256K medium), which the earlier capture described only in general terms. The Gemini row adds the documented March 2026 knowledge cutoff, and the Mistral row adds the card's per-token pricing. No previously stated fact changed.
