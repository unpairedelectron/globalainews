# Social copy: India's DPDP Clock for AI Teams

URL: https://www.globalainews.in/article/dpdp-act-ai-teams-consent-withdrawal/

## WhatsApp Channel (≤60 words + link)

India's DPDP obligations for Data Fiduciaries are scheduled for 13 May 2027. Most AI teams read that as a consent-screen problem. It is mostly a data engineering problem: section 6(10) puts the burden on you to prove notice and consent, and withdrawal has to reach your vector store, not just your database.

https://www.globalainews.in/article/dpdp-act-ai-teams-consent-withdrawal/

## X (≤270 chars)

India's DPDP: Data Fiduciary duties land 13 May 2027.

s6(10): you must "prove that a notice was given" and consent given.

Not a checkbox. An audit trail, and withdrawal must reach your vectors.

https://www.globalainews.in/article/dpdp-act-ai-teams-consent-withdrawal/

## LinkedIn (≤120 words)

If you ship an AI product in India, 13 May 2027 is a data engineering deadline, not a legal one.

Two provisions decide that. Section 6(10) says that where consent is the basis of processing, "the Data Fiduciary shall be obliged to prove that a notice was given" and that consent was given. The burden is yours, so a `consented = true` column does not discharge it. You need a record of which notice, which purposes, when.

And the Act's own illustration has a fiduciary "itself cease, and... cause" its processor to cease on withdrawal. For an AI product that reaches caches, prompt logs, fine-tuning sets and vector indexes.

Consent withdrawal is a pipeline problem.

https://www.globalainews.in/article/dpdp-act-ai-teams-consent-withdrawal/

## Telegram

**India's DPDP clock for AI teams: what 13 May 2027 requires**

**The dates:**
• **13 Nov 2026** — Consent Manager registration framework came into effect; MeitY launched the dpbi.gov.in portal. Indian-incorporated companies, net worth not less than **₹2 crore**.
• **13 May 2027** — "the rights of Data Principals, the obligations of Data Fiduciaries, and the Board's inquiry and penalty processes" are scheduled to take effect.

**Why it's an engineering problem, not a UI one:**

**1. You have to prove it.** Section 6(10): where consent is the basis of processing, "the Data Fiduciary shall be obliged to prove that a notice was given... and consent was given". That is an evidentiary rule. Make consent an event log — notice version, purposes, timestamp — not a boolean.

**2. Withdrawal propagates.** The Act's illustration has the fiduciary "itself cease, and... cause" its processor to cease. For AI that means retrieval indexes, caches, prompt logs, fine-tuning and eval sets, and anything forwarded to a model provider.

**3. It can arrive from outside your product.** A Consent Manager is "a single point of contact" on an "interoperable platform" — so withdrawal may come via a registered third party, not your settings page.

**If you're named a Significant Data Fiduciary:** a DPO "based in India" and answerable to the board, an independent data auditor, and periodic Data Protection Impact Assessments. The Rules add "stricter checks while using new or sensitive technologies".

**Penalties:** up to ₹250 crore for failing reasonable security safeguards; ₹200 crore for breach-notification or children's-data violations; ₹50 crore otherwise.

https://www.globalainews.in/article/dpdp-act-ai-teams-consent-withdrawal/
