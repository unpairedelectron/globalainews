---
title: "Amazon's Ergo Licence Runs the Opposite Way to the Rest of the Industry"
seoTitle: "Amazon Ergo: What Its Licence Permits"
description: "Amazon released a 1.1-trillion-parameter open-weights model on 1 December. Its licence permits sublicensing and selling, bans no distillation, and gates only rival inference providers."
category: "models"
image: "/images/articles/amazon-ergo-open-weights-licence/hero.jpg"
imageAlt: "Amazon's Ergo Licence Runs the Opposite Way to the Rest of the Industry"
tags: ["Amazon", "Open weights", "Licensing", "Bedrock"]
date: "2026-12-14T07:30:00Z"
updated: "2026-12-15"
takeaways:
  - "Amazon Ergo is a mixture-of-experts model with \"1.1 trillion parameters in total\" using \"only 55 billion of them for each token\", a 1M-token context window and 128K maximum output."
  - "The licence grants rights to \"use, run, deploy, copy, fine-tune or otherwise modify, merge, publish, distribute, sublicense, and/or sell\" — wording close to MIT, and the opposite of the restrictions other labs added during 2026."
  - "There is no distillation ban. The only training-related prohibition is on attempting to \"reverse engineer or reconstruct the data used to train Amazon Ergo\"."
  - "The commercial gate is aimed at competitors, not builders: a separate agreement is needed only above US$20,000,000 revenue and only for a \"Model as a Service business\", with explicit carve-outs for internal use and for powering your own product."
  - "It is still not open source: a custom licence with an Acceptable Use Policy attached, which states Ergo \"is not intended, designed, or validated for any use classified as high-risk under Article 6 of the EU AI Act\"."
---
## The bottom line

We have spent several weeks documenting model licences getting tighter. [India's open models](/article/indian-open-ai-models-compared/) include one whose custom licence bars sublicensing outright and requires a separate agreement for commercial use. [OpenAI's November usage policies](/article/openai-usage-policies-november-2026/) extended an anti-distillation rule to anyone supplying training ingredients, even people who train nothing.

**Amazon has gone the other way.** On 1 December its Frontier Model Research group published Ergo, a frontier open-weights model, under a licence that grants permission to "use, run, deploy, copy, fine-tune or otherwise modify, merge, publish, distribute, sublicense, and/or sell copies of the Model". [2]

Read that list again. *Sublicense.* *Sell.* Those are the two verbs other model licences spend paragraphs removing.

This is still not an OSI-approved open-source licence, and the conditions matter. But the direction of travel is genuinely different, and the one commercial gate it does impose is pointed at Amazon's competitors rather than at the people building on it.

## What the model is

From Amazon's own announcement and model card: [1][3]

| | |
|---|---|
| Architecture | Mixture-of-experts transformer; "256 routed (8 active per token) + 1 shared" experts per layer [3] |
| Parameters | "1.1 trillion parameters in total but uses only 55 billion of them for each token" [1] |
| Context window | 1,048,576 tokens (1M) [3] |
| Maximum output | 128K tokens [1] |
| Purpose | "software engineering and agentic workflows" [1][3] |
| Published precisions | MXFP4, MXFP8, BF16 [3] |
| On Bedrock | "over 400 output tokens per second", served on AWS Trainium3; $1 per million input, $0.03 cached input, $3 per million output [1] |
| Self-hosting | "Run Ergo on your own hardware with SGLang or vLLM, supported from day one" [1] |

The Hugging Face API reports 1,105,550,933,760 parameters for the headline repository, which is not gated. [4]

**One practical trap.** The repository most people will reach for, `Amazon-FMR/Ergo`, is the **MXFP4 quantisation** — its own metadata lists `base_model: Amazon-FMR/Ergo-bf16` and `base_model_relation: quantized`. [3][4] If you want the full-precision weights you want `Ergo-bf16`. The top-level name is not the unquantised model.

Amazon also describes a "Turbo mode" running on "Trainium3SR, which pairs Trainium3 with a specialized SRAM-based chip", reaching "2,200 output tokens per second". That is "available in limited preview, and its pricing will be announced later". [1]

## The licence, clause by clause

The grant is the headline, but the conditions are where licences do their work. There are six. [2]

**1. Attribution.** "Licensee shall include this license in all copies or substantial portions of the Model." MIT-shaped.

**2. The AUP is binding.** Use must "comply with all applicable laws, rules, and regulations and adhere to the Acceptable Use Policy attached as Exhibit A." So the policy is incorporated into the licence, not offered as guidance.

**3. The commercial gate — and who it is for.** This is the clause worth reading carefully:

> "If Licensee or any of its affiliates operates a Model as a Service business (defined below), and the aggregate gross revenue of Licensee and its affiliates exceeds US$20,000,000... during any consecutive 12 month period, Licensee must enter into a separate written agreement with Amazon before offering the Model or any customized versions as part of that Model as a Service business."

"Model as a Service business" is then defined as "providing third parties with access to artificial intelligence models for inference or fine-tuning, via API or hosted endpoint, where the third parties control the inputs and/or training data provided to, and receive the outputs of, such models."

And the carve-outs are explicit: the clause "does not apply to (a) Licensee's internal use, research, or any commercial activity that is not part of a Model as a Service business, or (b) Licensee's use of the Model as a component to power features of the Licensee's own product or service that is not part of a Model as a Service business."

So two tests must both be met before you need a conversation with Amazon: you are reselling inference, **and** you clear $20m in group revenue. Building a product on Ergo — at any revenue — is named as outside the clause.

**4. No reconstructing the training data.** "Licensee must not use, or facilitate others to use, Amazon Ergo to attempt to reverse engineer or reconstruct the data used to train Amazon Ergo."

Note what this does *not* say. It does not prohibit using Ergo's outputs to train another model. There is no distillation ban here — the restriction is on training-data extraction, which is a different concern. Against OpenAI's enumerated prohibition — you "must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for models that are intended as alternatives to or substitutes for OpenAI models or services" [5] — that is a conspicuous absence.

**5 and 6.** Warranty and liability disclaimers in standard form.

The licence also splits the counterparty by geography: "Amazon" means "Amazon Media EU S.à r.l. if Licensee is located in the EEA, Switzerland, or United Kingdom, and Amazon.com Services LLC if Licensee is located anywhere else." An Indian licensee contracts with the US entity.

## The same gate, drawn on a different axis

Amazon's threshold is one way to write a commercial gate, not the only one. Krutrim's Community License Agreement v1.0, which covers its Indian-language models, gates on a completely different measure. It defines the term that triggers its separate-agreement requirement this way:

> "Commercial Use" means any use of the Software intended for commercial advantage or monetary compensation where more than 1 million monthly active users of the Licensee use the Software. [6]

So Krutrim counts **users**; Amazon counts **revenue from reselling inference**. The practical effect is that the same company can sit on opposite sides of the two gates. A consumer app with three million monthly users and modest revenue is above Krutrim's line and nowhere near Amazon's. An inference provider with forty million dollars of API revenue and a few thousand corporate customers is above Amazon's and nowhere near Krutrim's.

Neither axis is the obvious right one, and that is the point worth carrying into any open-weights licence you read: "commercial use requires a separate agreement" is not a standard clause with a standard meaning. Find the definition, find the number, and work out which of your own metrics it is measuring before deciding whether it applies to you.

## Where it is not open source

Permissive is not the same as open. The licence is declared as `license: other` with the name `amazon-ergo-open-weight-license`, not as an OSI-approved licence, and three things sit outside what MIT or Apache-2.0 would impose. [4]

The Acceptable Use Policy, dated 1 December 2026, carries the usual prohibitions — illegal activity, disinformation, harassment, CSAE, IP infringement, spam, attacking systems. One is less usual: you may not use Ergo "to intentionally circumvent safety measures or model alignment to enable model functionality disabled by Amazon or that otherwise violates this Policy". [2] On weights you have downloaded and are running yourself, that is a contractual limit on modifying the model's behaviour.

The AUP also pushes a specific regulatory risk onto the licensee:

> "Amazon Ergo is not intended to be used for any prohibited practices under the EU AI Act or other applicable laws, and is not intended, designed, or validated for any use classified as high-risk under Article 6 of the EU AI Act." [2]

That is a disclaimer about exactly the uses Europe regulates most heavily — and it arrives a fortnight after [the EU's new Article 5 prohibitions took effect](/article/eu-ai-act-december-2-prohibitions/). The AUP then lists "consequential decisions" requiring "appropriate human oversight": "medical diagnosis, judicial proceedings, access to critical benefits like housing or government benefits, opportunities like education, decisions to hire or terminate employees, or access to lending/credit, and providing legal, financial, or medical advice". [2]

Amazon is candid about the handover. Its announcement says that "because the weights are open, customers who fine-tune or self-host Ergo are responsible for" the safety of what they deploy, while the Bedrock path comes with "zero data retention", the AWS Nitro System, "zero operator access" and optional Guardrails. [1]

## Read the benchmark table with its own footnotes

Amazon publishes comparison tables, and to its credit labels the provenance of each cell. The key is worth quoting because it changes how much weight the numbers carry: "Bold: best open-weights score in each row. Closed-weights models are shown for reference. † (gray italic): result from an independently run public leaderboard. **Unmarked cells: our runs.**" [1]

So most cells are the vendor's own evaluations. The headline task comparison — "On AI SWE, it averages 14.3 minutes and $1.41 per task: 50% faster than Kimi K3.1 Pro, at about 10% lower cost" — is measured on "AI SWE (FMR-Bench)", Amazon's own benchmark. [1]

None of that makes the figures wrong. It makes them vendor-reported, which is the standard to apply to any lab's launch numbers, and the reason to run your own task before believing a speed or cost claim.

On safety, Amazon says it evaluated "Chemical, Biological, Radiological and Nuclear (CBRN) capabilities, Loss of Control, and Harmful Manipulation", and points to an "AI Service Card" and an "upcoming Frontier Model Safety Report". [1] We have not read that report, because at the time of writing Amazon describes it as forthcoming.

## What this means for teams in India

**The licence is unusually friendly to the work Indian teams actually do.** Services firms, product startups and internal platform teams all fall inside the carve-outs in clause 3: building a product on Ergo, fine-tuning it for a client, or running it internally are not a "Model as a Service business" at any revenue. The clause only bites if you are selling inference through an API and clear $20m in group revenue.

**And weights you hold are not retired by someone else's calendar.** That is the direct answer to the problem we mapped in [the deprecation wave](/article/ai-model-deprecations-december-2026/): a self-hosted model does not shut down on a date a vendor picks. The trade is that you inherit the serving cost and, as Amazon states, the safety responsibility.

**But 1.1 trillion parameters is not a laptop model.** Even at MXFP4 this is datacentre-scale hosting, so for most Indian teams the practical choice is Bedrock at $1/$3 per million tokens, with self-hosting as an option that becomes real only at volume or where data residency demands it.

## What we don't know yet

- **Whether "open weights" here includes the training recipe.** Amazon describes its pretraining infrastructure as "fault-tolerant and bitwise deterministic, achieving 96% goodput", but publishing weights is not publishing data or method. [1]
- **What a separate MaaS agreement costs.** The licence requires one above the threshold and says nothing about terms. [2]
- **How the alignment-circumvention clause is enforced** against someone running weights privately. The community has already published modified variants on Hugging Face; we make no claim about their licence position. [4]
- **The Frontier Model Safety Report.** Described as upcoming, so the published safety evidence is currently the announcement and the AI Service Card. [1]
- **Independent benchmarks.** Most published cells are Amazon's own runs on its own bench. [1]

## FAQ

### Is Amazon Ergo open source?

No. It is open *weights* under a custom licence — `license: other`, named `amazon-ergo-open-weight-license` — with an Acceptable Use Policy attached as a binding condition. The grant is unusually broad, but an OSI-approved licence would not incorporate a use policy or restrict circumventing alignment. [2][4]

### Can I build a commercial product on it?

The licence permits "sell copies of the Model", and clause 3 explicitly excludes "Licensee's use of the Model as a component to power features of the Licensee's own product or service" from its separate-agreement requirement. Read the whole licence yourself before relying on that; this is not legal advice. [2]

### When do I need an agreement with Amazon?

Only when both tests are met: you operate a "Model as a Service business" — providing third parties access for inference or fine-tuning via API or hosted endpoint — and your group's aggregate gross revenue exceeds US$20,000,000 in any consecutive 12-month period. [2]

### Can I distil Ergo into a smaller model?

The licence contains no distillation prohibition. Its only training-related restriction is on attempting to "reverse engineer or reconstruct the data used to train Amazon Ergo", which targets training-data extraction rather than learning from outputs. [2]

### Which repository has the real weights?

`Amazon-FMR/Ergo` is the MXFP4 quantisation; its metadata names `Amazon-FMR/Ergo-bf16` as the base model. MXFP8 is also published. Pick deliberately rather than by the shortest name. [3][4]

### How fast and how expensive is it?

Amazon reports over 400 output tokens per second on Bedrock on Trainium3, at $1 per million input tokens, $0.03 cached input and $3 per million output. A Turbo mode on Trainium3SR reaching 2,200 tokens per second is in limited preview with pricing unannounced. These are vendor figures. [1]

## Sources

**Primary**

1. Amazon Frontier Model Research, *Introducing Amazon Ergo: A fast, cost-effective open-weights model*, 1 December 2026 — the architecture and parameter figures, context and output limits, Bedrock throughput and pricing, zero-data-retention claims, Turbo mode, the self-hosting responsibility statement, the benchmark-table key and the safety evaluation categories. Accessed 5 December 2026; re-verified 14 December 2026. https://www.aboutamazon.com/amazon-ergo
2. *Amazon Ergo Open-Weights License*, including Exhibit A, the Acceptable Use Policy dated 1 December 2026 — the grant, the six conditions, the Model-as-a-Service revenue threshold and its carve-outs, the training-data reconstruction ban, the alignment-circumvention prohibition and the EU AI Act statements. Accessed 5 December 2026; re-verified 14 December 2026. https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md
3. Amazon, *Amazon Ergo* model card on Hugging Face — the specification table, expert counts, the published precisions and the `base_model_relation: quantized` declaration. Accessed 5 December 2026; re-verified 14 December 2026. https://huggingface.co/Amazon-FMR/Ergo
4. Hugging Face model API metadata for `Amazon-FMR/Ergo` — `gated: false`, the licence fields, and `safetensors.total` of 1,105,550,933,760. Accessed 5 December 2026; re-verified 14 December 2026. https://huggingface.co/api/models/Amazon-FMR/Ergo
5. OpenAI, *Usage policies* — the prohibition on using OpenAI models or outputs to "generate, prepare, select, or supply training material or signals" for substitute models, quoted here for contrast. Read 14 December 2026. https://openai.com/policies/usage-policies/

6. *Krutrim Community License Agreement Version 1.0*, LICENSE.md — the definition of "Commercial Use" and its one-million-monthly-active-user threshold, quoted here for contrast. Accessed 15 December 2026. https://huggingface.co/krutrim-ai-labs/Krutrim-2-instruct/raw/main/LICENSE.md

## Methodology note

Research and drafting for this article were AI-assisted, and every figure, date and quoted clause was read on 5 December 2026 from Amazon's own announcement, the licence text itself and the Hugging Face model card and API rather than from any roundup. We quote the licence conditions directly because the interesting content is in their scope, not in the summary word "open". Performance and cost figures are Amazon's own and are labelled as such; we also quote the key to its comparison table, which states that unmarked cells are Amazon's runs and that its headline task comparison uses its own FMR-Bench, because that is the context a reader needs. One claim circulating in secondary coverage — that this is Amazon's first internally developed open-weight model — is **not** repeated here: Amazon's announcement does not say it, and other Amazon-published model repositories predate it, so we could not verify the "first" framing and left it out. We have not read the Frontier Model Safety Report, which Amazon describes as upcoming. Nothing here is legal advice; anyone relying on the licence should read it in full. See our [editorial policy](/editorial-policy/).

## Update

**15 December 2026.** Added the comparison with Krutrim's Community License Agreement, whose commercial gate is defined by monthly active users rather than revenue. The licence text was read on 15 December. The material was researched for a separate article on open-weight licence thresholds that the 12 December content audit paused as overlapping this piece; the contrast is merged here rather than published twice.
