# Social copy: Google Reroutes Deprecated Model Calls

URL: https://www.globalainews.in/article/gemini-silent-model-reroutes/

## WhatsApp Channel (≤60 words + link)

OpenAI and Anthropic fail requests to retired models. Google doesn't. From 1 December, calls to gemini-2.5-pro are rerouted to a Flash model and billed at its rates — and Google's own notice lists breaking API changes. Nothing errors. Your code keeps running on a model you didn't choose.

https://www.globalainews.in/article/gemini-silent-model-reroutes/

## X (≤270 chars)

Anthropic: "Requests to retired models fail."
OpenAI: "no longer accepts requests."
Google: requests "automatically route to" another model, at its rates.

gemini-2.5-pro → gemini-3.8-flash, today.

https://www.globalainews.in/article/gemini-silent-model-reroutes/

## LinkedIn (≤120 words)

A hard failure is a gift. A silent substitution is not.

OpenAI and Anthropic both fail requests to a retired model. Google reroutes them. From 1 December, calls to `gemini-2.5-pro` "automatically route to gemini-3.8-flash and be billed at Gemini 3.8 Flash rates".

Two things make that worse than it sounds. The reroute moves you down a tier — Pro to Flash, and Flash to Flash-Lite. And Google's own notice lists the breaking changes you inherit: `thinking_level` replacing `thinking_budget`, removed sampling parameters, changed function calling and `thought_signature` validation.

Your monitoring sees HTTP 200 throughout.

Log the model ID from each response, not the one you sent, and alert when it changes.

https://www.globalainews.in/article/gemini-silent-model-reroutes/

## Telegram

**Google doesn't fail deprecated model calls. It reroutes them.**

**What changed on 1 December 2026** (Google's own words):
• `gemini-2.5-pro` → requests "automatically route to gemini-3.8-flash and be billed at Gemini 3.8 Flash rates"
• `gemini-2.5-flash` → routes to `gemini-3.5-flash-lite`
• 3 Dec: `gemini-omni-1.1-flash` → `gemini-omni-1.2-flash`

Note the direction: **Pro becomes Flash. Flash becomes Flash-Lite.** Not the next version of what you had — a cheaper class.

**The part that bites.** The same notices list "Breaking API changes": function calling and `thought_signature` validation, `thinking_level` replacing `thinking_budget`, and removed sampling parameters and prefilled model turns. Doing nothing routes you *into* those changes, with no error.

**Not every reroute is a trap**, and Google says which: the embedding reroute "uses the same API schema, pricing, and embedding space, so no other code changes or vector re-indexing are needed". Read the notice for your model; the mechanism alone tells you nothing.

**Prices:** Gemini 4 Carbon and Argon introductory rates ended 30 Nov — input $2 → $4, output $10 → $20 per 1M tokens. Gemini 3.8 Flash doubles on 1 Jan 2027.

**Also:** access to the 2.5 models is now limited to "users who have actively used them in the past".

https://www.globalainews.in/article/gemini-silent-model-reroutes/
