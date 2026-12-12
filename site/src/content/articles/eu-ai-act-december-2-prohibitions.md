---
title: "What the EU Actually Banned on 2 December, and the Tests That Decide If It Reaches You"
seoTitle: "EU AI Act: The 2 December Bans Explained"
description: "Two new prohibitions took effect on 2 December 2026, carrying fines up to €35m or 7% of turnover. The scope tests in Article 5(1a) and (1b) decide who is actually caught."
category: "policy"
image: "/images/articles/eu-ai-act-december-2-prohibitions/hero.jpg"
imageAlt: "What the EU Actually Banned on 2 December, and the Tests That Decide If It Reaches You"
tags: ["EU AI Act", "Regulation", "Deepfakes", "Compliance"]
date: "2026-12-12T07:30:00Z"
takeaways:
  - "From 2 December 2026, Article 5 prohibits AI systems that generate or manipulate intimate imagery of an identifiable person without their \"freely-given, specific, informed, unambiguous and explicit consent\", and systems that generate child sexual abuse material."
  - "A general-purpose model is not automatically caught. Placing one on the market is prohibited only where that generation is \"the intended purpose\", or where it is \"a reasonably foreseeable and reproducible outcome\" reachable \"without requiring significant technical modification\" **and** the system lacks safeguards that \"reliably prevent\" it — a safe harbour written into the prohibition."
  - "For deployers the test is narrower still: prohibited only \"where the deployer uses the system for the purpose of\" generating such material."
  - "Article 5(1b) carves out manipulation that does not \"increase the exposure of any depicted intimate parts or alter the nature of any depicted sexually explicit activities\"."
  - "Breach of an Article 5 prohibition carries fines up to €35,000,000 or 7% of worldwide annual turnover, \"whichever is higher\" — the Act's top tier."
---
## The bottom line

Our [date-by-date guide to the EU AI Act](/article/eu-ai-act-december-2026-deadlines/) recorded that specified additions to Article 5 would apply from 2 December 2026, and deliberately stopped there rather than deciding what they cover. That date has now passed, so here is the substance.

Article 113 is precise about what changed: Chapters I and II applied from 2 February 2025, "with the exception of Article 5(1), first subparagraph, points (ba) and (bb), and Article 5(1a) and (1b) which shall apply from 2 December 2026". [2]

Two of those four are the prohibitions. **The other two are the scope tests, and they are the part worth your time** — because they are what decides whether a general-purpose image or video model, or a product built on one, is caught at all. Most summaries of this deadline omit them entirely.

## The two prohibitions

**Article 5(1)(ba)** — intimate imagery without consent: [1]

> "the placing on the market, the putting into service or the use of an AI system that generates or manipulates realistic images, videos, audio or similar material of an identifiable natural person's intimate parts, or of an identifiable natural person engaged in sexually explicit activities, without that person's freely-given, specific, informed, unambiguous and explicit consent for that generation or manipulation"

**Article 5(1)(bb)** — child sexual abuse material: [1]

> "the placing on the market, the putting into service or the use of an AI system that generates or manipulates material or performance within the meaning of Article 2, points (c) and (e), of Directive 2011/93/EU, except where a 'without right' defence applies under national law"

Three details in the text that the shorthand loses. The consent standard in (ba) is stacked — "freely-given, specific, informed, unambiguous and explicit" — and attaches to "that generation or manipulation", not to some general permission. The subject must be "an identifiable natural person". And (bb) does not define the material itself; it borrows the definition from the 2011 child sexual abuse directive and preserves whatever "without right" defence national law provides.

## The tests that decide whether you are caught

This is the load-bearing part, and it is why "the EU banned AI nudify apps" is an incomplete description.

**Test 1 — for putting a system on the market.** Article 5(1a)(a) says placing on the market or putting into service such a system "is only prohibited where": [1]

> "(i) that generation or manipulation is the intended purpose of the AI system; or
> (ii) the system's design, training, architecture, capabilities or user-facing functionalities make that generation or manipulation a reasonably foreseeable and reproducible outcome, without requiring significant technical modification, and the system does not have reasonable and adequate technical safety measures and other safeguards to reliably prevent that generation or manipulation, taking into account reasonably foreseeable misuse, and to correct observed or reported misuse"

So a purpose-built tool is squarely caught by (i). A general-purpose image model is not caught by (i) at all — it is caught, if at all, by (ii), and (ii) turns on five specific attributes: design, training, architecture, capabilities, user-facing functionalities. "Reasonably foreseeable **and reproducible**" is a conjunction: a one-off jailbreak is a weaker fit than a result a user can reliably reproduce.

**And limb (ii) does not stop there, which is the part most summaries drop.** It is a chain of conditions joined by "and", so every one of them has to hold before a general-purpose system is caught:

1. the outcome is reasonably foreseeable **and** reproducible;
2. it can be reached "without requiring significant technical modification"; **and**
3. "the system does not have reasonable and adequate technical safety measures and other safeguards to reliably prevent that generation or manipulation, taking into account reasonably foreseeable misuse, and to correct observed or reported misuse".

Condition 3 is a safe harbour written into the prohibition itself. A provider whose safeguards reliably prevent the output — and which are built with foreseeable misuse in mind, and which correct misuse once observed or reported — falls outside limb (ii) even if the raw model could otherwise produce the material. Condition 2 cuts the same way: if getting there requires significant technical modification, such as retraining or stripping safety layers, the system is not caught on that limb.

That turns the compliance question from "could someone make our model do this?" into "do our safeguards reliably stop it, do they anticipate misuse, and do we fix misuse we are told about?" — which is a documentation and incident-response question as much as a model one.

**Test 2 — for using a system.** Narrower again. Article 5(1a) provides that use of such a system "is only prohibited where the deployer uses the system for the purpose of generating or manipulating such material or performance". [1]

That is a purpose test on the deployer, not a capability test on the model. A company deploying a general image model for product photography does not breach this by virtue of what the model could be made to do.

**Test 3 — what counts as "manipulation".** Article 5(1b) carves out a specific case for (ba): [1]

> "an AI system that manipulates material in a way that does not increase the exposure of any depicted intimate parts or alter the nature of any depicted sexually explicit activities shall not constitute manipulation"

A precise, technical line. Editing already-explicit material without increasing exposure or altering the nature of the depicted activity is not "manipulation" for the purposes of this prohibition.

Together these do real work. The prohibitions are aimed at tools built or used for this, and at general systems whose own design makes the output reliably reachable — not at every model that can be coaxed into misuse.

## What it costs to get this wrong

Article 5 sits in the Act's top penalty tier. Article 99(3): [3]

> "Non-compliance with the prohibition of the AI practices referred to in Article 5 shall be subject to administrative fines of up to EUR 35 000 000 or, if the offender is an undertaking, up to 7 % of its total worldwide annual turnover for the preceding financial year, whichever is higher."

Two qualifications worth carrying. These are ceilings, not tariffs — the Service Desk notes the paragraphs "are intended to set upper limits for certain infringements", with Member States laying down the actual rules on penalties. And it records that "When setting fines, Member States should take into account the situation of SMEs, SMCs and start-ups". [3]

For comparison, the next tier down — non-compliance with operator or notified-body obligations other than Article 5 — is "up to EUR 15 000 000 or... up to 3 %". [3] The gap is the measure of how the Act ranks these practices.

## Why this reaches Indian companies

Not a hypothetical. Article 2(1) sets the scope, and two limbs matter here: [4]

> "(a) providers placing on the market or putting into service AI systems or placing on the market general-purpose AI models in the Union, irrespective of whether those providers are established or located within the Union or in a third country"

> "(c) providers and deployers of AI systems that have their place of establishment or are located in a third country, where the output produced by the AI system is used in the Union"

Limb (a) is the familiar one: sell into the EU and the Act applies wherever you are. **Limb (c) is the one that surprises people.** An Indian provider or deployer with no EU entity, no EU customers on paper and no EU marketing is within scope where "the output produced by the AI system is used in the Union". Output, not sales.

For an Indian studio doing image or video work whose deliverables reach European clients, or a platform whose generated media is viewed in the EU, that is the clause to read with a lawyer rather than around.

It also lands beside a domestic obligation arriving on a separate track: India's own deepfake rules, which we set out in [what platforms must do under the IT Rules](/article/india-deepfake-rules-what-platforms-must-do/). A company serving both markets now has two regimes with different triggers — India's turning largely on platform duties and takedown clocks, the EU's on whether a system's purpose or design makes prohibited output reachable.

## What this does not do

Worth stating plainly, because this deadline attracted a lot of loose summary.

- **It is not a general deepfake ban.** Both new points are confined to intimate imagery and child sexual abuse material. Political deepfakes, impersonation and synthetic voice for fraud are addressed elsewhere in EU and national law, not by Article 5(1)(ba) or (bb).
- **It is not a labelling rule.** The marking and detectability duty is Article 50(2), a different provision on a different track, which also had a 2 December transition date for systems already on the market before 2 August 2026 — covered in our [deadline guide](/article/eu-ai-act-december-2026-deadlines/) and, on the technical side, in our comparison of [provenance controls](/reports/provenance-controls-compared/).
- **It does not turn capability into liability.** Every limb above is anchored to purpose, or to design making an outcome foreseeable and reproducible.

## What we don't know yet

- **How "reasonably foreseeable and reproducible" will be read.** The phrase is new and untested. Whether a model that yields prohibited output only after deliberate circumvention meets it is exactly the question regulators and courts will have to settle.
- **How Member States have set their penalties.** Article 99 sets ceilings and leaves the rules to Member States; we have not surveyed national implementations and make no claim about any specific country's regime. [3]
- **How the "without right" defence varies.** Point (bb) preserves national-law defences, which means the practical line differs by Member State. [1]
- **Whether enforcement starts with tools or with general models.** Nothing in the text answers that, and we have seen no enforcement action to date.

A note on the sources: the AI Act Service Desk publishes plain-language summaries alongside the legal text, and attaches its own caveat that "The summaries are meant to provide helpful explanation but are not legal binding". [1] Every quotation above is from the provisions themselves, not the summaries.

## FAQ

### What exactly became prohibited on 2 December 2026?

Article 5(1), first subparagraph, points (ba) and (bb), together with Article 5(1a) and (1b). Point (ba) covers AI systems generating or manipulating intimate imagery of an identifiable person without their explicit consent; point (bb) covers systems generating child sexual abuse material as defined in Directive 2011/93/EU. [1][2]

### Does this ban general-purpose image models in the EU?

No. Placing such a system on the market is prohibited only where that generation is "the intended purpose", or where the system's "design, training, architecture, capabilities or user-facing functionalities" make it "a reasonably foreseeable and reproducible outcome". A general model is assessed against the second test, not banned by default. [1]

### I deploy an image model in a product. Am I caught?

Only "where the deployer uses the system for the purpose of generating or manipulating such material or performance". That is a test on your purpose, not on the model's capability. [1]

### What are the fines?

Up to €35,000,000 or 7% of total worldwide annual turnover for the preceding financial year, whichever is higher — the Act's highest tier. These are upper limits; Member States set the actual rules and are to take the situation of SMEs and start-ups into account. [3]

### Does the EU AI Act apply to an Indian company with no EU office?

It can. Article 2(1)(a) covers providers placing systems on the EU market "irrespective of whether those providers are established or located within the Union or in a third country", and (1)(c) covers third-country providers and deployers "where the output produced by the AI system is used in the Union". [4]

### Is this the same as the EU's AI labelling requirement?

No. Marking and detectability of synthetic content is Article 50(2), a separate obligation with its own scope and timing. The 2 December date appears for both, which is why the two are often conflated. [2]

## Sources

**Primary — official legal text**

1. European Commission AI Act Service Desk, *Article 5: Prohibited AI practices* (amended text, including points (ba) and (bb) and paragraphs 1a and 1b). Accessed 3 December 2026; re-verified 12 December 2026. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5
2. European Commission AI Act Service Desk, *Article 113: Entry into force and application* — the provision stating that Article 5(1) points (ba) and (bb) and Article 5(1a) and (1b) "shall apply from 2 December 2026". Accessed 3 December 2026; re-verified 12 December 2026. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113
3. European Commission AI Act Service Desk, *Article 99: Penalties* — the Article 5 penalty tier and the note on upper limits and SMEs. Accessed 3 December 2026; re-verified 12 December 2026. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-99
4. European Commission AI Act Service Desk, *Article 2: Scope* — the third-country provisions at paragraph 1(a) and 1(c). Accessed 3 December 2026; re-verified 12 December 2026. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-2

## Methodology note

Research and drafting for this explainer were AI-assisted, and every quoted provision was read on 3 December 2026 from the European Commission's AI Act Service Desk, which publishes the consolidated legal text. We quote the provisions, not the Service Desk's plain-language summaries, because it attaches its own caveat that those summaries "are not legal binding". This article deliberately does the thing our earlier deadline guide declined to do — describe what the new prohibitions cover — but keeps the same limit: we set out the statutory tests and do not decide whether any particular product, model or use falls inside them, which is a question for lawyers and ultimately regulators and courts. Penalty figures are the ceilings in Article 99; we have not surveyed Member State implementations and make no claim about any national regime. Nothing here is legal advice. See our [editorial policy](/editorial-policy/).
