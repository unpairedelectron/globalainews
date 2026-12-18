# Social copy: LoRA's Alpha Is Not a Tuning Knob

URL: https://www.globalainews.in/article/lora-rank-alpha-explained/

## WhatsApp Channel (≤60 words)

LoRA scales its update by alpha ÷ rank, so the two are not independent dials. The paper's authors say plainly they "simply set α to the first r we try and do not tune it", because tuning alpha is roughly tuning the learning rate. And at a fixed budget, two weight types at rank 4 beat one at rank 8.

https://www.globalainews.in/article/lora-rank-alpha-explained/

## X (≤270 chars)

LoRA scales by α/r. Rank and alpha are one dial, not two.

From the paper: "we simply set α to the first r we try and do not tune it" — because tuning α ≈ tuning the learning rate.

GPT-3, WikiSQL, Wq+Wv: r=1 → 73.4, r=64 → 73.5.

https://www.globalainews.in/article/lora-rank-alpha-explained/

## LinkedIn (≤120 words)

If you are sweeping LoRA's alpha, you are running a learning-rate sweep with extra steps.

The update is scaled by α/r, so rank and alpha are coupled. The paper says it outright: "we simply set α to the first r we try and do not tune it", because "tuning α is roughly the same as tuning the learning rate".

Two results from the paper's own ablations on GPT-3 175B:

• Adapting Wq and Wv: rank 1 scored 73.4 on WikiSQL, rank 64 scored 73.5 — inside the stated ±0.5% band
• At a fixed 18M-parameter budget, Wq alone at r=8 scored 70.4; Wq plus Wv at r=4 scored 73.7

Your most important LoRA setting is target_modules, not r.

## Telegram

**LoRA's alpha is not a tuning knob**

LoRA scales its low-rank update by α/r. That means rank and alpha are not independent — raise r with alpha fixed and you have shrunk your adapter's contribution.

The authors were explicit: "we simply set α to the first r we try and do not tune it. When optimizing with Adam, tuning α is roughly the same as tuning the learning rate."

Two findings from their ablations on GPT-3 175B:

— Rank buys less than expected. Adapting Wq and Wv scored 73.4 at r=1 and 73.5 at r=64 on WikiSQL, inside a ±0.5% noise band. "To our surprise, a rank as small as one suffices."
— Spread beats depth. At a fixed 18M-parameter budget: Wq alone at r=8 → 70.4. Wq and Wv at r=4 → 73.7. Same parameters.

Also worth knowing: alpha = rank gives a scaling of 1, so the common "alpha = 2 × rank" is a deliberate doubling, not a default.

https://www.globalainews.in/article/lora-rank-alpha-explained/
