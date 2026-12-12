# Social copy: Four Model Cards, Four Things They Don't Tell You

URL: https://www.globalainews.in/article/reading-vendor-benchmark-tables/

## WhatsApp Channel (≤60 words)

A benchmark table answers two questions: who ran the number, and under what settings. We read four current model cards. Amazon answers the first. Sarvam answers the second. Qwen publishes its results as a picture. BharatGen's card returns a 401 — you cannot read it without an account. None answers both.

https://www.globalainews.in/article/reading-vendor-benchmark-tables/

## X (≤270 chars)

Who ran the number, under what settings? Four model cards:

Amazon — provenance, no settings
Sarvam — settings, no provenance
Qwen — results as a PNG
BharatGen — 401, unreadable

None answers both.

https://www.globalainews.in/article/reading-vendor-benchmark-tables/

## LinkedIn (≤120 words)

Before you compare two models on a benchmark table, check the key.

Four model cards read on 12 December:

**Amazon Ergo** is clearest on provenance: "† Result from an independently run public leaderboard. Unmarked cells: our runs." No sampling settings at all.

**Sarvam-30B** is clearest on settings — temperature, top_p and token limits per benchmark family — but never says who ran the eight competitors' scores.

**Qwen4-35B-A3B** cites third-party leaderboards per benchmark, then publishes the headline results as a PNG. You cannot copy, search or diff a picture.

**BharatGen** returns HTTP 401. The card is unreadable without an account.

None answers both questions.

https://www.globalainews.in/article/reading-vendor-benchmark-tables/

## Telegram

**Four model cards, four different things their benchmark tables don't tell you**

A benchmark table is a marketing document that happens to contain numbers. So the **key** matters more than the values. Two questions decide whether the numbers are usable: **who ran each one**, and **under what settings**.

We read four current cards on 12 December. Each answers one question well — a different one — and none answers both.

**Amazon Ergo — best on provenance.** Its key: "Bold: best open-weights score in each row. **† Result from an independently run public leaderboard. Unmarked cells: our runs.**" It also labels its own benchmark plainly — "FMR-Bench AI SWE, **our internal benchmark**". But not one sampling parameter, so no unmarked cell is reproducible. Note the scope too: "leading **open-weights** models", not leading models.

**Sarvam-30B — best on settings.** "All benchmarks are evaluated with a maximum context length of 65,536 tokens", then per family: reasoning at `temperature=1.0, top_p=1.0, max_new_tokens=65536`, agentic at `temperature=0.5`. Writing-Bench scored with "the official Writing-Bench critic model". That is enough to attempt a reproduction. What's missing: who ran the eight competitors' scores — Gemma, Mistral, OLMo, Nemotron, Qwen3, GLM, GPT-OSS. Self-run and cited are both fine; the reader cannot tell which.

**Qwen4-35B-A3B — good citations, unreadable numbers.** Footnotes name sources per benchmark: "Scores are cited from Artificial Analysis", "cited from the Mercor leaderboard", and "Work360: **Our built-in benchmark**". Careful work. Then the headline results are published as `score.png` — an image. You cannot copy it, search it, diff it against a later version, or have a screen reader read it. A table in text is a claim you can check; a table in an image is a picture of a claim.

**BharatGen Param-2 — you cannot read the card.** `HTTP 401`: "Access to model… is restricted. You must have access to it and be authenticated." A publicly funded model whose evaluation claims the public cannot read without handing over an email address.

**The reading routine:** find the key before the numbers; check the comparison set; spot the internal benchmark; look for temperature and token limits; check whether the table is text or an image.

https://www.globalainews.in/article/reading-vendor-benchmark-tables/
