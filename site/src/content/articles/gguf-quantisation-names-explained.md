---
title: "The File Called Q4_K_M Holds More Weights in Q5_K: GGUF Quantisation Names Explained"
seoTitle: "GGUF Quantisation Explained: Q4_K_M, IQ4_NL"
description: "We read two real GGUF builds tensor by tensor. The \"1-bit\" one is 2.99 bits per weight and holds eleven different precisions. Here is what these names actually tell you."
category: "models"
image: "/images/articles/gguf-quantisation-names-explained/hero.jpg"
imageAlt: "The File Called Q4_K_M Holds More Weights in Q5_K: GGUF Quantisation Names Explained"
tags: ["Quantisation", "Open weights", "Local AI", "GGUF"]
date: "2026-12-18T07:30:00Z"
takeaways:
  - "Quantisation names describe a recipe, not a bit-width. We measured Qwen4-35B-A3B's \"UD-IQ1_S\" build at 2.99 bits per weight — three times what \"1-bit\" implies."
  - "Only 22.9% of the weights in the UD-Q4_K_M file are actually Q4_K. The largest block, 36.3%, is IQ4_NL, and 25.3% is Q5_K — a higher precision than the name."
  - "This is documented behaviour, not a publisher's trick: llama.cpp provides a --pure flag precisely to \"disable k-quant mixtures\", and notes that without it the policy \"can retain other formats, including higher-precision embeddings or output tensors\"."
  - "llama.cpp's own table puts Q4_K_M at 4.8944 bits per weight and Q8_0 at 8.5008 for Llama-3.1-8B. Every type measures larger than its name."
  - "Ignore the label and read the file size. It is the only figure in the repository that directly answers \"will this fit?\""
---
## The bottom line

If you run open models locally you have met a filename like `Qwen4-35B-A3B-UD-Q4_K_M-00001-of-00002.gguf` and had to guess what the middle part means. The usual reading is that `Q4` means four bits per weight, so the file should be about half the size of an eight-bit build and a quarter of a 16-bit one.

That reading is wrong, and not by a rounding error.

We read the tensor headers of two real GGUF builds of Qwen4-35B-A3B directly from Hugging Face. In the file named `UD-Q4_K_M`, **only 22.9% of the weights are stored as `Q4_K`**. The largest single block, 36.3%, is `IQ4_NL`, and another 25.3% sits in `Q5_K` — a *higher* precision than the name advertises. Nine different numeric types appear in one file. [4]

In the build named `UD-IQ1_S` — the one a reader would call "1-bit" — eleven types appear, only 22.9% of weights are in `IQ1_S` at all, and the whole file works out at **2.99 bits per weight**. [4]

These names are recipes, not measurements. Here is how to read them.

## What each part of the name means

Take `IQ4_XS` and `Q4_K_M` apart. Four things are being said.

**`Q` or `IQ`.** `Q` is a straightforward block quantisation: weights are stored in small blocks with a scale factor per block. `IQ` types additionally use an *importance matrix* — llama.cpp's `--imatrix` flag supplies "data in file_name as importance matrix for quant optimizations" — which is a measurement of which weights matter most, taken by running real text through the model before quantising. [1] The accuracy cost of quantising, llama.cpp notes, "can be minimized by using a suitable imatrix file". [1]

**The number.** This is the nominal bit-width of the *dominant* tensor type, not of the file. It is the single most misread character in the name.

**`K`.** The "k-quant" family, which stores weights in super-blocks with a two-level scale. A `_K` in the name tells you the layout, not the precision.

**`_S`, `_M`, `_L`, `_XL`, `_XS`, `_XXS`.** Small, medium, large and so on — these select *how much* of the model is kept at a higher precision than the headline number. They are the part of the name that actually moves the file size within a given bit-level, and they are why `Q4_K_S` and `Q4_K_M` are different downloads.

A `UD-` prefix, as on most of the Qwen4 files, marks Unsloth's own dynamic recipes rather than a stock llama.cpp preset.

## Why a "4-bit" file is never four bits

llama.cpp publishes measured figures for Llama-3.1-8B, and every row comes in above its name: [1]

| Quant type | bits/weight | size (GiB) |
|---|---|---|
| `IQ1_S` | 2.0042 | 1.87 |
| `IQ2_XXS` | 2.3824 | 2.23 |
| `Q3_K_M` | 3.9960 | 3.74 |
| `IQ4_XS` | 4.4597 | 4.17 |
| `Q4_K_M` | 4.8944 | 4.58 |
| `Q6_K` | 6.5633 | 6.14 |
| `Q8_0` | 8.5008 | 7.95 |
| `F16` | 16.0005 | 14.96 |

A "1-bit" quant is two bits per weight. A "4-bit" quant is 4.89. An "8-bit" quant is 8.5.

The reason is documented rather than hidden. llama.cpp ships a `--pure` flag whose entire purpose is to "disable k-quant mixtures and quantizes all tensors to the same type", and the documentation is explicit that this is not the default: without `--pure`, "the usual tensor-selection policy can retain other formats, including higher-precision embeddings or output tensors". [1] Even with it, `--pure` "requests the same quantization type for quantizable tensors; it does not quantize every tensor in a model". [1]

So a normal GGUF build is a deliberate mixture. Some tensors — embeddings and the output layer especially — are far more sensitive to precision loss than the bulk of the feed-forward weights, and the recipes spend bits where they buy the most quality.

## What is actually inside two files

Here is the composition we measured, by share of weights, reading the GGUF tensor headers over the network rather than downloading the weights. [4]

| Type present | in `UD-IQ1_S` | in `UD-Q4_K_M` |
|---|---|---|
| `IQ4_NL` | 37.2% | 36.3% |
| `Q5_K` | 0.7% | 25.3% |
| `Q4_K` | 4.5% | 22.9% |
| `IQ1_S` | 22.9% | — |
| `IQ2_XXS` | 22.9% | — |
| `IQ4_XS` | — | 7.6% |
| `IQ1_M` | 7.6% | — |
| `Q8_0` | 0.3% | 4.0% |
| `Q6_K` | — | 3.8% |
| `IQ2_XS` | 3.8% | — |
| `BF16` | 0.1% | 0.1% |

Read the `UD-Q4_K_M` column again. More of that model is stored in `Q5_K` than in `Q4_K`, and the plurality type is a 4-bit non-linear format the name never mentions.

The `UD-IQ1_S` column is the more striking one. The build people reach for when a model will not otherwise fit stores over a third of its weights at `IQ4_NL` — around 4.5 bits — while the genuinely 1-bit portion is under a quarter. That is why it lands at 2.99 bits per weight rather than near 1.

## The part that does not shrink

There is a second way to see this, and it needs no header parsing at all.

The Qwen4-35B-A3B GGUF repository holds 57 GGUF files: **23 quantisation directories**, a separate `MTP` directory for the multi-token-prediction weights, and three `mmproj` files at the repository root, which hold the multimedia projector rather than a build of the model. Most of the quantisation builds are split into two shards. [3] Shard one varies with the quant level, from 9.08 GiB up to 23.02 GiB. Shard two does not: it is **byte-identical — 11,520,258,240 bytes, or 10.73 GiB — in fifteen different builds**, from `UD-IQ1_S` all the way through `UD-Q4_K_XL`. [3]

Whether you choose the "1-bit" build or the "4-bit" build, you download the same 10.73 GiB block, to the byte. The two measurements agree: roughly 21 billion weights at `IQ4_NL`'s ~4.5 bits comes to about 11 GiB, which is that shard. [3] [4]

For the smallest build that block dominates. `UD-IQ1_S` is 19.81 GiB in total, and 10.73 GiB of that — **54%, more than half the download** — is the shard that is identical in every one of the fifteen builds. This is the practical reason the aggressive quants deliver less size saving than their names promise: a large, precision-sensitive part of the model is coming with you regardless.

## How to choose, for a given amount of memory

The useful move is to stop reading the label and read the file size, because that is the number that answers the question you actually have. Our measurements for this model: [3]

| Build | Total size | bits/weight |
|---|---|---|
| `UD-IQ1_S` | 19.81 GiB | 2.99 |
| `UD-Q2_K_XL` | 25.78 GiB | 3.90 |
| `UD-IQ4_XS` | 29.84 GiB | 4.51 |
| `UD-Q4_K_M` | 32.77 GiB | 4.95 |
| `UD-Q5_K_M` | 39.47 GiB | 5.97 |
| `UD-Q6_K` | 47.45 GiB | 7.17 |
| `Q8_0` | 55.87 GiB | 8.45 |
| `BF16` | 105.06 GiB | 15.88 |

Three practical notes. First, download size is a floor for memory, not the requirement: llama.cpp's documentation states that "memory and disk requirements are the same" for a loaded model, before any key-value cache or context. [1] Budget headroom on top.

Second, on a 32 GB machine this model is a `UD-IQ4_XS` or smaller proposition, not a `Q4_K_M` one, and no amount of reading the name would have told you that — 29.84 GiB against 32.77 GiB is the whole decision.

Third, bigger is not always slower in the way you expect. llama.cpp's measurements show text generation at 79.73 tokens/second for `IQ1_S` against 50.93 for `Q8_0` and 29.17 for `F16`, but prompt processing barely moves across the range, from 858.88 to 865.09 to 923.49 tokens/second. [1] The size you pick changes generation speed far more than it changes how fast your prompt is read.

## What we don't know

- **Quality.** We measured sizes and types, not accuracy. llama.cpp reports accuracy loss in perplexity and KL-divergence terms and says it "may introduce some accuracy loss", but we have not run any evaluation of these builds and do not publish a quality ranking. [1]
- **Which specific tensors got which type.** We aggregated by type across the whole model. We did not map individual layers, so we cannot say for this model which tensors the recipe protected.
- **Whether the same shares hold for other models.** These are two files from one repository. The mechanism is general and documented; the exact percentages are not.
- **Runtime memory.** Peak memory depends on context length, batch size, key-value cache precision and offloading. We measured files.

## FAQ

### Is a Q4_K_M file four bits per weight?

No. llama.cpp measures `Q4_K_M` at 4.8944 bits per weight for Llama-3.1-8B, and we measured 4.95 for Qwen4-35B-A3B. The number in the name is the nominal width of the dominant tensor type, and a normal build mixes several types deliberately. [1] [4]

### What is the difference between Q4 and IQ4?

`IQ` types are quantised using an importance matrix — a measurement of which weights matter most, gathered by running text through the model first. llama.cpp exposes this as `--imatrix` and notes that accuracy loss "can be minimized by using a suitable imatrix file". [1]

### Does `_S` or `_M` mean small or medium quality?

It selects how much of the model is held above the headline bit-width, which shows up as file size. `Q4_K_S` and `Q4_K_M` are different downloads of the same nominal precision.

### Which build should I download?

Take your available memory, subtract headroom for context and the key-value cache, and pick the largest build whose file size fits. Read the sizes in the repository rather than inferring them from the names.

### Why is the official repository not a GGUF?

Most publishers ship safetensors and leave GGUF conversion to the community, which is why a community repository can out-download the official one many times over. We measured that gap for this model in our piece on [what a model's name tells you about its size](/article/model-names-vs-actual-size/).

## Sources

**Primary**

1. llama.cpp, `tools/quantize/README.md` — the measured bits/weight and size table for Llama-3.1-8B, the memory and disk requirements table, the `--pure`, `--imatrix`, `--token-embedding-type` and `--output-tensor-type` flag descriptions, the statement that the default policy "can retain other formats, including higher-precision embeddings or output tensors", and the prompt-processing and text-generation throughput figures. Accessed 15 December 2026. https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md
2. ggml, `include/ggml.h` — the authoritative `ggml_type` enumeration used to resolve the numeric tensor types in GGUF headers to names (`GGML_TYPE_Q4_K = 12`, `GGML_TYPE_Q5_K = 13`, `GGML_TYPE_IQ1_S = 19`, `GGML_TYPE_IQ4_NL = 20`, `GGML_TYPE_IQ4_XS = 23`, `GGML_TYPE_IQ1_M = 29`). Accessed 15 December 2026. https://github.com/ggml-org/ggml/blob/master/include/ggml.h
3. Hugging Face repository file tree for `unsloth/Qwen4-35B-A3B-GGUF` — the 57 GGUF files, the 23 quantisation directories alongside the `MTP` directory and the three root-level `mmproj` files, and every file size quoted here, read from the Hub's own file metadata. Accessed 15 December 2026; re-measured 18 December 2026. https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF
4. Hugging Face, *GGUF* (Hub documentation) and the `@huggingface/gguf` remote parser it documents — used to read the tensor tables of the `UD-IQ1_S` and `UD-Q4_K_M` builds over the network. Accessed 15 December 2026. https://huggingface.co/docs/hub/gguf

## Methodology note

Research and drafting for this article were AI-assisted. The composition figures are our own measurements, not vendor claims: we read the GGUF tensor headers of both shards of the `UD-IQ1_S` and `UD-Q4_K_M` builds of `unsloth/Qwen4-35B-A3B-GGUF` on 15 December 2026 using the `@huggingface/gguf` parser Hugging Face documents, aggregated element counts by tensor type, and resolved the numeric type codes against the `ggml_type` enumeration in `ggml.h` rather than from memory. File sizes are the `lfs.size` values in the Hub's file tree, and bits per weight is that total divided by the 56,823,261,843-parameter count the Hub reports for Qwen's own repository, which makes it a per-published-parameter figure rather than a per-stored-element one. The Llama-3.1-8B table, the throughput numbers and every quoted sentence about quantisation behaviour are llama.cpp's own, and are labelled as such; we did not reproduce them. We did **not** measure output quality, and nothing here ranks these builds by accuracy — the sizes and types are what we can state from primary data. See our [editorial policy](/editorial-policy/).
