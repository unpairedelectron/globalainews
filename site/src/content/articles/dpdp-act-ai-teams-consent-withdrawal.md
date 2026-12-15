---
title: "India's DPDP Clock for AI Teams: What 13 May 2027 Actually Requires"
seoTitle: "DPDP Act for AI Teams: The May 2027 Date"
description: "Consent manager registration opened on 13 November 2026. The obligations that bite on AI products arrive on 13 May 2027 — and the burden of proving consent sits with you."
category: "policy"
image: "/images/articles/dpdp-act-ai-teams-consent-withdrawal/hero.jpg"
imageAlt: "India's DPDP Clock for AI Teams: What 13 May 2027 Actually Requires"
tags: ["DPDP Act", "India AI", "Privacy", "Compliance"]
date: "2026-12-13T07:30:00Z"
takeaways:
  - "The Consent Manager registration framework came into effect on 13 November 2026. The provisions on Data Principal rights, Data Fiduciary obligations and the Board's inquiry and penalty powers are scheduled for 13 May 2027."
  - "Section 6(10) puts the burden on you: in a proceeding, \"the Data Fiduciary shall be obliged to prove that a notice was given\" and that consent was given. That is a records requirement, not a checkbox."
  - "Withdrawal has to propagate. The Act's own illustration has the fiduciary \"itself cease, and... cause\" its processor to cease processing — which for an AI product means caches, vector stores and anything sent downstream."
  - "A Consent Manager is \"a single point of contact\" on an \"interoperable platform\", so withdrawal can arrive from outside your own interface."
  - "Significant Data Fiduciaries must appoint a DPO based in India, an independent data auditor, and run periodic Data Protection Impact Assessments."
---
## The bottom line

India's data law has been arriving in instalments, and the instalment that matters to anyone shipping an AI product is **13 May 2027**.

Last month the first piece landed. The Press Information Bureau records that "the registration framework for Consent Managers under the Digital Personal Data Protection (DPDP) Act, 2023, came into effect on 13 November 2026", with a portal at dpbi.gov.in for eligible companies to apply. [1]

The same release says what has not yet started: "Other key provisions concerning the rights of Data Principals, the obligations of Data Fiduciaries, and the Board's inquiry and penalty processes are scheduled to come into effect on 13 May 2027." [1]

So the enforcement machinery is dated and public. Most AI teams in India read that as a notice-and-consent UI problem. It is mostly a **data engineering** problem, for two reasons found in the statute rather than the summaries.

## Reason one: you have to prove it

Section 6(10) of the Act: [3]

> "Where a consent given by the Data Principal is the basis of processing of personal data and a question arises in this regard in a proceeding, the Data Fiduciary shall be obliged to prove that a notice was given by her to the Data Principal and consent was given by such Data Principal to the Data Fiduciary in accordance with the provisions of this Act"

Read that as an evidentiary rule, because that is what it is. The question is not whether your product showed a consent screen. It is whether you can **demonstrate, later, to a Board**, that a specific person received a specific notice and gave consent for a specific purpose.

That is a retention-and-audit design decision. A boolean column saying `consented = true` does not discharge it. What does is a durable record of which notice version was shown, when, for which purposes, and what the person did — kept for as long as you might have to defend the processing.

The Rules reinforce the notice side: "Every Data Fiduciary must issue a separate consent notice that is clear and easy to understand. The notice must explain the specific purpose for which personal data is collected and used." [2] Separate, and purpose-specific. A single omnibus consent covering "product improvement" does not obviously map onto training a model, and the Act gives you the burden of showing it did.

## Reason two: withdrawal has to reach your whole pipeline

The Act carries worked illustrations, and one of them is unusually clear about scope. In the example, a Data Principal withdraws consent for one purpose, and the consequence is that the fiduciary "shall itself cease, and shall cause Y to cease, the processing of the personal data" — Y being the processor acting on its behalf. [3]

For a conventional app that means a database row and a vendor API call. For an AI product the surface is larger, and most of it is not the primary database:

- **Retrieval indexes.** Embeddings of a person's documents or messages sitting in a vector store are personal data derived from their data.
- **Caches and prompt logs.** Anything retained for debugging, evaluation or latency.
- **Fine-tuning and evaluation sets.** Material already extracted into a training corpus.
- **Downstream processors.** Whatever you forwarded to a model provider, an annotation vendor or an analytics tool.

None of that is addressed by deleting a user record. The design question the May 2027 date poses is whether withdrawal is a single event your systems can actually honour across all of it — and whether you can show that it was honoured.

This is also where the government's own thinking on privacy-preserving training is relevant: MeitY's draft "sealed room" handbook, which we covered in [DEPA for AI Training explained](/article/depa-ai-training-explained/), is an attempt to let models learn from sensitive data without the data leaving a controlled environment. That approach exists partly because consent withdrawal is hard to honour once data has been copied into a training pipeline.

## The consent manager layer, and why it is not your UI

A Consent Manager is defined in section 2(g) as: [3]

> "a person registered with the Board, who acts as a single point of contact to enable a Data Principal to give, manage, review and withdraw her consent through an accessible, transparent and interoperable platform"

And section 6(7): "The Data Principal may give, manage, review or withdraw her consent to the Data Fiduciary through a Consent Manager." Section 6(8) makes the Consent Manager "accountable to the Data Principal" and requires it to "act on her behalf". [3]

The operative word is **interoperable**. Consent is not only something you collect in your own onboarding flow; it is something a user can manage, and withdraw, through a third party registered with the Board. A withdrawal can therefore arrive from outside your product, and you are expected to act on it.

If you are building the plumbing now, that is an integration surface to plan for rather than discover.

**Who can be one:** "Companies incorporated in India with adequate technical, operational and financial capacity, including a net worth of not less than ₹2 crore, may seek registration", with the Board assessing applications and publishing the list of registered Consent Managers on its website. [1] Section 6(9) is the statutory hook, requiring registration "subject to such technical, operational, financial and other conditions as may be prescribed". [3]

## If you get classified as significant

Section 10 lets the Central Government notify a Data Fiduciary or class of them as a **Significant Data Fiduciary**, on factors including "the volume and sensitivity of personal data processed", "risk to the rights of Data Principal", "potential impact on the sovereignty and integrity of India", "risk to electoral democracy", "security of the State" and "public order". [3]

An AI company processing a lot of user content, or operating in a sensitive domain, is squarely in the range those factors describe. The additional duties are specific: [3]

- A **Data Protection Officer** who must "be based in India" and "be an individual responsible to the Board of Directors or similar governing body".
- An **independent data auditor** "to carry out data audit".
- "Periodic Data Protection Impact Assessment", defined in the Act as a process "comprising a description of the rights of Data Principals and the purpose of processing of their personal data, assessment and management of the risk to the rights of the Data Principals".
- Periodic audit, plus "such other measures" as may be prescribed.

The Rules add that Significant Data Fiduciaries "must also follow stricter checks while using new or sensitive technologies", and that in some cases they must follow government directions on restricted categories of data, "including local storage where needed". [2] For AI products, "new or sensitive technologies" is not a hypothetical category.

## What non-compliance costs

From the government's own summary of the Act's penalties: [2]

| Failure | Penalty up to |
|---|---|
| Failure to maintain reasonable security safeguards | **₹250 crore** |
| Not notifying the Board or affected individuals of a personal data breach | ₹200 crore |
| Violations of obligations relating to children | ₹200 crore |
| Any other violation of the Act or Rules by a Data Fiduciary | ₹50 crore |

The breach-notification duty is procedural and easy to fail: when a breach occurs, the Data Fiduciary "must inform all affected individuals without delay", in plain language, explaining "what happened, the possible impact and the steps taken to address the issue", with contact details for help. [2]

Appeals from Board decisions go to the Telecom Disputes Settlement and Appellate Tribunal. [2]

## What to do with the next five months

Not legal advice, and deliberately narrow — these follow directly from the provisions above rather than from a compliance vendor's checklist.

1. **Inventory where personal data has been copied**, not where it is stored. Vector indexes, eval sets, prompt logs and vendor payloads are the ones that get missed.
2. **Make consent an event log, not a flag**, with the notice version, purposes and timestamp, because section 6(10) makes you the one who has to prove it. [3]
3. **Decide what withdrawal means technically** before someone exercises it — including whether you can remove a person's contribution from an index without rebuilding it.
4. **Check whether your consent notice names your actual purposes**, separately. "Improving our services" and "training models on your conversations" are not obviously the same purpose. [2]
5. **Assume the interoperable channel.** Withdrawal may arrive via a registered Consent Manager rather than your own settings page. [3]

For how this sits beside India's other AI-adjacent obligations, see our pieces on [the deepfake rules platforms must follow](/article/india-deepfake-rules-what-platforms-must-do/) and on [whether a consultation paper is law](/article/india-ai-consultation-paper-what-is-law/). The contrast with Europe's approach, where the duty attaches to a system's purpose and design, is in [what the EU banned on 2 December](/article/eu-ai-act-december-2-prohibitions/).

## What we don't know yet

- **Whether any Consent Manager is registered yet.** The Board is to publish the list on its website. [1] We could not load dpbi.gov.in to check: it returned HTTP 403 to our request on 4 December 2026 and again on 13 December. That is a block on automated access rather than evidence about the portal, so we make no claim about what it shows.
- **Who will be named a Significant Data Fiduciary.** Section 10 sets the factors but the classification is by government notification, and we have seen no notification naming AI companies. [3]
- **What "such other measures" will require.** The Act leaves several SDF obligations to be prescribed. [3]
- **How the May 2027 date interacts with existing processing.** The Rules provide "an eighteen-month period for phased compliance" from notification, and we do not read that as resolving how data already collected is treated. [2]
- **Whether the date moves.** It is a scheduled date in a phased rollout, and we are reporting the schedule as published. [1]

## FAQ

### What changed on 13 November 2026?

The registration framework for Consent Managers came into effect, and MeitY launched a portal for eligible Indian companies to apply to the Data Protection Board. It opened registration; it did not switch on the broader obligations. [1]

### What happens on 13 May 2027?

The provisions on Data Principal rights, Data Fiduciary obligations, and the Board's inquiry and penalty processes are scheduled to take effect. That is the date on which the enforcement machinery is due to be live. [1]

### Does the DPDP Act mention AI?

Not in the provisions discussed here. It regulates processing of digital personal data whoever does it and however, which is why it reaches AI products without naming them. The Rules do require Significant Data Fiduciaries to apply "stricter checks while using new or sensitive technologies". [2][3]

### Can I rely on one broad consent for model training?

The Rules require a separate consent notice explaining "the specific purpose for which personal data is collected and used", and section 6(10) puts the burden on the Data Fiduciary to prove that notice and consent matched the processing. Those two together are the reason to be specific. [2][3]

### Who has to become a Consent Manager?

Nobody is obliged to. It is a registration open to companies incorporated in India meeting the technical, operational and financial conditions, including a net worth of not less than ₹2 crore. The relevance for most AI teams is as a channel they must accept, not a status they must seek. [1][3]

### What are the biggest penalties?

Up to ₹250 crore for failure to maintain reasonable security safeguards; up to ₹200 crore for failing to notify a breach or for violations relating to children; up to ₹50 crore for other violations by a Data Fiduciary. [2]

## Sources

**Primary**

1. Press Information Bureau, *Consent Manager Registration Framework Comes into Effect; MeitY Secretary Launches Online Registration Portal*, 14 November 2026 (Release ID 2336151) — the 13 November 2026 commencement, the dpbi.gov.in portal, the ₹2 crore net-worth condition, and the 13 May 2027 date for the remaining provisions. Accessed 4 December 2026; re-verified 13 December 2026. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2336151
2. Press Information Bureau, *DPDP Rules, 2025 Notified: A Citizen-Centric Framework for Privacy Protection and Responsible Data Use*, 17 November 2025 — the key definitions, the eighteen-month phased compliance period, the separate purpose-specific consent notice, breach notification, Significant Data Fiduciary duties including checks on new or sensitive technologies, the penalty bands and the appellate route to TDSAT. Accessed 4 December 2026; re-verified 13 December 2026. https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf
3. Ministry of Electronics and Information Technology, *The Digital Personal Data Protection Act, 2023* (No. 22 of 2023) — section 2(g) definition of Consent Manager, section 6(7)–(10) including the burden of proof and the worked illustration on causing a processor to cease, and section 10 on Significant Data Fiduciaries. Accessed 4 December 2026; re-verified 13 December 2026. https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf

## Methodology note

Research and drafting for this explainer were AI-assisted, and every date, figure and quoted phrase was read on 4 December 2026 from the three government documents above — the statute as published by MeitY, and two Press Information Bureau documents — rather than from any law-firm note or news summary. Quotations from the Act are from its operative provisions, and where we describe an illustration we say so, because the Act's illustrations sit alongside the sections rather than inside them. The engineering consequences we draw in "withdrawal has to reach your whole pipeline" are our reading of the cease-processing obligation applied to how AI systems actually store data; they are an argument from the provision, not a quotation of it, and we have tried to keep that line visible. We could not load the Data Protection Board's portal, which returned HTTP 403 to an automated request, so we report only what the PIB release says about it and make no claim about its current contents. Nothing here is legal advice. See our [editorial policy](/editorial-policy/).
