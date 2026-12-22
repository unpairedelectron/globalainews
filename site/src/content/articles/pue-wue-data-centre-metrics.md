---
title: "PUE and WUE: Two Numbers Data Centres Report, and Why They Don't Compare"
seoTitle: "PUE vs WUE: Data Centre Efficiency Explained"
description: "Amazon calls its water-efficiency table an apples-to-apples comparison. Google's row in it is eleven times every rival's and is the only estimated one. Here is how to read these metrics."
category: "infrastructure"
image: "/images/articles/pue-wue-data-centre-metrics/hero.jpg"
imageAlt: "PUE and WUE: Two Numbers Data Centres Report, and Why They Don't Compare"
tags: ["Data centres", "Energy", "Water", "India"]
date: "2027-01-04T07:30:00Z"
takeaways:
  - "PUE is total facility energy divided by IT equipment energy. A PUE of 1.09 means 9% overhead; the Uptime Institute's 2025 survey average was 1.54."
  - "Amazon publishes a WUE comparison table and calls it apples-to-apples. Google's row reads 1.32 against Amazon's 0.12 — eleven times higher — and is the only row marked as a third-party estimate."
  - "Google cites the industry-average PUE as 1.56 on one page and 1.54 on another, giving 84% and 83%. Both calculations are shown and both are right; the baseline moved."
  - "WUE as Amazon defines it counts water withdrawn on site per kWh of IT load. It does not count water used to generate the electricity."
  - "India has published its own BIS standards for PUE, CUE, CER and WUE, as capacity goes from 1.57 GW to a projected 8 GW by 2030."
---
## The bottom line

Data centres report two efficiency numbers. **PUE** — power usage effectiveness — is total facility energy divided by the energy reaching the IT equipment. **WUE** — water usage effectiveness — is litres of water per kilowatt-hour of IT load. Both are simple ratios where lower is better, both are widely published, and both look like they let you rank operators against each other.

The published comparisons show that they don't, and you can see it without leaving the vendors' own pages.

## PUE, and what a good one looks like

PUE is the older and better-understood of the two. Google's explanation is as clear as any: "a PUE of 2.0 means that for every watt of IT power, an additional watt is consumed to cool and distribute power to the IT equipment. A PUE closer to 1.0 means nearly all the energy is used for computing." [2]

Google reports "a comprehensive trailing twelve-month Power Usage Effectiveness (PUE) of 1.09". [1] For scale, it cites the Uptime Institute's 2025 Global Data Center Survey, in which "the global average PUE of respondents' data centers was 1.54". [2]

So far, so comparable. Now watch the derived claim.

On one page Google writes that its 1.09 is, "when compared with the industry average of 1.56, this is 84% less overhead energy for every unit of IT equipment energy". [1] On another it shows its working: "(1 - (Google's overhead energy use [0.09] divided by the industry average overhead energy use [0.54])) x 100 = 83%". [2]

Both are arithmetically correct — 1 − 0.09/0.56 is 84%, and 1 − 0.09/0.54 is 83%. Google publishes the calculation in both cases, which is more than most. But the industry average is 1.56 in one place and 1.54 in the other, and the headline percentage moves with it.

That is the whole lesson in miniature. The underlying measurement, 1.09, is solid and consistently reported. The comparative claim built on top of it depends on a baseline that the reader has to go and check.

## WUE, where it gets harder

Water is the newer disclosure and the messier one.

Amazon defines the metric cleanly: WUE is "the industry's standard measure of how efficiently a data center uses water, measured in liters of water withdrawn per kilowatt-hour of IT load". It then makes an explicit claim about comparability: "because it's a standard calculation, you can make an apples-to-apples comparison between data center operators." [3]

Here is the table Amazon publishes to support that, in litres per kWh, lower being better: [3]

| Company | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|
| Amazon | 0.25 | 0.19 | 0.18 | 0.15 | **0.12** |
| Microsoft | 0.49 | not reported | not reported | 0.30 | 0.27 |
| Meta | 0.26 | 0.20 | 0.18 | 0.19 | 0.14 |
| Google\* | not reported | 1.33 | 1.31 | 1.33 | **1.32** |

\* "Estimated by Koomey Analytics based on company-reported data." [3]

Two things in that table should stop you.

**Google's row is eleven times Amazon's**, and about nine times Meta's. Gaps that large between operators running broadly similar fleets in broadly similar places are a signal that the rows are measuring different things — not that one company is eleven times better at plumbing.

**Google's row is also the only estimated one.** It carries a footnote saying the figures were produced by a third party from company-reported data, because Google does not publish WUE in the form the table needs. Every other row is the company's own reported number.

So the single row that is most out of line is also the only row the subject did not calculate. That does not make it wrong. It does mean the table is not the apples-to-apples comparison the surrounding text says it is, and the footnote is where you find that out.

Add that Microsoft's figures are absent for two of the five years, and the comparison has holes in it as well as a scaling question.

## What WUE does not count

There is a second, larger gap, and it is in the definition rather than the data.

WUE as defined above counts water **withdrawn on site**, per kilowatt-hour of IT load. It does not count the water used to generate the electricity the data centre consumes — and thermal power generation is itself water-intensive. A facility that cools with electricity rather than with water can therefore report an excellent WUE while moving water consumption upstream to the power station.

This is not a hidden scandal; it is what the metric is defined to measure. But it means WUE answers "how much water does this building draw?" and not "how much water does this computing consume?" Those are different questions, and only the first has a published number.

Amazon's own framing acknowledges a related trap on the cooling side, arguing that the "closed-loop" label "says nothing about how much water a data center uses to get rid of the heat". [3] The same scepticism applies one level up.

## India is standardising the same two numbers

India is building data centres quickly enough that these definitions are about to matter domestically.

Installed data-centre power capacity "stood at around 375 MW in 2020. It has increased to 1.57 GW as of August 2026", and is "projected to expand further to nearly 8 GW by 2030", with nearly USD 70 billion of investment underway. [4] The Central Electricity Authority projects data-centre demand "could reach 17 GW by 2031–32". [4]

Alongside that, the Bureau of Indian Standards has been writing the measurement rules. Its technical committee LITD 31 covers cloud computing and data centres, and "BIS has published standards covering Power Usage Effectiveness (PUE) and Carbon Usage Effectiveness (CUE). These standards also address Cooling Efficiency Ratio (CER) and Water Usage Effectiveness (WUE)." [4] The government's own plain-language gloss is that "PUE and WUE serve as green mileage ratings to measure how efficiently a facility uses electricity and water". [4]

Water specifically is already regulated at the input: data-centre water needs "depend on the cooling technologies deployed", and groundwater extraction for industrial purposes "is regulated under guidelines issued by the Ministry of Jal Shakti". [4]

A "green mileage rating" is a good analogy, and it carries the caveat with it: fuel-economy ratings are useful, standardised, and famously dependent on the test conditions.

## How to read a data centre efficiency claim

- **Check the baseline, not just the figure.** A PUE of 1.09 is a measurement. "84% better than average" is a comparison, and the average is a choice.
- **Check who calculated it.** In Amazon's table, the row that stands out is the row the subject did not compute.
- **Check the boundary.** WUE counts water drawn at the site. Electricity generation happens somewhere else and is not in the number.
- **Check the period.** Google's PUE is explicitly a trailing twelve-month figure. [1] Annual and trailing figures are not interchangeable.
- **Expect gaps.** "Not reported" appears twice in a five-year, four-company table published by one of the four.

## What we don't know

- **Why Google's WUE is an order of magnitude higher.** We did not establish the methodology difference. The likeliest explanations are boundary and measurement choices, but we did not verify that, and we are not asserting it.
- **Google's own current WUE.** We did not find a self-reported figure in the sources we read; the number in circulation is a third party's estimate.
- **Whether BIS standards match the international ones.** We confirmed that BIS has published PUE, CUE, CER and WUE standards; we did not read the standard texts, which are not freely available.
- **Any India-specific PUE or WUE performance data.** The government material we read sets out standards and capacity, not measured fleet performance.

## FAQ

### What is a good PUE?

Closer to 1.0 is better, since it means less energy spent on anything other than computing. Google reports 1.09 for its fleet; the Uptime Institute's 2025 survey put the global average of respondents at 1.54. [1] [2]

### What is a good WUE?

Among self-reported 2025 figures in Amazon's table, the range is 0.12 to 0.27 litres per kWh. [3] Treat cross-operator comparisons carefully for the reasons above.

### Does low WUE mean a data centre is not using much water?

It means it withdraws little water *per kilowatt-hour at the site*. A larger facility with a good ratio can still withdraw more water in absolute terms, and the water used to generate its electricity is outside the metric.

### Is closed-loop cooling automatically better for water?

Amazon argues not, writing that the label "says nothing about how much water a data center uses to get rid of the heat" and that the right approach differs by region. [3] That is a vendor's position in a live industry argument, and we flag it as such.

### Does India have its own standards for this?

Yes. BIS has published standards covering PUE and CUE that also address CER and WUE, through technical committee LITD 31. [4]

## Sources

**Primary**

1. Google, *Supporting the White House Ratepayer Protection Pledge: Google's approach for responsible energy growth* — the "comprehensive trailing twelve-month Power Usage Effectiveness (PUE) of 1.09", the comparison against "the industry average of 1.56" and the resulting "84% less overhead energy" claim. Accessed 15 December 2026. https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/affordability-pledge-responsible-energy-growth/
2. Google, *Read Google's 2026 Environmental Report* — the definition of PUE quoted here, the Uptime Institute 2025 Global Data Center Survey average of 1.54, the published calculation "(1 - (Google's overhead energy use [0.09] divided by the industry average overhead energy use [0.54])) x 100 = 83%", and the 120% freshwater replenishment goal for 2030. Accessed 15 December 2026. https://blog.google/company-news/outreach-and-initiatives/sustainability/2026-environmental-report/
3. Amazon, *The 'closed-loop cooling' myth: What the label gets wrong about data center water use* — the definition of WUE as "liters of water withdrawn per kilowatt-hour of IT load", the "apples-to-apples comparison" claim, the four-company WUE table for 2021–2025 reproduced here with its Koomey Analytics footnote, Amazon's reported 0.12 L/kWh for 2025, and the argument about the "closed-loop" label. Accessed 15 December 2026. https://www.aboutamazon.com/news/sustainability/closed-loop-cooling-amazon-data-center-water-efficiency
4. Press Information Bureau, Government of India, *Data Centres in India: Infrastructure for the Digital Age*, 14 September 2026 — installed capacity of around 375 MW in 2020 rising to 1.57 GW as of August 2026 and a projection of nearly 8 GW by 2030, nearly USD 70 billion of investment underway, the Central Electricity Authority projection of 17 GW by 2031–32, the BIS LITD 31 standards covering PUE, CUE, CER and WUE, and the Ministry of Jal Shakti groundwater guidelines. Accessed 15 December 2026. https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/sep/doc_9859_20260914_10550401.pdf

## Methodology note

Research and drafting for this article were AI-assisted. Every figure and quoted sentence was read on 15 December 2026 from the publisher's own page or document rather than from secondary coverage. The WUE table is reproduced as Amazon published it, including its footnote and its "not reported" cells, because the footnote is the point. The two Google percentages are presented as what they are: two correct calculations using different industry baselines, both of which Google discloses. We checked the arithmetic of both (1 − 0.09/0.56 = 84%, 1 − 0.09/0.54 = 83%) and the eleven-times ratio between the Google and Amazon rows. The India figures come from a PIB document published by the Government of India; the equivalent PIB web pages returned HTTP 403 to our requests, so we used the PDF the same body publishes and have noted that rather than citing a page we could not read. We did **not** determine why Google's estimated WUE is an order of magnitude above the self-reported figures of its peers, and we deliberately do not speculate: the article states the gap, states who calculated each row, and leaves the cause open. We have no commercial relationship with any operator named. See our [editorial policy](/editorial-policy/).
