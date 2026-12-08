# Social copy: Hugging Face Reports Two Download Numbers

URL: https://www.globalainews.in/article/huggingface-download-counts-explained/

## WhatsApp Channel (≤60 words)

Hugging Face reports two download numbers, and the API only gives you one unless you ask. On `bert-base-uncased` they differ by 108 times. On a repository four days old they are identical. That is why "most downloaded model" rankings fall apart the moment you mix new models with old ones.

https://www.globalainews.in/article/huggingface-download-counts-explained/

## X (≤270 chars)

Hugging Face returns two download counts. You get the recent one by default.

bert-base-uncased: 30.8M recent, 3.32B all time. 108x.

A 4-day-old repo: identical.

https://www.globalainews.in/article/huggingface-download-counts-explained/

## LinkedIn (≤120 words)

If you have ever cited a Hugging Face download count, you cited one of two numbers.

`downloads` is a rolling recent count and is the API default. `downloadsAllTime` is the lifetime total and comes back only with `?expand[]=downloadsAllTime`.

Measured on 8 December: `bert-base-uncased` 30,839,803 recent against 3,320,128,658 all time — 108x. `whisper-large-v3` 54x. A repository created four days earlier: exactly 1x, because it is younger than the window.

So the multiplier is not a constant you can correct for, and any ranking mixing model ages is comparing two different quantities. The ratio is the useful part: high means historically huge, now declining.

https://www.globalainews.in/article/huggingface-download-counts-explained/

## Telegram

**Hugging Face reports two download numbers**

And the API hands you only one of them unless you know to ask.

• `downloads` — a rolling **recent** count. The default.
• `downloadsAllTime` — the **lifetime** total. Returned only with `?expand[]=downloadsAllTime`.

**Measured 8 December 2026, one call per repository:**
• `google-bert/bert-base-uncased` — 30,839,803 recent / **3,320,128,658** all time → **108x**
• `openai/whisper-large-v3` — 2,910,238 / 156,049,830 → **54x**
• `sentence-transformers/all-MiniLM-L6-v2` — 152,560,676 / 4,388,332,736 → **29x**
• `Qwen/Qwen4-35B-A3B` (created 3 Dec) — 133,411 / 133,411 → **1x**

**Why the 1x matters:** a repository younger than the window has nothing aged out, so both fields are identical to the digit. Comparing a four-day-old model with a four-year-old one on the default field compares two different quantities.

**The ratio is the signal.** `bert-base-uncased` and `all-MiniLM-L6-v2` were created the same day, yet sit at 108x and 29x. High ratio = historically enormous, pulled far less now. Low = new, or still accelerating.

**And a "download" is not a person.** It is an HTTP request — including `HEAD`, which fetches no model data — to a few designated files that each library can redefine. For GGUF repos every file counts, which Hugging Face says "will double count downloads in the case a user performs cloning of a whole repository".

Neither docs page states the window length. We say "recent" rather than inventing a number of days.

https://www.globalainews.in/article/huggingface-download-counts-explained/
