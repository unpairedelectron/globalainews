---
title: "GPU vs TPU vs NPU: Why the Headline Numbers Cannot Be Compared"
seoTitle: "GPU vs TPU vs NPU Explained: TOPS vs FLOPS"
description: "A Copilot+ laptop is rated 40 TOPS and an NVIDIA rack 720 PFLOPS. Those are different units. Here is what each chip is, and how to read the specs vendors publish."
category: "infrastructure"
image: "/images/articles/gpu-vs-tpu-vs-npu/hero.jpg"
imageAlt: "GPU vs TPU vs NPU: Why the Headline Numbers Cannot Be Compared"
tags: ["Hardware", "GPU", "NPU", "Inference"]
date: "2027-01-01T07:30:00Z"
takeaways:
  - "TOPS and FLOPS are not the same unit. Microsoft defines an NPU as doing \"more than 40 trillion operations per second (TOPS)\" — operations, not floating-point operations."
  - "The same NVIDIA rack is published at 720 PFLOPS and at 2,880 TFLOPS in the same table. Only half of that 250x gap is precision: every Tensor Core row carries a sparsity footnote, and the FP64 row does not."
  - "Normalised to one unit and to dense arithmetic, a 40 TOPS laptop NPU against the rack's 360 POPS of dense INT8 is about 9,000x — and Microsoft never says whether its own 40 TOPS is sparse or dense."
  - "Google's Ironwood TPU is quoted at 4,614 TFLOPs per chip and 42.5 Exaflops for a 9,216-chip pod — the pod figure is just the chip figure multiplied out."
  - "For running a model locally, memory capacity decides what fits. Compute decides how fast it goes. Vendors lead with compute."
---
## The bottom line

Three kinds of chip now run AI workloads, and every vendor publishes a big number for theirs. A Copilot+ PC is advertised at **40+ TOPS**. [2] An NVIDIA GB200 NVL72 rack is advertised at **720 PFLOPS**. [1] Google's Ironwood TPU is advertised at **4,614 TFLOPs** per chip. [3]

You cannot line those three numbers up. Two of them are not even measured in the same kind of operation, and the third changes by a factor of 250 depending on which row of the vendor's own table you read — partly because the rows are different precisions, and partly because the fast rows carry a sparsity footnote that the slow rows do not.

This is not vendors being dishonest — all three publish their assumptions. It is that the headline figure travels and the footnote does not. Here is what each chip actually is, and how to read what is published about it.

## What each one is

**GPU — graphics processing unit.** Originally built for graphics, now the general-purpose workhorse of AI. A GPU is good at doing the same arithmetic to very large batches of numbers at once. It is the most flexible of the three: it trains models, serves them, and runs anything else you can express as dense linear algebra. NVIDIA's data-centre parts are the reference point for the whole industry.

**TPU — tensor processing unit.** Google's own accelerator, designed specifically for neural-network maths rather than adapted from graphics. Google describes its seventh generation, Ironwood, as "specifically designed for inference" and aimed at "the massive computational demands of 'thinking models'". [3] TPUs are not sold as cards you install; you rent them in Google's cloud.

**NPU — neural processing unit.** A small, power-efficient accelerator built into a laptop or phone processor, for running models on the device without touching a network. Microsoft describes it as "a specialized computer chip for AI-intensive processes like real-time translations and image generation". [2] Apple ships the equivalent as the Neural Engine — the current MacBook Pro silicon carries a 16-core Neural Engine. [4]

The division of labour is roughly: NPUs run small models on your device at low power, GPUs and TPUs run large models in data centres.

## The same rack, rated 250x apart

NVIDIA's specification table for the GB200 NVL72 publishes these figures for one rack: [1]

| Precision | Published (rack) | Footnote | Dense equivalent |
|---|---|---|---|
| NVFP4 Tensor Core | 1,440 \| 720 PFLOPS | 2 | 720 PFLOPS (published) |
| FP8/FP6 Tensor Core | 720 PFLOPS | 2 | 360 PFLOPS |
| INT8 Tensor Core | 720 POPS | 2 | 360 POPS |
| FP16/BF16 Tensor Core | 360 PFLOPS | 2 | 180 PFLOPS |
| TF32 Tensor Core | 180 PFLOPS | 2 | 90 PFLOPS |
| FP32 | 5,760 TFLOPS | — | 5,760 TFLOPS |
| FP64 / FP64 Tensor Core | 2,880 TFLOPS | — | 2,880 TFLOPS |

Read the top and the bottom. The same hardware is **720 PFLOPS** at FP8 and **2,880 TFLOPS** at FP64 — a factor of 250. Most of that is precision: lower precision means fewer bits per number, which means more numbers moved and multiplied per second.

But not all of it, and this is the part worth slowing down for. **Every Tensor Core row in that table carries a footnote marker; FP32 and FP64 carry none.** The footnote reads: "Specification in sparse. Dense is one-half sparse spec shown." [1] So the 720 PFLOPS at FP8 is a figure that assumes *sparsity* — that half the weights are zero and can be skipped — while the 2,880 TFLOPS at FP64 is a plain dense figure.

Compare like with like and the gap halves. Dense FP8 is 360 PFLOPS against dense FP64 at 2,880 TFLOPS: **125x from precision, and a further 2x from an assumption about your model's weights**. The dense column above is our arithmetic, applying NVIDIA's own stated rule to its own published numbers.

That also resolves the two-figure NVFP4 row: 1,440 PFLOPS sparse, 720 PFLOPS dense, printed side by side. The page's other footnote spells the convention out — "Specification in sparse | dense." [1]

Sparsity is a real hardware feature and a legitimate thing to publish. The difficulty is that the headline travels and the superscript does not, and the rows that carry it are exactly the low-precision rows the marketing quotes.

This is the same lesson as model filenames: the number is real, but it is a number *about a specific configuration*, and the configuration is what the headline drops.

## TOPS is not FLOPS

The NPU figure is a different measurement, not a smaller one of the same kind.

Microsoft's own wording is precise: a Copilot+ PC NPU "can perform more than 40 trillion operations per second (TOPS)". [2] **Operations**, not floating-point operations. TOPS almost always refers to 8-bit integer arithmetic, which is what on-device models mostly use.

NVIDIA makes the same distinction in its own table. Look again at the INT8 row: it is quoted as **720 POPS** — peta *operations* per second — while every floating-point row is quoted in FLOPS. [1] The vendor is telling you these are different units; the marketing copy downstream is what flattens them.

So what happens if you do compare like with like? Take Microsoft's 40 TOPS and NVIDIA's INT8 row, both integer operations — and take NVIDIA's INT8 row *dense*, because it carries the sparsity footnote:

- Copilot+ PC NPU: **40 trillion** operations per second [2]
- GB200 NVL72 rack: **360 quadrillion** operations per second dense (720 POPS as published, halved by NVIDIA's own footnote) [1]

That is roughly **9,000x** — not the 18,000x you get by taking the published figure at face value. The honest comparison is still not flattering to the laptop, and it should not be: one is a chip inside a thin laptop running on battery, the other is a liquid-cooled rack.

One asymmetry survives even this. Microsoft does not say whether its 40 TOPS threshold is a sparse or a dense figure, so the two sides of the comparison are not documented to the same standard. We use NVIDIA's dense number because NVIDIA tells us how to derive it; we take Microsoft's 40 TOPS as published because Microsoft does not.

## Where TPUs sit

Google publishes Ironwood at **4,614 TFLOPs** of peak compute per chip, with **192 GB** of high-bandwidth memory per chip, and says a full pod scales to **9,216 chips** for **42.5 Exaflops**. [3]

That last figure is worth doing the arithmetic on, because it tells you what kind of number it is: 9,216 × 4,614 TFLOPs is 42.5 Exaflops exactly. The pod number is the chip number multiplied out, not a separately measured system result. It is a statement about how many chips Google can wire together, which is genuinely the hard part, but it is not evidence that the pod achieves that in practice on a real workload.

Google also states Ironwood is "nearly 30x more power efficient" than its first Cloud TPU from 2018, and that the 192 GB per chip is "6x that of Trillium". [3] Those are generational comparisons against Google's own earlier parts, which is the most meaningful kind of vendor claim — the baseline is specified.

## What actually decides whether you can run something

If your question is "can this machine run the model I want", the compute number is the wrong one to look at first.

**Memory capacity decides what fits. Compute decides how fast it runs.** A model whose weights do not fit in memory does not run slowly; it does not run. We measured this concretely for one open model: the BF16 weights of Qwen4-35B-A3B are a [113.6 GB download](/article/model-names-vs-actual-size/), and the quantised community builds range from about 20 GB to 105 GB depending on the recipe, as we found when we [read what is actually inside those files](/article/gguf-quantisation-names-explained/).

Against that, the useful spec on an NPU-equipped laptop is how much unified memory it has, not its TOPS rating. The useful spec on a rented accelerator is memory per chip — Ironwood's 192 GB, or the NVL72's 13.4 TB of HBM3E across the rack and 372 GB per superchip. [1] [3]

Compute matters second, for tokens per second once the thing fits.

## What we don't know

- **Real throughput on your workload.** Every figure here is peak theoretical compute from a vendor specification. None of it is a benchmark, and we ran none.
- **Whether Microsoft's 40 TOPS is sparse or dense.** NVIDIA states the convention for its own table and we apply it. Microsoft gives a single number with no equivalent note, so the dense-to-dense comparison above is exact on one side and unlabelled on the other.
- **How TOPS is measured across vendors.** Microsoft specifies 40 trillion operations per second but different silicon vendors may count differently, and we did not find a common test.
- **Price and availability.** Nothing here is a cost comparison. Renting TPU or GPU capacity and buying a laptop are not commensurable purchases.

## FAQ

### Is a TPU faster than a GPU?

Not a question with a general answer. They are quoted in comparable units (FLOPS) but at different precisions on different pages, and neither vendor publishes a head-to-head benchmark on identical workloads. Google positions Ironwood specifically for inference on large models. [3]

### Can my laptop's NPU run a large language model?

It can run small ones, which is what it is designed for. The binding constraint is usually memory, not the NPU: a model's weights have to fit before any chip can execute them.

### What does "40 TOPS" actually mean?

Forty trillion operations per second, where "operations" means integer arithmetic rather than floating-point. Microsoft uses it as the threshold for its Copilot+ feature set. [2]

### Why do vendors quote such low precisions?

Because fewer bits per number means more arithmetic per second and less memory traffic, and modern models tolerate it well. It is the same trade-off that makes quantised model files useful. The catch is only that the headline number then describes the lowest precision the chip supports.

### Which number should I actually look at?

Memory capacity first, for what fits. Then compute at the precision you will really use — which for inference is usually FP8 or INT8, not FP64. And check whether the figure assumes sparsity: on NVIDIA's table every Tensor Core row does, and the dense number is half.

## Sources

**Primary**

1. NVIDIA, *GB200 NVL72* product page — the full specification table quoted here, including the NVFP4, FP8/FP6, INT8 (quoted in POPS), FP16/BF16, TF32, FP32 and FP64 rows for both the rack and the Grace Blackwell Superchip, the 13.4 TB HBM3E rack memory and 372 GB per superchip, and the table's two footnotes, "Specification in sparse | dense." and "Specification in sparse. Dense is one-half sparse spec shown.", together with the footnote markers that place every Tensor Core row under the second and leave FP32 and FP64 unmarked. Accessed 15 December 2026; footnotes and markers read on 29 December 2026. https://www.nvidia.com/en-us/data-center/gb200-nvl72/
2. Microsoft, *NPU devices and Copilot+ PCs* (Windows AI documentation) — the description of an NPU as "a specialized computer chip for AI-intensive processes like real-time translations and image generation", the definition of its rating as "more than 40 trillion operations per second (TOPS)", and the 40+ TOPS requirement for Windows AI features. Accessed 15 December 2026. https://learn.microsoft.com/en-us/windows/ai/npu-devices/
3. Google, *Ironwood: The first Google TPU for the age of inference* — the per-chip peak compute of 4,614 TFLOPs, 192 GB HBM per chip described as "6x that of Trillium", the 9,216-chip pod at 42.5 Exaflops, the "specifically designed for inference" positioning and the "nearly 30x more power efficient" comparison against the 2018 Cloud TPU. Accessed 15 December 2026. https://blog.google/products/google-cloud/ironwood-tpu-age-of-inference/
4. Apple, *MacBook Pro technical specifications* — the 16-core Neural Engine and the memory bandwidth figures for the current silicon. Accessed 15 December 2026. https://www.apple.com/macbook-pro/specs/

## Methodology note

Research and drafting for this article were AI-assisted. Every performance figure is quoted from the vendor's own specification page or documentation, read on 15 December 2026, and is labelled with which vendor published it. All of them are **peak theoretical** figures: we ran no benchmark, and nothing here should be read as measured throughput on a real workload. The 250x figure is arithmetic on two rows of NVIDIA's own published table (720 PFLOPS at FP8 against 2,880 TFLOPS at FP64) and the roughly 9,000x figure is arithmetic on Microsoft's 40 TOPS against the dense equivalent of NVIDIA's 720 POPS INT8 row — we state these as our own calculations from published numbers, not as vendor claims. We verified that Google's stated 42.5 Exaflops per pod is exactly 9,216 multiplied by its stated 4,614 TFLOPs per chip, and we say so because it tells the reader what kind of figure the pod number is.

**A correction made before publication, and worth stating plainly.** When this article was drafted on 15 December 2026 we recorded that NVIDIA's NVFP4 row carried a footnote marker whose text we could not locate on the page, and we excluded that row from every comparison rather than guess. Re-reading the page on 29 December we found the footnotes: "Specification in sparse | dense." and "Specification in sparse. Dense is one-half sparse spec shown." The marker is not confined to the NVFP4 row — it is on *every* Tensor Core row, and absent from FP32 and FP64. That changed two figures in this article. The 250x spread is not "nothing but precision" as first written: 125x of it is precision and a further 2x is the sparsity assumption. The NPU comparison was 18,000x against the published INT8 figure and is 9,000x against the dense one. The dense column in the table is our arithmetic from NVIDIA's stated rule, not a figure NVIDIA prints. We record the error because it is the one this article is about: the headline number travelled and the superscript did not. See our [editorial policy](/editorial-policy/).
