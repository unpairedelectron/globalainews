---
title: "LoRA's Alpha Is Not a Tuning Knob: What Rank and Alpha Actually Do"
seoTitle: "LoRA Rank and Alpha Explained"
description: "LoRA scales its update by alpha divided by rank. The authors set alpha to the first rank they tried and never tuned it — because tuning alpha is roughly tuning the learning rate."
category: "guides"
image: "/images/articles/lora-rank-alpha-explained/hero.jpg"
imageAlt: "LoRA's Alpha Is Not a Tuning Knob: What Rank and Alpha Actually Do"
tags: ["LoRA", "Fine-tuning", "PEFT", "Training"]
date: "2027-01-07T07:30:00Z"
takeaways:
  - "LoRA scales its update by α/r, so rank and alpha are not independent. Change r while holding α fixed and you have also changed the effective scale."
  - "The authors did not tune alpha. The paper says they \"simply set α to the first r we try and do not tune it\", because \"tuning α is roughly the same as tuning the learning rate\"."
  - "Rank buys less than people expect. On GPT-3 175B, adapting Wq and Wv scored 73.4 at r=1 and 73.5 at r=64 on WikiSQL — a 64-fold difference in rank, inside the stated ±0.5% noise."
  - "Where you apply LoRA matters more than how deep. At a fixed 18M-parameter budget, Wq alone at r=8 scored 70.4; Wq plus Wv at r=4 scored 73.7."
  - "PEFT's default init is Kaiming-uniform for A and zeros for B. The paper describes random Gaussian for A. Both make the update exactly zero at step one, which is the property that matters."
---
## The bottom line

Most LoRA guidance treats `r` and `lora_alpha` as two dials you tune independently: raise the rank for more capacity, raise alpha for more effect. That is not what the method does.

LoRA adds a low-rank update to a frozen weight matrix, and then scales it. From the paper: "We then scale ∆W x by α/r, where α is a constant in r." [1] The quantity the model actually sees is the **ratio**. If you double the rank and leave alpha alone, you have halved the scale of your adapter's contribution — whether or not you meant to.

And the authors were explicit about how little attention alpha deserves:

> "When optimizing with Adam, tuning α is roughly the same as tuning the learning rate if we scale the initialization appropriately. As a result, we simply set α to the first r we try and do not tune it." [1]

They set it once and left it. If you are sweeping alpha, you are running a learning-rate sweep with extra steps.

## What rank actually buys you

Here is the paper's own rank ablation on GPT-3 175B, validation accuracy, with the stated noise bands: WikiSQL ±0.5%, MultiNLI ±0.1%. [1]

| Adapted weights | r=1 | r=2 | r=4 | r=8 | r=64 |
|---|---|---|---|---|---|
| **WikiSQL** — Wq | 68.8 | 69.6 | 70.5 | 70.4 | 70.0 |
| **WikiSQL** — Wq, Wv | 73.4 | 73.3 | 73.7 | 73.8 | 73.5 |
| **WikiSQL** — Wq, Wk, Wv, Wo | 74.1 | 73.7 | 74.0 | 74.0 | 73.9 |
| **MultiNLI** — Wq | 90.7 | 90.9 | 91.1 | 90.7 | 90.7 |
| **MultiNLI** — Wq, Wv | 91.3 | 91.4 | 91.3 | 91.6 | 91.4 |
| **MultiNLI** — Wq, Wk, Wv, Wo | 91.2 | 91.7 | 91.7 | 91.5 | 91.4 |

Read the second row. Rank 1 scores 73.4; rank 64 scores 73.5. Sixty-four times the adapter parameters, and the difference is a tenth of a point inside a ±0.5% band.

The paper does not hedge about this: "To our surprise, a rank as small as one suffices for adapting both Wq and Wv on these datasets while training Wq alone needs a larger r." [1] Their explanation is that the update has a very small intrinsic rank — comparing the subspaces learned at r=8 and r=64, they found the top singular directions overlap while the rest "potentially contain mostly random noises accumulated during training". [1]

Note the asymmetry in the first row, though. Adapting **Wq alone** does improve with rank, from 68.8 at r=1 to 70.5 at r=4. Low rank is sufficient when you spread across weight types, not universally.

## Where to apply it beats how deep to go

This is the result that should change what you do, and it is the one least often quoted.

The paper fixed a parameter budget of **18M** — "roughly 35MB if stored in FP16" on GPT-3 175B — and spent it different ways across all 96 layers. Spending it on one weight type allows r=8; spending it on two allows r=4; on four, r=2. [1]

| Adapted | Wq | Wk | Wv | Wo | Wq, Wk | Wq, Wv | Wq, Wk, Wv, Wo |
|---|---|---|---|---|---|---|---|
| Rank r | 8 | 8 | 8 | 8 | 4 | 4 | 2 |
| WikiSQL | 70.4 | 70.0 | 73.0 | 73.2 | 71.4 | **73.7** | **73.7** |
| MultiNLI | 91.0 | 90.8 | 91.0 | 91.3 | 91.3 | 91.3 | **91.7** |

Same number of trainable parameters in every column. Wq alone at rank 8 scores 70.4 on WikiSQL; Wq and Wv at rank 4 scores 73.7. **Spreading a fixed budget across more weight types, at lower rank, beat concentrating it.**

If you have one decision to make about a LoRA config, it is `target_modules`, not `r`.

## What alpha is, in the code you will actually run

Hugging Face's PEFT library is where most people meet these parameters. Its reference describes them plainly: `r` is "Lora attention dimension (the 'rank')" and `lora_alpha` is "The alpha parameter for Lora scaling". [2]

Two behaviours are worth knowing because they change the arithmetic.

**Alpha equal to rank means a scale of 1.** PEFT's documentation, discussing a 1:1 ratio, notes that "With the default `use_rslora=False`, this keeps a scaling factor of 1". [2] So `r=8, lora_alpha=8` is the neutral choice, and the widespread `lora_alpha = 2 × r` convention is a deliberate 2× amplification, not a default.

**Rank-stabilised LoRA changes the denominator.** Setting `use_rslora=True` makes the scaling `lora_alpha / sqrt(r)` instead of `lora_alpha / r`. [2] That is the whole point of it: under α/r, raising rank shrinks the update, which is why practitioners find high-rank runs oddly weak. Under α/√r the scale falls much more slowly, so rank and scale are closer to independent — which is what most people assumed they were in the first place.

**Initialisation.** PEFT "initializes LoRA weights with Kaiming-uniform for weight A and zeros for weight B resulting in an identity transform", which its documentation notes is the "same as the reference implementation", linking to the original authors' code. [2] [3] The paper describes it slightly differently: "We use a random Gaussian initialization for A and zero for B, so ∆W = BA is zero at the beginning of training." [1] The distributions differ; the property that matters is the same in both, that B is zero so the adapter contributes exactly nothing at step one and the model starts as the base model.

## Sensible starting values

Not tuning advice dressed as law — a defensible place to start, with the reasoning attached.

- **`target_modules`: more types, not more depth.** The 18M-budget table is the evidence. Query and value together beat query alone at twice the rank.
- **`r`: start low.** 8 is a reasonable default and r=4 is often enough. The paper got competitive results at r=1 when adapting two weight types. Raise it when you have evidence the task needs it, not by default.
- **`lora_alpha`: set it once.** `lora_alpha = r` gives a scaling of 1. If you want amplification, 2×r is the common convention — but decide it once and then tune the learning rate instead, which is what you are really doing. [1]
- **`use_rslora`: consider it if you sweep rank.** It stops the effective scale collapsing as r rises, which makes a rank sweep mean what you think it means.
- **`lora_dropout`:** PEFT defines it as "The dropout probability for Lora layers". [2] Ordinary regularisation; 0.05–0.1 is a common starting range and it is not where your result will come from.

The headline economics still hold, and they are the reason to bother: against GPT-3 175B fine-tuned with Adam, LoRA "can reduce the number of trainable parameters by 10,000 times and the GPU memory requirement by 3 times", with "no additional inference latency" because the update can be merged back into the weights. [1] Trainable parameters can be "as small as 0.01%" of the base model. [1]

If you are choosing between LoRA and the alternatives at all, we covered that decision in [fine-tuning vs RAG vs prompting](/article/fine-tuning-vs-rag-vs-prompting/) — including the fact that hosted fine-tuning at OpenAI has now shut down, which pushes more teams toward doing this themselves.

## What we don't know

- **Whether these ablations transfer.** Tables 5 and 6 are GPT-3 175B on WikiSQL and MultiNLI, from 2021. The *mechanism* — α/r scaling — is arithmetic and does transfer. The specific "r=1 is enough" result is two datasets on one model, and we have not reproduced it.
- **Good values for today's models.** We found no equivalent published ablation on a current open-weight model. Anyone quoting one should say which model and which task.
- **How the newer initialisations compare.** PEFT lists several — CorDA, EVA, Astra, PiSSA for faster convergence, LoftQ for quantisation — and we have not evaluated any of them. [2]
- **Where rsLoRA helps most.** We report what PEFT documents the flag as doing. We did not benchmark it.

## FAQ

### What do rank and alpha actually control?

Rank sets the size of the two low-rank matrices, and therefore the adapter's parameter count. Alpha is a constant in a scaling factor of α/r applied to the adapter's output. They are coupled through that ratio. [1] [2]

### Should alpha be twice the rank?

That is a convention, not a default. PEFT notes that alpha equal to rank gives a scaling factor of 1 with `use_rslora=False`, so 2×r is a deliberate doubling. [2] The paper's authors set alpha once and tuned the learning rate instead. [1]

### Is a higher rank better?

Often not. At a fixed budget on GPT-3 175B, adapting two weight types at r=4 beat one type at r=8 by over three points on WikiSQL. The paper reports a rank as small as one sufficing when adapting Wq and Wv. [1]

### What is rank-stabilised LoRA?

An option that scales by `lora_alpha / sqrt(r)` rather than `lora_alpha / r`, so raising the rank does not shrink the update as sharply. PEFT exposes it as `use_rslora`. [2]

### Does LoRA slow down inference?

No, if you merge the adapter. The paper's claim is "no additional inference latency", because the low-rank update can be folded into the base weights. [1] Keeping adapters separate and swappable is a deployment choice with its own cost.

### Does any of this change how big the model file is?

No — the adapter is tiny, and the base weights are what dominate. We measured what model files actually weigh in [a model called 35B is a 113 GB download](/article/model-names-vs-actual-size/).

## Sources

**Primary**

1. Hu, Shen, Wallis, Allen-Zhu, Li, Wang, Wang and Chen, *LoRA: Low-Rank Adaptation of Large Language Models*, arXiv:2106.09685 — the α/r scaling rule and the statement that the authors "simply set α to the first r we try and do not tune it", the Gaussian-for-A and zero-for-B initialisation, Table 5 (the 18M-parameter budget across weight types, "roughly 35MB if stored in FP16", 96 layers) and Table 6 (validation accuracy at r=1 to r=64 with the ±0.5% and ±0.1% noise bands), the "rank as small as one suffices" finding and the subspace-overlap analysis, the 10,000× trainable-parameter and 3× GPU-memory reductions, the "no additional inference latency" claim, and the 0.01% figure. Accessed 18 December 2026. https://arxiv.org/abs/2106.09685
2. Hugging Face, *LoRA* (PEFT documentation, v0.22.0) — the `LoraConfig` parameter definitions quoted here (`r` as "Lora attention dimension (the \"rank\")", `lora_alpha` as "The alpha parameter for Lora scaling", `lora_dropout` as "The dropout probability for Lora layers"), the note that a 1:1 alpha-to-rank ratio "keeps a scaling factor of 1" with `use_rslora=False` and that enabling rank-stabilised LoRA "changes it to `lora_alpha / sqrt(r)`", the default Kaiming-uniform and zeros initialisation, and the list of alternative initialisations. Accessed 18 December 2026. https://huggingface.co/docs/peft/en/developer_guides/lora
3. Microsoft, *LoRA* reference implementation — the original authors' code. PEFT's documentation states that its default initialisation is the "same as the reference implementation" and links that phrase to this repository; we confirmed the link target on 27 December 2026. The repository itself returned HTTP 403 to our automated request on that date, which is bot blocking rather than a dead link, so we have not re-read the code since 18 December 2026. Accessed 18 December 2026. https://github.com/microsoft/LoRA

## Methodology note

Research and drafting for this article were AI-assisted and checked against the cited sources. The two tables are reproduced from the LoRA paper as published, including its own stated noise bands, and we read them from the paper's PDF on 18 December 2026 rather than from any secondary summary; the α/r scaling sentence and the "we simply set α to the first r we try" sentence were confirmed by literal string search in that text. The PEFT behaviours are quoted from its current documentation on the same day. Where the paper and the library disagree — the paper describes a random Gaussian initialisation for A, PEFT's default is Kaiming-uniform — we say so rather than picking one, because both produce a zero update at initialisation and that is the property the method relies on. The starting values in this article are **not** benchmark results: they are a reading of the paper's own ablations, which were run on GPT-3 175B on two datasets in 2021, and we say plainly in "What we don't know" that we found no equivalent published ablation on a current open-weight model and have reproduced nothing ourselves. See our [editorial policy](/editorial-policy/).
