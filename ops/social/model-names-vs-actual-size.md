# Social copy: A Model Called 35B Is a 113 GB Download

URL: https://www.globalainews.in/article/model-names-vs-actual-size/

## WhatsApp Channel (≤60 words + link)

Qwen4-35B-A3B sounds like it should fit on a 24 GB card. The weights are a 113 GB download, and the checkpoint holds 56.8 billion parameters, not 35 billion. The name is not wrong — it just counts something different from what you have to store. Here is how to read a model's real size.

https://www.globalainews.in/article/model-names-vs-actual-size/

## X (≤270 chars)

"35B" in a model name is not what you download.

Qwen4-35B-A3B: the card says 35B active params. The safetensors index says 56.8B. BF16 weights: 113.6 GB.

All correct. All answering different questions.

https://www.globalainews.in/article/model-names-vs-actual-size/

## LinkedIn (≤120 words)

A practical note for anyone sizing hardware from a model name.

Qwen4-35B-A3B's own card reads "35B with 3B activated, plus 20B n-gram embedding and 2B MTP". Add those and you get the 56.8 billion parameters its safetensors index actually reports. The BF16 weights are a 113.6 GB download across 33 files; the official FP8 build is 60.2 GB.

So "35B" describes the routed expert path, not the checkpoint you store. None of the numbers are marketing — they just answer different questions.

If you are provisioning GPUs, read `safetensors.total` and the file tree, not the name. The article shows where both live on Hugging Face and how to check them yourself.

https://www.globalainews.in/article/model-names-vs-actual-size/

## Telegram

**A model called 35B is a 113 GB download**

Open-weight model names have stopped describing download size, and the gap is now large enough to wreck a hardware plan.

**Qwen4-35B-A3B, three numbers that are all correct:**
• The model card: "Number of Parameters: **35B** with **3B** activated, plus **20B** n-gram embedding and **2B** MTP"
• `safetensors.total` in the API: **56,823,261,843** parameters
• The actual file tree: **113.6 GB** (105.8 GiB) of BF16 weights across **33** safetensors shards

**Why they differ:** "35B" counts the routed expert path. The checkpoint also has to store the n-gram embedding table and the multi-token-prediction head, which the headline number leaves out. The architecture is `Qwen4MoeForConditionalGeneration` with **256 experts**, "8 Routed + 1 Shared" — only the active slice runs, but all of it has to be on disk.

**If you are buying GPUs:** the official FP8 build is **60.2 GB** (56.0 GiB) — roughly half, and the number most single-node plans should start from.

**A download-count trap in the same repo:** the community `unsloth/Qwen4-35B-A3B-GGUF` shows **7,423,061** downloads against the official repo's **63,617**. That is not 100x the popularity. Hugging Face counts every GGUF file separately, because GGUF files are self-contained and not tied to one library — its own docs say this "will double count downloads in the case a user performs cloning of a whole repository".

Apache-2.0, not gated, on all of the above.

https://www.globalainews.in/article/model-names-vs-actual-size/
