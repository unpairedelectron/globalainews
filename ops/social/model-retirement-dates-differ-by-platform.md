# Social copy: The Same Model Dies on Different Days

URL: https://www.globalainews.in/article/model-retirement-dates-differ-by-platform/

## WhatsApp Channel (≤60 words)

`gpt-4o-2024-08-06` shuts down on 14 January 2027 if you call OpenAI, and 14 April if you call Microsoft Foundry. Same version string, three months apart. And one Gemini model is listed as retired on Vertex AI while the Gemini API says it is not deprecated at all. The vendor's page only governs the vendor's endpoint.

https://www.globalainews.in/article/model-retirement-dates-differ-by-platform/

## X (≤270 chars)

A model ID has one end date per platform, not one.

gpt-4o-2024-08-06: 14 Jan 2027 at OpenAI, 14 Apr on Foundry.

gemini-2.5-flash-lite: retired on Vertex AI, live on the Gemini API.

https://www.globalainews.in/article/model-retirement-dates-differ-by-platform/

## LinkedIn (≤120 words)

If you call models through a cloud rather than the vendor's own API, the deprecation page you have bookmarked does not govern your calls.

Confirmed from the platforms' own docs on 10 December:

`gpt-4o-2024-08-06` — 14 January 2027 at OpenAI, 14 April 2027 on Microsoft Foundry. But `gpt-4o-transcribe-2025-03-20` retires the same day in both, so there is no constant offset to apply.

`gemini-2.5-flash-lite` — a 20 October 2026 retirement date on Vertex AI, while the Gemini API says it "is not deprecated and will continue to be served until further notice".

AWS puts it plainly: Bedrock dates "may differ from dates published by model providers".

Record the platform next to the model ID.

https://www.globalainews.in/article/model-retirement-dates-differ-by-platform/

## Telegram

**The same model dies on different days depending on where you call it**

Every deprecation page is scoped to one platform, and the headline rarely says so.

**Three months apart, same version string:**
• `gpt-4o` 2024-08-06 — **14 Jan 2027** at OpenAI, **14 Apr 2027** on Microsoft Foundry
• `gpt-4o` 2024-11-20 — 14 Jan 2027 at OpenAI, 14 Apr 2027 (Legacy) on Foundry
• `gpt-4o-mini` 2024-07-18 — 14 Jan 2027 at OpenAI, 14 Apr 2027 on Foundry

**But it is not a constant offset**, which is the trap:
• `gpt-4o-transcribe` 2025-03-20 — **26 Feb 2027 on both**
• `gpt-4o-mini-transcribe` 2025-12-15 — 26 Feb 2027 at OpenAI, **15 Jun 2027** on Foundry

So you cannot take the vendor's date and add a quarter.

**Google disagrees with Google.** On Vertex AI, `gemini-2.5-flash-lite` carries a retirement date of **20 October 2026** — already past. On the Gemini API, the same string: "`gemini-2.5-flash-lite` is not deprecated and will continue to be served until further notice through the API."

**A model that is retired and available at once.** Anthropic retired `claude-sonnet-4-5` on its own platforms on 30 November 2026 — and records that it "is available as a deprecated model on Amazon Bedrock".

**AWS says it in a note box:** "Model lifecycle dates are specific to Amazon Bedrock and may differ from dates published by model providers... For Amazon Bedrock usage, only the dates on the model card apply."

**Two things worth knowing:**
• Bedrock gives you a programmatic check (`modelLifecycle`) that Anthropic itself does not
• Bedrock's Legacy notice can be **45 days**, not six months, and only the model card says which

Record three fields, not two: model ID, **platform**, and that platform's date.

https://www.globalainews.in/article/model-retirement-dates-differ-by-platform/
