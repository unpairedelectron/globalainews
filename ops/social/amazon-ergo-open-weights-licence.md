# Social copy: Amazon Ergo's Licence

URL: https://www.globalainews.in/article/amazon-ergo-open-weights-licence/

## WhatsApp Channel (≤60 words + link)

Model licences have been getting tighter all year. Amazon just went the other way. Its Ergo licence permits you to "sublicense, and/or sell" the model, bans no distillation, and asks for a separate agreement only if you resell inference and clear $20m revenue. Building a product on it is explicitly carved out.

https://www.globalainews.in/article/amazon-ergo-open-weights-licence/

## X (≤270 chars)

Model licences got tighter all year. Amazon's Ergo licence went the other way.

Permits "sublicense, and/or sell". No distillation ban. A separate deal only if you resell inference and clear $20m.

https://www.globalainews.in/article/amazon-ergo-open-weights-licence/

## LinkedIn (≤120 words)

Two verbs in Amazon's new Ergo licence that other model licences spend paragraphs removing: *sublicense* and *sell*.

Amazon released a 1.1-trillion-parameter open-weights model on 1 December under terms that run opposite to this year's direction. There is no distillation ban — the only training-related restriction is on reconstructing the training data. And the commercial gate is pointed at competitors, not builders: a separate agreement is needed only if you operate a "Model as a Service business" *and* clear US$20m group revenue. Internal use, and using the model to power your own product, are explicitly carved out.

It is still not open source: a custom licence with a binding acceptable-use policy.

But direction of travel matters.

https://www.globalainews.in/article/amazon-ergo-open-weights-licence/

## Telegram

**Amazon's Ergo licence runs the opposite way to the rest of the industry**

**The model** (Amazon's own figures): mixture-of-experts, "1.1 trillion parameters in total" using "only 55 billion of them for each token", 1M-token context, 128K max output. On Bedrock: 400+ output tokens/sec on Trainium3, $1 per million input / $3 output. Self-host with SGLang or vLLM.

**The licence grant** permits you to "use, run, deploy, copy, fine-tune or otherwise modify, merge, publish, distribute, **sublicense, and/or sell** copies of the Model". That wording is close to MIT.

**The commercial gate is aimed at rivals, not builders.** A separate agreement with Amazon is required only if **both**: you operate a "Model as a Service business" (providing third parties model access for inference or fine-tuning via API or hosted endpoint) **and** group revenue exceeds **US$20,000,000** in any 12 months. Explicitly excluded: internal use, research, and "use of the Model as a component to power features of the Licensee's own product".

**No distillation ban.** The only training-related restriction is on attempting to "reverse engineer or reconstruct the data used to train Amazon Ergo".

**But it is not open source.** Custom licence (`license: other`), with an Acceptable Use Policy as a binding condition — including no circumventing "safety measures or model alignment", and a statement that Ergo "is not intended, designed, or validated for any use classified as high-risk under Article 6 of the EU AI Act".

**Two practical notes.** The repo `Amazon-FMR/Ergo` is the **MXFP4** build, not bf16 — check `Ergo-bf16` if you want full precision. And the benchmark table's own key says "Unmarked cells: our runs".

https://www.globalainews.in/article/amazon-ergo-open-weights-licence/
