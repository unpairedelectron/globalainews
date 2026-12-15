---
title: "GPU vs TPU vs NPU: Why the Headline Numbers Cannot Be Compared"
seoTitle: "GPU vs TPU vs NPU Explained: TOPS vs FLOPS"
description: "A Copilot+ laptop is rated 40 TOPS and an NVIDIA rack 720 PFLOPS. Those are different units. Here is what each chip is, and how to read the specs vendors publish."
category: "infrastructure"
image: "/images/articles/gpu-vs-tpu-vs-npu/hero.jpg"
imageAlt: "GPU vs TPU vs NPU: Why the Headline Numbers Cannot Be Compared"
tags: ["Hardware", "GPU", "NPU", "Inference"]
date: "2026-12-21T07:30:00Z"
takeaways:
  - "TOPS and FLOPS are not the same unit. Microsoft defines an NPU as doing \"more than 40 trillion operations per second (TOPS)\" — operations, not floating-point operations."
  - "The same NVIDIA rack is published at 720 PFLOPS and at 2,880 TFLOPS in the same table. The 250x gap is entirely which precision row you read."
  - "Normalised to one unit, the gap is still enormous: a 40 TOPS laptop NPU against the GB200 NVL72's 720 POPS at INT8 is about 18,000x."
  - "Google's Ironwood TPU is quoted at 4,614 TFLOPs per chip and 42.5 Exaflops for a 9,216-chip pod — the pod figure is just the chip figure multiplied out."
  - "For running a model locally, memory capacity decides what fits. Compute decides how fast it goes. Vendors lead with compute."
---
## The bottom line

Three kinds of chip now run AI workloads, and every vendor publishes a big number for theirs. A Copilot+ PC is advertised at **40+ TOPS**. [2] An NVIDIA GB200 NVL72 rack is advertised at **720 PFLOPS**. [1] Google's Ironwood TPU is advertised at **4,614 TFLOPs** per chip. [3]

You cannot line those three numbers up. Two of them are not even measured in the same kind of operation, and the third changes by a factor of 250 depending on which row of the vendor's own table you read.

This is not vendors being dishonest — all three publish their assumptions. It is that the headline figure travels and the footnote does not. Here is what each chip actually is, and how to read what is published about it.

## What each one is

**GPU — graphics processing unit.** Originally built for graphics, now the general-purpose workhorse of AI. A GPU is good at doing the same arithmetic to very large batches of numbers at once. It is the most flexible of the three: it trains models, serves them, and runs anything else you can express as dense linear algebra. NVIDIA's data-centre parts are the reference point for the whole industry.

**TPU — tensor processing unit.** Google's own accelerator, designed specifically for neural-network maths rather than adapted from graphics. Google describes its seventh generation, Ironwood, as "specifically designed for inference" and aimed at "the massive computational demands of 'thinking models'". [3] TPUs are not sold as cards you install; you rent them in Google's cloud.

**NPU — neural processing unit.** A small, power-efficient accelerator built into a laptop or phone processor, for running models on the device without touching a network. Microsoft describes it as "a specialized computer chip for AI-intensive processes like real-time translations and image generation". [2] Apple ships the equivalent as the Neural Engine — the current MacBook Pro silicon carries a 16-core Neural Engine. [4]

The division of labour is roughly: NPUs run small models on your device at low power, GPUs and TPUs run large models in data centres.

## The same rack, rated 250x apart

NVIDIA's specification table for the GB200 NVL72 publishes these figures for one rack: [1]

| Precision | GB200 NVL72 |
|---|---|
| NVFP4 Tensor Core | 1,440 \| 720 PFLOPS |
| FP8/FP6 Tensor Core | 720 PFLOPS |
| INT8 Tensor Core | 720 POPS |
| FP16/BF16 Tensor Core | 360 PFLOPS |
| TF32 Tensor Core | 180 PFLOPS |
| FP32 | 5,760 TFLOPS |
| FP64 / FP64 Tensor Core | 2,880 TFLOPS |

Read the top and the bottom. The same hardware is **720 PFLOPS** at FP8 and **2,880 TFLOPS** at FP64 — a factor of 250, from nothing but the precision of the numbers being multiplied. Lower precision means fewer bits per number, which means more numbers moved and multiplied per second.

The NVFP4 row publishes two figures rather than one, carrying a footnote marker. We did not find the footnote text on the page and so do not interpret the pair here; every comparison above uses the unambiguous single-value rows.

This is the same lesson as model filenames: the number is real, but it is a number *about a specific configuration*, and the configuration is what the headline drops.

## TOPS is not FLOPS

The NPU figure is a different measurement, not a smaller one of the same kind.

Microsoft's own wording is precise: a Copilot+ PC NPU "can perform more than 40 trillion operations per second (TOPS)". [2] **Operations**, not floating-point operations. TOPS almost always refers to 8-bit integer arithmetic, which is what on-device models mostly use.

NVIDIA makes the same distinction in its own table. Look again at the INT8 row: it is quoted as **720 POPS** — peta *operations* per second — while every floating-point row is quoted in FLOPS. [1] The vendor is telling you these are different units; the marketing copy downstream is what flattens them.

So what happens if you do compare like with like? Take Microsoft's 40 TOPS and NVIDIA's INT8 row, both integer operations:

- Copilot+ PC NPU: **40 trillion** operations per second [2]
- GB200 NVL72 rack: **720 quadrillion** operations per second [1]

That is roughly **18,000x**. The honest comparison is not flattering to the laptop, and it should not be — one is a chip inside a thin laptop running on battery, the other is a liquid-cooled rack. The point is that you had to normalise the units before the comparison meant anything at all.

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
- **What the NVFP4 pair means.** NVIDIA publishes two numbers in that row with a footnote we could not resolve on the page, so we left it out of every comparison.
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

Memory capacity first, for what fits. Then compute at the precision you will really use — which for inference is usually FP8 or INT8, not FP64.

## Sources

**Primary**

1. NVIDIA, *GB200 NVL72* product page — the full specification table quoted here, including the NVFP4, FP8/FP6, INT8 (quoted in POPS), FP16/BF16, TF32, FP32 and FP64 rows for both the rack and the Grace Blackwell Superchip, the 13.4 TB HBM3E rack memory and 372 GB per superchip. Accessed 15 December 2026. https://www.nvidia.com/en-us/data-center/gb200-nvl72/
2. Microsoft, *NPU devices and Copilot+ PCs* (Windows AI documentation) — the description of an NPU as "a specialized computer chip for AI-intensive processes like real-time translations and image generation", the definition of its rating as "more than 40 trillion operations per second (TOPS)", and the 40+ TOPS requirement for Windows AI features. Accessed 15 December 2026. https://learn.microsoft.com/en-us/windows/ai/npu-devices/
3. Google, *Ironwood: The first Google TPU for the age of inference* — the per-chip peak compute of 4,614 TFLOPs, 192 GB HBM per chip described as "6x that of Trillium", the 9,216-chip pod at 42.5 Exaflops, the "specifically designed for inference" positioning and the "nearly 30x more power efficient" comparison against the 2018 Cloud TPU. Accessed 15 December 2026. https://blog.google/products/google-cloud/ironwood-tpu-age-of-inference/
4. Apple, *MacBook Pro technical specifications* — the 16-core Neural Engine and the memory bandwidth figures for the current silicon. Accessed 15 December 2026. https://www.apple.com/macbook-pro/specs/

## Methodology note

Research and drafting for this article were AI-assisted. Every performance figure is quoted from the vendor's own specification page or documentation, read on 15 December 2026, and is labelled with which vendor published it. All of them are **peak theoretical** figures: we ran no benchmark, and nothing here should be read as measured throughput on a real workload. The 250x figure is arithmetic on two rows of NVIDIA's own published table (720 PFLOPS at FP8 against 2,880 TFLOPS at FP64) and the roughly 18,000x figure is arithmetic on Microsoft's 40 TOPS against NVIDIA's 720 POPS INT8 row — we state these as our own calculations from published numbers, not as vendor claims. We verified that Google's stated 42.5 Exaflops per pod is exactly 9,216 multiplied by its stated 4,614 TFLOPs per chip, and we say so because it tells the reader what kind of figure the pod number is. NVIDIA's NVFP4 row publishes two values with a footnote we could not locate on the page; we quote the row as published and excluded it from every comparison rather than guess what the pair means. See our [editorial policy](/editorial-policy/).
