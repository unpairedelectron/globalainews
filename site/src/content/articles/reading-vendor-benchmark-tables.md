---
title: "Four Model Cards, Four Different Things Their Benchmark Tables Don't Tell You"
seoTitle: "How to Read a Vendor Benchmark Table"
description: "A benchmark table answers two questions: who ran the number, and under what settings. We checked four current model cards. Not one of them answers both."
category: "research"
image: "/images/articles/reading-vendor-benchmark-tables/hero.jpg"
imageAlt: "Four Model Cards, Four Different Things Their Benchmark Tables Don't Tell You"
tags: ["Benchmarks", "Evaluation", "Open weights", "Model cards"]
date: "2026-12-22T07:30:00Z"
takeaways:
  - "Two questions decide whether a benchmark table means anything: who ran each number, and with what sampling settings. Of four model cards read on 12 December 2026, none answered both."
  - "Amazon's Ergo card is the clearest on provenance: \"† Result from an independently run public leaderboard. Unmarked cells: our runs.\" It says nothing about settings."
  - "Sarvam's card is the clearest on settings, publishing temperature, top_p and token limits per benchmark family — but does not say who ran the eight competitors' scores."
  - "Qwen cites third-party leaderboards per benchmark and labels its own internal benchmark, but publishes the headline results as a PNG image, so the numbers cannot be copied or checked as text."
  - "BharatGen's card could not be read at all: the file returns HTTP 401, \"Access to model … is restricted. You must have access to it and be authenticated.\""
# Paused by the 12 Dec 2026 content audit: overlaps another page. To be merged, not published as-is.
# 14 Dec 2026: MERGED. The four-card disclosure comparison now lives in
# how-to-read-an-ai-model-card as "The benchmark table: who ran it, and under what settings",
# with all four cards re-verified that day and cited as sources 6-9 there. Nothing of substance
# remains unmerged here. Do not publish this file; it is kept only as the working draft.
draft: true
---
## The bottom line

A benchmark table in a model card is a marketing document that happens to contain numbers. That is not an accusation — vendors are entitled to present their work — but it means the table's **key** matters more than its values.

Two questions decide whether the numbers are usable:

1. **Who ran each number?** The vendor's own run, or an independent leaderboard?
2. **Under what settings?** Temperature, token limits and scoring model change scores materially.

We read four current model cards on 12 December 2026 and checked both. **Each card answers one question well, a different one, and none answers both.** One could not be read at all.

## Amazon Ergo: the clearest on provenance

Ergo's card carries a table key most vendors do not bother with:

> "Ergo compared with leading open-weights models. Higher scores are better. The metric is under each benchmark name. **Bold: best open-weights score in each row. † Result from an independently run public leaderboard. Unmarked cells: our runs.**" [1]

That single line does real work. It tells you that an unmarked cell is Amazon running the benchmark itself, and it marks the exceptions. Most tables leave you to assume.

It is also explicit about its own benchmark. The highlights list "65.4% on FMR-Bench AI SWE, **our internal benchmark** of real engineering tasks" [1] — naming the thing as internal, rather than letting a reader assume FMR-Bench is a public standard.

What it does not give you: a single sampling parameter. Not a temperature, not a token limit. You cannot reproduce any unmarked cell from the card.

Note also the comparison set. The table is "Ergo compared with leading **open-weights** models" [1] — so a strong row says it beats other downloadable models, not that it beats a frontier closed model.

## Sarvam-30B: the clearest on settings

Sarvam's card runs the other way. Its Footnote section is the most reproducible disclosure of the four: [3]

> "**General settings**: All benchmarks are evaluated with a maximum context length of 65,536 tokens." [3]

Then per family: reasoning and maths benchmarks at `temperature=1.0, top_p=1.0, max_new_tokens=65536`; agentic benchmarks at `temperature=0.5, top_p=1.0, max_new_tokens=32768`; and for Writing-Bench, responses generated "using official Writing-Bench parameters" with scoring "performed using the official Writing-Bench critic model". [3]

That is enough to attempt a reproduction, which is more than most cards offer.

The gap is provenance. The Knowledge and Coding table compares Sarvam-30B against eight other models — Gemma 27B It, Mistral-3.2-24B, OLMo 3.1 32B Think, Nemotron-3-Nano-30B-A3B, Qwen3-30B-Thinking-2507, GLM 4.7 Flash and GPT-OSS-20B among them. [3] The card does not say whether those competitor scores were run by Sarvam under the settings it publishes, or cited from elsewhere. Both are legitimate; they mean different things, and the reader cannot tell which applies.

## Qwen4-35B-A3B: good citations, unreadable numbers

Qwen's card does the provenance work per benchmark, in footnotes: [2]

> "1. Terminal Bench 4.1, FrontierCode-AA 2.0, AA-Briefcase v1.1 and AutomationBench-AA: Scores are cited from Artificial Analysis.
> 2. APEX-Agents v1.1: Scores are cited from the Mercor leaderboard.
> 3. Work360: **Our built-in benchmark** for evaluating models' capabilities across industrial and professional workflows." [2]

That is careful: third-party sources named per benchmark, and the internal benchmark labelled as internal. There is even one settings note — ChartoGraphy scores "were obtained with `min_pixels` set to 4096×32×32". [2]

The problem is the format. The headline results are published as a **PNG image**, `score.png`, not as a table. [2] So the numbers cannot be copied, searched, diffed against a later version of the card, or read by a screen reader. A reader wanting to check a single score has to transcribe it by eye.

That is worth more than a style note. A table in text is a claim you can quote and verify; a table in an image is a picture of a claim.

## BharatGen Param-2: the card itself is behind a login

The fourth is the shortest finding. Requesting the model card returns:

> `HTTP 401` — "Access to model `bharatgenai/Param2-17B-A2.4B-Thinking` is restricted. You must have access to it and be authenticated to access it. Please log in." [4]

No benchmark discussion is possible, because the card is not readable without an account. This is consistent with what we found when we [compared the four Indian model families](/article/indian-open-ai-models-compared/): gating on Hugging Face follows the publisher, and every BharatGen repository we checked carries it. The practical effect here is that evaluation claims for a publicly funded model cannot be read by the public without signing in and handing over an email address.

## What to actually check, in order

From the four cards, a short reading routine:

1. **Find the key before the numbers.** If the table has no key, assume every unmarked cell is the vendor's own run. That is usually correct and rarely stated.
2. **Ask what the comparison set is.** "Leading open-weights models" is a different claim from "leading models". Ergo says which. [1]
3. **Look for an internal benchmark in the headline.** Two of these four label theirs plainly — Amazon's FMR-Bench and Qwen's Work360. [1][2] A benchmark the vendor built is not evidence against competitors; it is evidence about the vendor's priorities.
4. **Look for sampling settings.** If temperature and token limits are absent, the scores are not reproducible, no matter how precise they look. Only Sarvam publishes them here. [3]
5. **Check the format.** If the table is an image, you cannot verify or track it. [2]
6. **Check you can read the card at all** before you plan around it. [4]

## What this means for teams in India

The two Indian cards here land on opposite sides of the same problem, and both are fixable cheaply.

Sarvam publishes settings that let you attempt a reproduction, which is genuinely ahead of most vendors — adding one line on who ran the competitor scores would make its table among the best-disclosed anywhere. BharatGen's gating, meanwhile, means a model built with public money has evaluation claims the public cannot read without an account. Ungating the card alone, independent of the weights, would cost nothing and remove the objection.

For a team choosing between them, the sequence is the same as for any vendor: read the key, then decide how much the numbers can carry. For what to read in the rest of the card, see our guide to [reading a model card](/article/how-to-read-an-ai-model-card/); for what the licence then lets you ship, [Amazon's Ergo licence](/article/amazon-ergo-open-weights-licence/) is the instructive case.

## What we don't know yet

- **Who ran the competitor scores in Sarvam's tables.** The card gives settings but not provenance, and we did not ask. [3]
- **Whether the figures in Qwen's image match any text source.** We did not transcribe the PNG, so we make no claim about the values themselves — only about the format. [2]
- **What BharatGen's card says.** We could not read it. [4]
- **Whether any of these scores reproduce.** We ran no benchmark ourselves. This article is about disclosure, not about which model is better.

## FAQ

### Is a vendor running its own benchmarks a problem?

No, it is normal and often unavoidable. The problem is an unlabelled table, where a reader cannot tell a vendor's run from an independent leaderboard result. Ergo's key is the fix, and it is one line. [1]

### Why do sampling settings matter so much?

Because the same model at `temperature=1.0` and `temperature=0.5` is effectively two systems for scoring purposes, and a token limit can truncate long reasoning answers. Sarvam publishes `temperature=1.0, top_p=1.0, max_new_tokens=65536` for its reasoning set; without numbers like those, a score is not reproducible. [3]

### What is wrong with a benchmark the vendor built?

Nothing, if it is labelled. Both Amazon's FMR-Bench and Qwen's Work360 are described as internal on their own cards. [1][2] It becomes misleading only when an internal benchmark sits unmarked beside public ones and a reader assumes all the rows are comparable.

### Why does a results image matter?

Because you cannot quote, search, diff or machine-read it. If a card's numbers change between versions, a text table shows the change in a diff; an image does not. [2]

### Which of these four cards is best?

None is best overall, which is the finding. Ergo is best on provenance, Sarvam on reproducibility, Qwen on citation but worst on format, and BharatGen's cannot be assessed.

## Sources

**Primary**

1. Amazon Frontier Model Research, *Amazon Ergo* model card (`README.md`) — the benchmark table key including "† Result from an independently run public leaderboard. Unmarked cells: our runs", the "leading open-weights models" comparison scope, and the FMR-Bench AI SWE description. Read 12 December 2026. https://huggingface.co/Amazon-FMR/Ergo/raw/main/README.md
2. Qwen, *Qwen4-35B-A3B* model card (`README.md`) — the four benchmark footnotes citing Artificial Analysis and the Mercor leaderboard, the Work360 internal-benchmark description, the ChartoGraphy `min_pixels` note, and the results published as `score.png`. Read 12 December 2026. https://huggingface.co/Qwen/Qwen4-35B-A3B/raw/main/README.md
3. Sarvam AI, *Sarvam-30B* model card (`README.md`) — the Footnote section giving the 65,536-token context setting and the per-family sampling parameters, the Writing-Bench critic-model note, and the Knowledge and Coding comparison table. Read 12 December 2026. https://huggingface.co/sarvamai/sarvam-30b/raw/main/README.md
4. BharatGen, *Param2-17B-A2.4B-Thinking* model card — returned HTTP 401 with the message quoted above when requested without authentication. Checked 12 December 2026. https://huggingface.co/bharatgenai/Param2-17B-A2.4B-Thinking/raw/main/README.md

## Methodology note

Research and drafting for this article were AI-assisted and checked against the cited sources. All four model cards were requested as raw `README.md` files on 12 December 2026, and every quoted line was confirmed by searching the fetched text. The BharatGen result is the server's actual response to an unauthenticated request, quoted verbatim; we did not sign in, because the point being tested is what a reader can see without an account.

We ran no benchmark and transcribed no figures from Qwen's results image, so this article makes no claim about which model performs better — only about what each card discloses. Where a card is silent, we say it is silent rather than inferring a reason: a vendor that does not publish settings may still have run everything carefully.

The four cards were chosen because they are current, downloadable and cover different publishers; they are not a random sample, and we make no claim that they represent industry practice as a whole. See our [editorial policy](/editorial-policy/).
