---
title: "A Model Called 35B Is a 113 GB Download: How to Size an Open Model Properly"
seoTitle: "Model Names vs RAM: Sizing Open Models"
description: "Qwen4-35B-A3B's weight files total 113.6 GB, not the 70 GB its name implies. Here is what each part of these names means and how to work out what you actually need."
category: "models"
image: "/images/articles/model-names-vs-actual-size/hero.jpg"
imageAlt: "A Model Called 35B Is a 113 GB Download: How to Size an Open Model Properly"
tags: ["Open weights", "Quantisation", "Local AI", "MoE"]
date: "2026-12-15T07:30:00Z"
takeaways:
  - "The BF16 weight files for Qwen4-35B-A3B total 113.6 GB across 33 files, measured from Hugging Face's own file metadata — not the ~70 GB that \"35B\" implies."
  - "Its model card explains why: \"35B with 3B activated, plus 20B n-gram embedding and 2B MTP\". The reported parameter total is 56,823,261,843."
  - "The \"A3B\" part describes compute per token, not what you download or keep in memory. It is the least useful number for sizing hardware."
  - "Precision is the lever you control: the official FP8 build of the same model is 60.2 GB, roughly half."
  - "The repository with the shortest name may already be quantised — Amazon's Ergo headline repo declares base_model_relation: quantized, with the BF16 weights in a separate repo."
---
## The bottom line

Qwen released Qwen4-35B-A3B on 3 December. The name suggests a 35-billion-parameter model, which at two bytes per parameter would be about 70 GB of weights.

**The actual BF16 download is 113.6 GB**, across 33 safetensors files. That is measured from Hugging Face's file metadata, not estimated. [2]

Qwen is not hiding anything. Its model card says exactly what you are getting: "Number of Parameters: 35B with 3B activated, plus 20B n-gram embedding and 2B MTP". [1] Add those up and you get roughly 57 billion, which matches the parameter total the Hub reports for the repository: **56,823,261,843**. [2]

The problem is that the *name* is what travels. It appears in every roundup, every "can I run this locally?" thread and every hardware-budget conversation — and it understates the download by more than 60%.

This is the sizing problem in miniature. Here is how to read these names and get a number you can plan with.

## What each part of the name tells you

Take `Qwen4-35B-A3B` apart:

| Part | Means | Useful for |
|---|---|---|
| `35B` | Parameters in the transformer body — **not** the whole repository | Rough compute class; a floor, not a total |
| `A3B` | ~3B parameters activated per token | Speed and per-token cost. **Not** memory |
| (unstated) | "plus 20B n-gram embedding and 2B MTP" [1] | The 22B the name omits |

The third row is the one that bites. Qwen's architecture adds a 20-billion-parameter n-gram embedding and a 2-billion-parameter multi-token-prediction component, and both are in the weight files you download. The card lists them; the name does not.

The "A" number is the one most often quoted and the least useful for sizing. A mixture-of-experts model routes each token through a small fraction of its parameters — here "Number of Experts: 256" with "Number of Activated Experts: 8 Routed + 1 Shared" [1] — which is why a 57-billion-parameter model can generate tokens at the speed of a much smaller one. It tells you nothing about how large the file is.

**A caveat on memory specifically.** What we have measured is the download: 113.6 GB of weight files. How much has to sit in fast memory simultaneously depends on your serving stack and whether it can keep some experts elsewhere; Qwen points to SGLang, vLLM and TokenSpeed recipes for deployment. [1] We are not going to claim a single VRAM figure for every runtime, because that depends on the runtime. The download size is the floor you cannot argue with.

## Precision is the lever you actually control

The same model, published by the same team, at a different precision:

| Repository | Files | Total size |
|---|---|---|
| `Qwen/Qwen4-35B-A3B` (BF16) | 33 safetensors | **113.6 GB** (105.8 GiB) [2] |
| `Qwen/Qwen4-35B-A3B-FP8` | 33 safetensors | **60.2 GB** (56.0 GiB) [2] |

Roughly half, for one step down in precision, from the model's own authors. The Hub reports the same parameter total for both repositories, because the parameter count has not changed — only the bytes used to store each one. [2]

That arithmetic is the whole trick. Weight size is parameters × bytes per parameter. BF16 is two bytes; FP8 is one; four-bit formats are about half. So the question "will this fit?" is almost never about the model's name and almost always about which build you pull.

You can work the inference cost side of the same decision with our [token cost calculator](/tools/token-cost-calculator/), and the hosted-versus-self-hosted trade-off is in our [guide to hosted and open-weight models](/reports/hosted-vs-open-weight-models/).

## The shortest repository name may already be quantised

This is the trap that catches careful people, and we hit it ourselves while reporting on Amazon's Ergo release.

Amazon published Ergo in three precisions — MXFP4, MXFP8 and BF16. The repository with the plain name, `Amazon-FMR/Ergo`, is **the MXFP4 build**: its own metadata declares `base_model: Amazon-FMR/Ergo-bf16` and `base_model_relation: quantized`. [4] If you wanted the full-precision weights you needed `Ergo-bf16`, which is not the name anyone types first. We wrote about [that licence and that trap](/article/amazon-ergo-open-weights-licence/) on 14 December.

So before you download, check two fields on the model card's metadata: `base_model_relation`, which tells you whether this repository is a derivative, and the file list, which tells you what you are actually fetching. Neither is visible from the name.

## Most people are not using the official weights at all

Here is the number that reframes the whole question.

| Repository | Downloads | Likes |
|---|---|---|
| `unsloth/Qwen4-35B-A3B-GGUF` (community) | **30,442,817** | 3,895 |
| `Qwen/Qwen4-35B-A3B` (official, BF16) | 313,071 | 9,660 |
| `Qwen/Qwen4-35B-A3B-FP8` (official) | 207,607 | 1,058 |

All read from the Hub's API on 15 December 2026. [2] Every one of these repositories was created on 3 or 4 December, so each is younger than the thirty-day window that the Hub's default `downloads` field covers. Lifetime and thirty-day totals are identical for all five, so no repository here is flattered by a longer history than its rivals.

**The counting is not like-for-like, and the difference matters.** Hugging Face's documentation explains that it counts downloads using a set of "query files", and that "GGUF files are self-contained and are not tied to a single library, so all of them are counted for downloads. This will double count downloads in the case a user performs cloning of a whole repository, but most users and interfaces download a single GGUF file for a given repo." [3] It also notes that every request, "including GET and HEAD", is counted, and that deduplicating users or excluding CI/CD traffic requires Publisher Analytics. [3]

So the exact multiple is not trustworthy. The direction is: a community quantisation is being pulled far more than the model's own repositories, and that is consistent with how people actually run these models locally — one [GGUF file](/article/gguf-quantisation-names-explained/), through a tool that expects one.

Note too that likes and downloads point in opposite directions here. The official repo has the most likes (9,660) and a fraction of the downloads. Likes track attention; downloads track use.

## What you give up by taking the community build

Not a reason to avoid them — the GGUF ecosystem is why consumer hardware can run these models at all. But two costs are worth naming.

**Provenance.** You are trusting a third party's conversion. The quantisation settings, which tensors were kept at higher precision, and whether anything else changed are that publisher's choices, and the licence travelling with the weights is still the original one — Apache-2.0 in this case, for both the official and the `unsloth` repository. [2]

**Behaviour.** Among the most-downloaded variants of this model are builds whose names say plainly that safety behaviour has been removed: `AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF` at 11,152,849 downloads and `orcarouter/Qwen4-35B-A3B-abliterated-GGUF` at 447,540. [2] The uncensored build alone has been pulled roughly thirty-five times as often as Qwen's own repository. [2] If you pull "a GGUF of Qwen4" without reading the repository name, you may be deploying a model whose refusal behaviour was deliberately stripped. That is a different product from the one Qwen evaluated.

## A sizing checklist

1. **Ignore the name.** Read the reported parameter total on the model's Hub page, and the model card's own parameter breakdown — Qwen's names the 20B embedding and 2B MTP that the title omits. [1][2]
2. **Add up the weight files.** The file list gives you the real download. 113.6 GB is not a number you can infer from "35B". [2]
3. **Pick the precision deliberately**, and check `base_model_relation` so you know whether the repo you chose is already a derivative. [2][4]
4. **Treat the "A" number as a speed hint**, not a memory budget.
5. **Read the full repository name** before trusting a community build, and check what the publisher changed.
6. **Leave headroom** for the KV cache and runtime overhead on top of the weights, which grow with context length and concurrency.

## What this means for teams in India

Hardware is the binding constraint for most Indian teams experimenting with open weights, and it is priced in dollars. A 60 % error in the sizing estimate is the difference between a machine that works and a procurement decision you cannot undo.

The practical reading of the numbers above: the official FP8 build at 60.2 GB is a meaningfully different purchase from the BF16 at 113.6 GB, and a four-bit community build is different again. That choice, not the model's name, decides whether this runs on hardware you can afford.

It also strengthens a point we made when mapping [India's open AI models](/article/indian-open-ai-models-compared/): the most-used Indian models are small translation, speech and embedding models rather than large chat models, and sizing is a large part of why.

## What we don't know yet

- **How much VRAM a given runtime needs.** We measured download size, which is runtime-independent. Peak memory depends on the serving stack, offloading, quantisation at load time, KV cache and concurrency.
- **What the community builds changed.** We report their licences and [download counts](/article/huggingface-download-counts-explained/), not an audit of their conversion settings or behaviour. We have not tested any of them.
- **Whether the download comparison would survive deduplication.** Hugging Face says that requires Publisher Analytics, which we do not have. [3]
- **Quality cost of each precision.** Qwen publishes both BF16 and FP8 without, as far as we found, a published quality comparison between them. We make no claim about the gap.

## FAQ

### Why is a 35B model a 113 GB download?

Because the name describes the transformer body only. Qwen's card specifies "35B with 3B activated, plus 20B n-gram embedding and 2B MTP", and the Hub reports 56,823,261,843 parameters for the repository. At two bytes per parameter for BF16, that lands at the measured 113.6 GB. [1][2]

### What does the "A3B" in the name mean?

Roughly three billion parameters are activated for each token, because the model is a mixture of experts — 256 experts with "8 Routed + 1 Shared" activated. It governs speed and per-token compute, not download size or memory footprint. [1]

### How do I estimate the size myself?

Multiply the reported parameter count by bytes per parameter: 2 for BF16, 1 for FP8, about 0.5 for four-bit formats. Then check the actual file list, because the repository may contain extras or may already be a quantised derivative. [2]

### Should I download the official weights or a community GGUF?

If you are serving on GPUs with vLLM or SGLang, the official repositories are the straightforward choice. If you are running locally through a tool that expects a single GGUF file, a community build is usually the practical option — but read the full repository name, because some popular variants have had safety behaviour deliberately removed. [2]

### Is the community repo really downloaded 100 times more?

Treat the ratio as unreliable and the direction as real. Hugging Face counts every GGUF file in a repository, and warns this "will double count downloads in the case a user performs cloning of a whole repository", while adding that "most users and interfaces download a single GGUF file for a given repo". [3]

### Does a quantised build change the licence?

Not by itself. Both the official Qwen repositories and the `unsloth` GGUF report Apache-2.0. The licence travels with the weights, so check it on whichever repository you actually pull. [2]

## Sources

**Primary**

1. Qwen, *Qwen4-35B-A3B* model card on Hugging Face — the parameter breakdown "35B with 3B activated, plus 20B n-gram embedding and 2B MTP", the expert counts ("Number of Experts: 256", "8 Routed + 1 Shared"), and the deployment recipes. Accessed 15 December 2026. https://huggingface.co/Qwen/Qwen4-35B-A3B
2. Hugging Face model API and file trees for `Qwen/Qwen4-35B-A3B`, `Qwen/Qwen4-35B-A3B-FP8` and `unsloth/Qwen4-35B-A3B-GGUF` — the reported parameter total of 56,823,261,843 and its BF16/I64 breakdown, the measured safetensors totals of 113.6 GB and 60.2 GB, the Apache-2.0 licence fields, and the download and like counts. Accessed 15 December 2026. https://huggingface.co/api/models/Qwen/Qwen4-35B-A3B
3. Hugging Face, *Models Download Stats* (Hub documentation) — the query-file counting method, the GGUF handling and its double-counting caveat, the inclusion of GET and HEAD requests, and the Publisher Analytics requirement for deduplication. Accessed 15 December 2026. https://huggingface.co/docs/hub/models-download-stats
4. Amazon, *Amazon Ergo* model card and metadata on Hugging Face — the `base_model: Amazon-FMR/Ergo-bf16` and `base_model_relation: quantized` declarations on the headline repository. Accessed 15 December 2026. https://huggingface.co/Amazon-FMR/Ergo

## Methodology note

Research and drafting for this article were AI-assisted. The size figures are not estimates: they were computed on 15 December 2026 by summing the `lfs.size` of every `.safetensors` file in each repository's file tree as the Hugging Face API reports it, which is why they are given to one decimal place in both GB and GiB. The parameter totals and dtype breakdowns are the Hub's own reported values, and the parameter composition is quoted from Qwen's model card. Where we convert parameters to bytes we are doing arithmetic and say so, rather than presenting it as a vendor figure. We deliberately do **not** give a single VRAM requirement, because peak memory depends on the serving stack, offloading, KV cache and concurrency, and we have not benchmarked any runtime; the download size is what we can state independently of all that. The download comparison is presented with Hugging Face's own counting caveats quoted, and we say explicitly that the exact multiple is not trustworthy while the direction is. We have not downloaded, audited or tested any community build, and our references to "uncensored" and "abliterated" variants describe what their repository names and download counts state, not an assessment of their contents. See our [editorial policy](/editorial-policy/).
