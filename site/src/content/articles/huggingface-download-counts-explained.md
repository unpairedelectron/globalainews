---
title: "Hugging Face Reports Two Download Numbers, and They Differ by More Than 100x"
seoTitle: "Hugging Face Downloads: Recent vs All-Time"
description: "The API returns a recent rolling count by default and a lifetime total only if you ask. On bert-base-uncased the two differ by 116x, which breaks most popularity rankings."
category: "models"
image: "/images/articles/huggingface-download-counts-explained/hero.jpg"
imageAlt: "Hugging Face Reports Two Download Numbers, and They Differ by More Than 100x"
tags: ["Hugging Face", "Open Weights", "Metrics", "Benchmarks"]
date: "2026-12-16T07:30:00Z"
takeaways:
  - "Hugging Face's model API returns `downloads`, a rolling recent count, by default. The lifetime total, `downloadsAllTime`, comes back only if you pass `?expand[]=downloadsAllTime`."
  - "The gap is not a constant. Measured on 16 December 2026: 116x on `bert-base-uncased`, 50x on `whisper-large-v3`, 30x on `all-MiniLM-L6-v2`, and exactly 1x on a repository created on 3 December."
  - "That makes any ranking mixing new and old models meaningless. A two-week-old repository's two numbers are identical, because the repository is younger than the window."
  - "A download is an HTTP request, including `HEAD`, to one of a few designated files. Every library can override which files those are, and the overrides are public code."
  - "For GGUF repositories every file counts, which Hugging Face says \"will double count downloads in the case a user performs cloning of a whole repository\"."
---
## The bottom line

If you have ever cited a Hugging Face download count — in a pitch deck, a model-selection memo, or a story about which open model is winning — you were probably citing one of two different numbers without knowing the other existed.

The Hub's model API exposes both. `downloads` is a rolling recent count and is what you get by default. `downloadsAllTime` is the lifetime total since the repository was created, and it is returned **only** if you explicitly request it. [3]

The two are not close. Measured on 16 December 2026, `google-bert/bert-base-uncased` reports 28,785,468 recent downloads and 3,327,334,276 all time — a factor of **116**. [3]

Worse, the multiplier is not stable across models, so you cannot mentally correct for it. It depends on how old the repository is and whether it is still being pulled. That is what makes "most downloaded model" lists unreliable: they almost always compare a number that means "this month" for a new model against the same field for a model that has been accumulating since 2022.

## What the two fields actually said today

Every figure below came from one API call per repository on 16 December 2026, requesting both fields and `createdAt`. [3]

| Repository | `downloads` (recent) | `downloadsAllTime` | Ratio | Created |
|---|---|---|---|---|
| `google-bert/bert-base-uncased` | 28,785,468 | 3,327,334,276 | **116x** | 2022-03-02 |
| `openai/whisper-large-v3` | 3,171,462 | 157,097,334 | **50x** | 2023-11-07 |
| `sentence-transformers/all-MiniLM-L6-v2` | 147,356,628 | 4,425,844,584 | **30x** | 2022-03-02 |
| `stabilityai/stable-diffusion-xl-base-1.0` | 4,690,871 | 137,325,922 | **29x** | 2023-07-25 |
| `unsloth/Qwen4-35B-A3B-GGUF` | 31,858,394 | 31,858,394 | **1x** | 2026-12-03 |
| `Qwen/Qwen4-35B-A3B` | 331,870 | 331,870 | **1x** | 2026-12-03 |

Two things fall straight out of that table.

**A new repository's two numbers are the same.** Both Qwen4-35B-A3B repositories were created on 3 December 2026 and measured on 16 December, so nothing has had time to age out of the recent window and the lifetime total and the recent count are identical to the digit. Any comparison between a two-week-old repository and one created in 2022 is comparing two different quantities.

**The ratio is itself a signal.** `bert-base-uncased` and `all-MiniLM-L6-v2` were created on the same day, and their ratios differ by nearly four times — 116 against 30. A high ratio means a model was downloaded enormously in the past and is pulled far less now. A low ratio means it is new, or still accelerating. BERT is a legacy workhorse; the MiniLM sentence encoder is still doing daily work at 147 million recent downloads.

## What counts as a download

This is the part that decides whether the number means anything at all.

A download is not a person getting a model. Hugging Face counts server-side, as it serves files, against a small set of designated **query files**: "Every HTTP request to these files, including `GET` and `HEAD`, will be counted as a download." [1]

A `HEAD` request retrieves no model data at all. It is what a cache check or a CI job does to see whether a file changed. Those count.

Which files are designated depends on the library. The documentation says the Hub looks by default at `config.json`, `config.yaml`, `hyperparams.yaml`, `params.json` and `meta.yaml`, and that individual libraries override this by declaring a `countDownloads` query. [1] Those overrides are public code, and reading them is the only way to know what a given model's count measures. [4]

They vary more than you would guess. The Adapters library counts `adapter_config.json`; ACE-Step counts one specific nested file, `ace_step_transformer/config.json`; several libraries count by file extension, such as `path_extension:"ckpt"` or `path_extension:"bin"`. [4]

The documentation's own example understates this. It says that "for the `nemo` library, all files with `.nemo` extension are used to count downloads". [1] The actual declaration counts `.nemo` files **or** `model_config.yaml` **or any file with a `.json` extension**. [4] A NeMo repository therefore registers downloads from several more request patterns than the docs describe.

The same page also disagrees with itself slightly on the default: one paragraph says the Hub "uses `config.json` as the default query file", the next lists five files. [1] Worth knowing if you are trying to reason precisely about a specific repository.

### The two special cases worth knowing

**GGUF.** Because the files are self-contained, all of them count: "GGUF files are self-contained and are not tied to a single library, so all of them are counted for downloads. This will double count downloads in the case a user performs cloning of a whole repository, but most users and interfaces download a single GGUF file for a given repo." [1] A GGUF repository shipping dozens of quantisations can therefore register many downloads per cloning user. This is the mechanism behind community GGUF repositories showing download counts orders of magnitude above the official weights, as we saw when [a model called 35B turned out to be a 113 GB download](/article/model-names-vs-actual-size/).

**Diffusers.** It has a hand-written filter that counts both library loads and direct UI downloads, matching `model_index.json`, `modular_model_index.json`, and top-level `.safetensors`, `.ckpt` and `.bin` files — explicitly filtering out nested weights "to avoid double counting downloads from the diffusers lib". [1]

## What this means if you are choosing a model

Three practical rules.

**Ask for both numbers.** One API call with `?expand[]=downloadsAllTime` gives you the lifetime total next to the default recent count. The ratio tells you whether a model is in current use or historically popular, which is usually the question you actually have.

**Never rank models of different ages on the default field.** If one repository is four days old and another is four years old, the default field is measuring a window for one and nothing like a window for the other.

**Treat the absolute number as a floor on noise, not a measure of adoption.** It counts `HEAD` requests, does not deduplicate users, and counts CI traffic. Hugging Face says so itself, and points organisations wanting to "exclude downloads from CI/CD pipelines" or "deduplicate users (i.e. count unique downloaders)" to Publisher Analytics' granular logs — available to an organisation for its own repositories, not to you for someone else's. [1][2]

For Indian teams the last point bites hardest, because the models in question are usually young. When we [compared the four Indian open-model families](/article/indian-open-ai-models-compared/), the choice of field changed which organisation looked most used: on recent downloads the translation and speech models dominate, while on lifetime totals Sarvam's 30B chat model outranks every Indian embedding model. Same repositories, same day, opposite conclusions.

If you are evaluating a model rather than counting it, the licence and the model card decide far more than the download number does — see [how to read an AI model card](/article/how-to-read-an-ai-model-card/).

## What we don't know yet

- **The exact length of the recent window.** Neither documentation page states it. The download-stats page explains how downloads are counted but never gives a period [1], and Publisher Analytics offers organisations a toggle between "All Time" and "Last Month" views, which is the clearest indication that the shorter measure is a month. [2] We therefore say "recent" rather than putting a number of days on an API field the documentation does not label.
- **Whether `downloadsAllTime` is ever revised downward.** We measured it once per repository. We did not track any repository over time, so we cannot say whether the lifetime figure only ever rises.
- **How often either figure refreshes.** Not stated on the pages we read.
- **What share of any count is automated traffic.** Not knowable from outside the publishing organisation, by Hugging Face's own description of what Publisher Analytics adds. [1][2]

## FAQ

### How do I get the all-time download count from the API?

Request it explicitly: `https://huggingface.co/api/models/<repo>?expand[]=downloadsAllTime`. The default response does not include it. You can ask for several fields in one call, for example `?expand[]=downloads&expand[]=downloadsAllTime&expand[]=createdAt`. [3]

### Does the number on a model page mean downloads of the weights?

Not necessarily. It counts requests to designated query files, which for many libraries is a small configuration file rather than a weight file. Hugging Face lists "distinguish `config.json` from model weights" as a reason an organisation might need Publisher Analytics' granular logs instead. [1]

### Why do community GGUF repositories show such huge counts?

Because every GGUF file in the repository counts, and these repositories often publish many quantisations of one model. Hugging Face states this "will double count downloads in the case a user performs cloning of a whole repository". [1]

### Does a high download count mean a model is good?

No, and it does not reliably mean it is widely used either. It counts `HEAD` requests and CI traffic and does not deduplicate users. [1] Read it as evidence that a model is wired into automated systems, not as a quality ranking.

### Which number should I quote?

Both, with the field name. "4.43 billion all-time, 147 million in the recent window" is a defensible sentence; "4.43 billion downloads" invites the reader to assume current usage, and "147 million downloads" invites them to assume a lifetime total.

## Sources

**Primary**

1. Hugging Face, *Models Download Stats* (Hub documentation) — how downloads are counted, the `GET`/`HEAD` rule, the default query files, the `countDownloads` override mechanism, the GGUF and `diffusers` special cases, and what Publisher Analytics adds. Read 16 December 2026. https://huggingface.co/docs/hub/models-download-stats
2. Hugging Face, *Publisher Analytics* (Hub documentation) — "Toggle between “All Time” and “Last Month” views", and the granular-logs feature for unique downloaders and excluding CI/CD traffic. Read 16 December 2026. https://huggingface.co/docs/hub/publisher-analytics
3. Hugging Face Hub model API — all download, ratio and `createdAt` figures in this article, measured with one request per repository both with and without `?expand[]=downloadsAllTime`. Read 16 December 2026. https://huggingface.co/api/models

**Supporting**

4. `huggingface.js`, `packages/tasks/src/model-libraries.ts` — the `countDownloads` declarations quoted here, including the `nemo`, `adapter-transformers` and ACE-Step entries. This is the file Hugging Face's own documentation links to as the definition of the per-library overrides. Read 16 December 2026. https://github.com/huggingface/huggingface.js/blob/main/packages/tasks/src/model-libraries.ts

## Methodology note

Research and drafting for this article were AI-assisted and checked against the cited sources. Every download figure was measured directly from the Hub API on 16 December 2026, one call per repository, requesting `downloads`, `downloadsAllTime` and `createdAt` together; the ratios are our arithmetic on those two fields and are rounded to whole numbers in the table. We did not use any third-party leaderboard or aggregator.

Both documentation pages are rendered client-side, so their text was read from the source Markdown that Hugging Face publishes in its `hub-docs` repository, which is what those pages render; the canonical URLs are cited above. The discrepancy we report between the documentation's `nemo` example and the actual `countDownloads` declaration was found by reading both, and we describe it as the documentation simplifying its own example rather than as an error in the counting.

We do not state the length of the recent window, because neither page we read gives one. See our [editorial policy](/editorial-policy/).
