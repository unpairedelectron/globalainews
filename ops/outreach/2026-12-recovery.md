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

## 2. Reddit r/developersIndia: India GPU prices (flair: Resources)

Title: **I compared published H100 prices in India: IndiaAI portal ₹153/hr vs ₹379–₹902 elsewhere**

> I've been tracking published, on-demand GPU prices for India, per GPU-hour, pre-tax, read from each provider's own rate card (checked 17 Dec):
>
> - IndiaAI Compute Portal: ₹153/hr (eligible, approved projects only, and that's *before* the up-to-40% subsidy)
> - E2E Networks: about ₹379/hr
> - Yotta Shakti Cloud: about ₹596/hr
> - AWS Mumbai: about ₹762/hr
> - Azure Central India: about ₹902/hr
>
> Caveats: these are list prices, GST is extra, and USD prices are converted at the ECB reference rate. Full table with H200, B200, A100 and L40S, plus sources for every row: https://www.globalainews.in/trackers/gpu-prices/ (CSV download on the page).
>
> Has anyone here actually got IndiaAI portal access approved? Curious how long it took.

## 3. Reddit r/OpenAI or r/LocalLLaMA: upcoming model shutdowns

Title: **Calendar of upcoming OpenAI and Claude model shutdowns (GPT-4o and GPT-4.1 go on 14 Jan)**

> I keep getting caught out by deprecations, so I put every announced date into one table, read from the vendors' own deprecation pages:
>
> - 6 Jan: tts-1, tts-1-hd, gpt-4o-mini-tts
> - 14 Jan: gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini
> - 20 Jan: gpt-realtime, gpt-audio, gpt-4o-realtime/audio (and minis)
> - 22 Jan: claude-opus-4-5
> - 26 Feb: whisper-1 and the gpt-4o transcribe models
>
> Each row has the recommended replacement and a link to the source: https://www.globalainews.in/trackers/model-retirements/
> CSV/JSON if you want to wire it into a check: https://www.globalainews.in/datasets/
>
> Tip: OpenAI's `GET /v1/models` returns a `shutdown_date` field, so you can automate this. Anthropic has no equivalent field.

## 4. Hacker News ("Show HN" on a weekday morning, US time)

Title: **Show HN: How many more tokens Indian languages cost (same text, 11 languages)**
URL: https://www.globalainews.in/tools/token-cost-calculator/
First comment: explain the method (UDHR Articles 1–3, tiktoken o200k_base and cl100k_base), the 1.4×–2.8× range, the limitation (other vendors' tokenizers differ), and that the data is CC BY.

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
