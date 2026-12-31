# Outreach pack: December 2026 (recovery mode)

Ready to post. Every number below comes from our own datasets, checked on the date shown. Post from **your own accounts** (Reddit, LinkedIn and Hacker News penalise brand-new brand accounts), one item every day or two, and stay in the comments to answer questions. Never post the same text in two places.

Links:
- Model retirements: https://www.globalainews.in/trackers/model-retirements/
- Token calculator: https://www.globalainews.in/tools/token-cost-calculator/
- India GPU prices: https://www.globalainews.in/trackers/gpu-prices/
- Open datasets: https://www.globalainews.in/datasets/

---

## 1. LinkedIn (your personal profile), Indian-language token premium

> If you're building an AI chatbot for Indian users, here's a cost most people miss.
>
> AI APIs charge per token, and the same sentence uses more tokens in Indian languages than in English. We ran the same passage (Articles 1–3 of the UN Declaration of Human Rights, official translations) through OpenAI's current tokenizer:
>
> Hindi: 1.5× the tokens of English
> Bengali: 1.6×
> Tamil: 2.0×
> Telugu: 2.4×
> Punjabi: 2.8×
>
> So a Telugu support bot can cost roughly 2.4× more to run than the same bot in English. On the older GPT-4 tokenizer the gap was far bigger (Hindi needed 741 tokens versus 224 now), which is why the choice of model and tokenizer matters for Bharat-scale apps.
>
> Paste your own text and see the cost (it runs in your browser, nothing is uploaded): https://www.globalainews.in/tools/token-cost-calculator/
> The raw data is free under CC BY: https://www.globalainews.in/datasets/

## 2. Reddit r/developersIndia: what it costs to run your own model in India (flair: Resources)

*Rewritten 23 December 2026 around the new planner. Post only once it is live, at least a few days apart from item 3. Re-check the numbers on the page the same day: they move with list prices and the exchange rate.*

Title: **What it costs to run a 70B model yourself in India: about ₹2.9 lakh a month, and when an API is cheaper**

> I run a small AI news site that tracks published GPU prices in India, and I added a planner to it. Enter a model size and it works out how many GPUs hold it, what they cost a month at each provider's list price, and how many tokens an hour you'd need before renting beats an API.
>
> For a 70B model at 16-bit, running all day (list prices checked 23 Dec, before GST):
>
> - 4 × L40S at E2E Networks: about ₹2.94 lakh a month
> - 2 × RTX PRO 6000 at E2E Networks: about ₹3.41 lakh
> - 4 × H100 at E2E Networks: about ₹10.9 lakh
> - IndiaAI portal, approved projects only: from about ₹1.65 lakh, before any subsidy
>
> The cheapest of those only beats GPT-6.2 Sol's API price if you push about 1.1 million tokens an hour, every hour. That's on price alone: it says nothing about quality, or whether the server can keep up.
>
> The method and every source are on the page: https://www.globalainews.in/trackers/gpu-prices/#run-your-own
>
> Has anyone here had an IndiaAI application approved? How long did it take?

## 3. Reddit r/OpenAI: which of your models stop working in January (post before 6 January)

*Rewritten 23 December 2026 around the new checker and calendar feed. Dates re-read on both vendors' pages on 31 December: all correct, gpt-image-2 added. Best on Monday 4 January, evening in India. Check the subreddit's self-promotion rules first.*

Title: **GPT-4o and GPT-4.1 leave the API on 14 Jan, tts-1 on 6 Jan. I made a free checker: paste your code, see what breaks**

> I run a small AI news site. We keep a table of OpenAI and Anthropic shutdown dates, read from their own deprecation pages, and I've added two things to it:
>
> - **A checker.** Paste code or a config file and it lists every model ID that has a shutdown date, how many days are left, and the vendor's recommended replacement. It runs in your browser and nothing is uploaded.
> - **A calendar feed.** Subscribe in Google, Apple or Outlook and the dates show up as events.
>
> Next up:
>
> - 6 Jan: tts-1, tts-1-hd, gpt-4o-mini-tts
> - 14 Jan: gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini
> - 20 Jan: gpt-realtime, gpt-audio, gpt-4o-realtime/audio (and minis)
> - 22 Jan: claude-opus-4-5
> - 10 Feb: gpt-image-2
> - 26 Feb: whisper-1 and the gpt-4o transcribe models
>
> https://www.globalainews.in/trackers/model-retirements/#check
>
> These are the vendors' own API dates. Azure and Bedrock can differ. If I've missed one, tell me and I'll add it.

## 4. Hacker News ("Show HN" on a weekday morning, US time)

*Rewritten 23 December 2026 around the new token view. Post only once it is live, and not between Christmas and New Year, when few people are reading.*

Title: **Show HN: See how a tokenizer splits Hindi, Tamil and 8 other Indian languages**
URL: https://www.globalainews.in/tools/token-cost-calculator/

First comment:

> API pricing is per token, so the same sentence costs more in some languages. I ran one passage (UDHR Articles 1–3, official translations) through OpenAI's o200k_base: English takes 149 tokens, Hindi 224, Tamil about 2.0× English and Punjabi 421.
>
> The page shows the actual split. Pieces marked red are where a single character was cut across several tokens. Switch to the older cl100k_base and the same Punjabi passage needs 1,389 tokens, with most of it red.
>
> You can paste your own text. Counting runs in the browser with js-tiktoken. The limitation: Anthropic, Google and Mistral use their own tokenizers, so for their models the cost figures are estimates. The data is CC BY.

## 5. Pitch email to journalists (MediaNama, Inc42, Analytics India Magazine, The Ken)

Subject: **Data: Indian-language AI apps cost 1.5–2.8× more per message**

> Hi [name],
>
> I run Global AI News, an independent, source-linked AI publication from Pune. We measured something I haven't seen reported: because AI APIs bill per token, the same text costs more to process in Indian languages. Running the official UDHR translations through OpenAI's current tokenizer, Hindi needs 1.5× the tokens of English, Tamil 2.0×, Telugu 2.4× and Punjabi 2.8×. The previous-generation tokenizer was far worse: Hindi needed 5.0× the tokens of English.
>
> Method, full table and a free calculator: https://www.globalainews.in/tools/token-cost-calculator/
> The dataset is free to use under CC BY: https://www.globalainews.in/datasets/
>
> Happy to share more detail or run your own text samples.
>
> [Your name], Global AI News

Track what you send in the table below, so the newsroom doesn't repeat a pitch.

| Date | Where | Item | Link / result |
|---|---|---|---|

## 6. Reddit r/OpenAI (or HN comment thread): the replacement is not always a drop-in

*Drafted 21 December 2026. Both examples read from OpenAI's own deprecations page that day. Distinct from item 3: that one is the calendar, this one is the migration trap, so post them at least a week apart.*

Title: **PSA: OpenAI's "recommended replacement" for a deprecated model is sometimes a different API**

> Everyone plans for the shutdown date. Fewer people check what the replacement actually is. Two examples from OpenAI's own deprecations page, both live right now:
>
> **1. The text-to-speech models (6 Jan).** `tts-1`, `tts-1-hd` and `gpt-4o-mini-tts` are listed as replaced by `gpt-realtime-2.1-mini`. But OpenAI's page adds that the replacement "can't run on `/v1/audio/speech`" — you have to move to the Realtime API. It also warns that the generated speech "may not match your text word for word", and that if you need an exact reading you should compare the recording against the source text. That is not a model swap, it is a rewrite plus a QA step.
>
> **2. The realtime/audio family (20 Jan).** The full-size models go to `gpt-realtime-2.1` and `gpt-audio-1.5`. The *mini* models do not: `gpt-realtime-mini` and `gpt-4o-mini-realtime` go to `gpt-realtime-2.1-mini`. If you read the row quickly and pin the full-size replacement, you have quietly changed your cost and latency profile.
>
> The general point: budget for a re-test, not a rename. Parameters get dropped, endpoints move, and the output is not guaranteed to be identical.
>
> Dates and recommended replacements for every announced OpenAI and Anthropic shutdown, each row linked to its source: https://www.globalainews.in/trackers/model-retirements/
> CSV and JSON under CC BY if you want to wire it into CI: https://www.globalainews.in/datasets/
>
> One more thing from the same page that is worth knowing: a `model_not_found` error on its own does not confirm retirement — OpenAI says to check model availability before you stop retrying an ID.

**If asked "why should I trust your table":** every row links to the vendor page it came from, and the CSV carries the same source column. We re-read both vendors' deprecation pages every Monday and correct what has moved.

## 7. LinkedIn (your personal profile): the government is asking how to regulate AI

*Rewritten 31 December 2026: MeitY's paper came out on 24 December, so the 23 December version is out of date. Read against the official PDF and the MyGov page. Best on Wednesday 6 January. Do not post after 31 January, when comments close.*

> The Indian government is asking how AI should be regulated, and anyone can answer until 31 January.
>
> MeitY's consultation paper came out on 24 December. It is 20 pages long and ends with 26 questions. Three that matter if you build with AI:
>
> • If you fine-tune or rebrand someone else's model, when do you become responsible for it? (Question 8)
> • When an AI agent makes a payment or gives consent, who is accountable? (Question 9)
> • Does India need a dedicated AI law, or are changes to existing laws enough? (Question 6)
>
> The paper isn't law, and it doesn't choose an answer. What already applies is the deepfake rules, in force since 20 February 2026. The main data protection duties follow on 13 May 2027.
>
> To respond, email ai.regulation@meity.gov.in or use the MyGov portal, and say which question you're answering.
>
> We've explained the questions in plain language, with links to the official paper: https://www.globalainews.in/article/india-ai-consultation-paper-what-is-law/
>
> Which question would you answer first?

## 8. Reddit r/ClaudeAI or r/LocalLLaMA: the parameter your code still sends was removed

*Drafted 28 December 2026 from Anthropic's model-deprecations page, re-read that morning. Distinct from items 3 and 6: both of those are about models being switched off. This one is about a request parameter disappearing while every model you use keeps working, which is a different failure and arrives as a 400 rather than a `model_not_found`. Post at least a week apart from item 6.*

Title: **PSA: Anthropic removed `temperature`, `top_p` and `top_k` — and whether you get a 400 depends on your API version, not the date**

> Model deprecation gets all the attention. Parameter deprecation is quieter and can break you without a single model being retired.
>
> From Anthropic's own deprecations page: `temperature`, `top_p` and `top_k` are **removed in API version `2026-10-21`**, where they return a **400 error**.
>
> The part worth reading twice: this is tied to the API version you send, not to a calendar cutover. On earlier API versions the parameters still work — except that Claude 4.7 and later models, and Claude Mythos Preview, return an error when one is set to a non-default value. So the same code can be fine on one model and fail on another, on the same day, on the same API version.
>
> Anthropic's recommended path is to omit them and steer behaviour by prompting instead.
>
> Two practical consequences:
>
> 1. **Pinning an old API version is not a fix, it is a deadline.** It buys you time on older models only.
> 2. **A 400 is not always your bug.** If you are debugging a sampling parameter rejection, check the model generation before you check your payload.
>
> Anthropic's framing of the general case is worth quoting, because it names both routes: "A new model can reject a deprecated parameter, and a new API version can remove it for every model."
>
> We track this alongside the model shutdowns, each row linked to the vendor page it came from: https://www.globalainews.in/trackers/model-retirements/
> CSV and JSON under CC BY if you want it in CI: https://www.globalainews.in/datasets/

**If asked "is this new":** no — the API version is dated 21 October 2026. It is in our table because the question people ask is not "when was it announced" but "does my code still work", and a parameter removal does not show up in any model-shutdown calendar.

**Do not claim** that every Claude request now fails, or that the parameters are gone from every API version. Both are wrong and the page says so plainly.
