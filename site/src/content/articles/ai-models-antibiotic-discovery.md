---
title: "AI and Antibiotic Discovery Explained: What ProteoGPT Found, and Where the Evidence Stops"
seoTitle: "AI Antibiotic Discovery: ProteoGPT Is Still Preclinical"
description: "A 2025 Nature Microbiology paper used a protein model to nominate peptides against resistant bacteria. The evidence is lab tests and mice, not a human trial."
category: "research"
tags: ["Drug discovery", "Antibiotics", "Nature Microbiology"]
date: "2026-09-11"
updated: "2026-12-10"
image: "/images/articles/ai-models-antibiotic-discovery/hero-1024.webp"
imageAlt: "Abstract map of peptide sequences and a laboratory assay"
takeaways:
  - "ProteoGPT is a protein language model with more than 124 million parameters, pretrained on 609,216 Swiss-Prot protein sequences and then split into three specialised models."
  - "The authors screened 410,192,277 peptide windows from existing proteins and generated 7,798 unique sequences. Seven peptides went on to mouse thigh-infection experiments."
  - "The paper reports activity against ICU-derived carbapenem-resistant Acinetobacter baumannii and methicillin-resistant Staphylococcus aureus in laboratory tests and in those mouse models."
  - "Two peptides that looked strong in the dish did not clear the infections in mice. The paper reports no human trial, dose or approval."
  - "Earlier primary papers used deep learning on small-molecule libraries, including halicin in 2020 and an explainable search published in Nature in 2023. Those studies are preclinical as well."
---

## The bottom line

**A protein language model can narrow a huge list of peptide ideas. It cannot, by itself, deliver a medicine.** On 3 October 2025, *Nature Microbiology* published a study of ProteoGPT, a model with more than 124 million parameters that the authors used to mine and generate short antimicrobial peptides. They report laboratory activity, and activity in mouse thigh-infection models, against two kinds of drug-resistant bacteria. The paper does not report a human trial. [1]

That is the useful way to read this result, and the earlier AI antibiotic papers beside it. A 2020 *Cell* paper and a 2023 *Nature* paper also used neural networks to nominate antibacterial molecules, then tested some of them in mice. All three stop before a patient. [1][2][3]

## Key facts

| | |
|---|---|
| Paper | Wang, Zhao and colleagues, *Nature Microbiology*, 3 October 2025. Work was done at Shandong University. [1] |
| Model | ProteoGPT, more than 124 million parameters, pretrained on 609,216 Swiss-Prot sequences. Three tools: AMPSorter, BioToxiPept, AMPGenix. [1] |
| Scale | 410,192,277 peptide windows mined; 7,798 sequences generated; seven peptides tested in mice. [1] |
| Reported result | Activity against ICU-derived CRAB and MRSA in the dish and in mouse thigh infections. No human trial. [1] |

## What is ProteoGPT?

ProteoGPT is not a chatbot asked to invent a drug. The authors pretrained a protein language model on 609,216 curated Swiss-Prot sequences, downloaded as of October 2022, then fine-tuned it into three tools. [1]

- **AMPSorter** labels a short sequence as an antimicrobial peptide or not. On a test set filtered so peptides were under 70 percent identical to the training set, the authors report an area under the curve of 0.97.
- **BioToxiPept** labels peptides toxic or not, using 1,932 toxic and 1,932 non-toxic sequences.
- **AMPGenix** generates new short sequences. The authors say its output was classified as an antimicrobial peptide more often than output from the base model, and more often than output from five other published generators. [1]

A high classification score is a reason to synthesize a candidate. It is not evidence the candidate works in an animal. The paper’s own later experiments show that gap. The author-contributions note says Lei Zhang and Guoping Zhao conceptualized the study and Yihui Wang built the models. Wang and Lanlan Zhao are listed as equal contributors. [1]

## How does a model search hundreds of millions of peptides?

The authors ran two searches inside one pipeline they call SPEL: AMPSorter, then BioToxiPept, then wet-lab testing. [1]

**Mining.** They cut the Swiss-Prot proteins into windows of 8 to 30 amino acids: 410,192,277 short peptides. After the classifier, the toxicity filter and a further score cut, **154 mined peptides** were left for synthesis. The authors say that last quantitative filter prefers cationic peptides, so it misses other kinds. [1]

**Generation.** AMPGenix produced **7,798 unique sequences**. They say 76.1 percent were classified as antimicrobial peptides and 4,736 were labelled non-toxic. The same extra filter left **42 generated peptides**. The generated set, they report, sits further from known antimicrobial peptides than the mined set. Both still had to be made and tested. [1]

Hundreds of millions is the size of the list. One hundred and ninety-six peptides were synthesized for the main screen. Seven reached a mouse. None of those counts is a count of medicines. [1]

## What did the laboratory tests show?

Of the 196 synthesized peptides, the authors’ first screen found an effect for 117 of 154 mined peptides and 26 of 42 generated ones. They then cut the list by zone size, bacterial load, haemolysis and a human-cell test. In a pilot of 20 generated sequences, 18 inhibited at least one strain in a panel that included clinical CRAB and MRSA. Seven peptides were marked for mice. A dish result is not a human dose. [1]

## What did the mouse experiments show?

The authors tested the seven peptides in neutropenic mice with bacteria injected into the thigh. The CRAB strain was one clinical isolate, QLH-2022-637. The MRSA strain was QLH-2022-718. The comparators were polymyxin B for CRAB and vancomycin for MRSA. Group sizes in the figure legend run from 6 to 10 mice. [1]

**Against CRAB,** five peptide groups cut the bacteria recovered from thigh tissue by about 70 percent compared with mice given sterile water. Two of those, labelled g_AMP42 and m_AMP76, reached elimination rates of 83 percent and 87 percent. The polymyxin B group in the same experiment was 86 percent. [1]

**Against MRSA,** four peptides cut recovered bacteria by about 70 percent. g_AMP14 reached 85 percent, against 89 percent for vancomycin. [1]

**Two peptides failed the jump from dish to mouse.** g_AMP41 and g_AMP42 had looked strong in vitro against both species, but the authors say they did not effectively clear the infections in the animals. A follow-up stability test is their explanation: after four hours in serum, less than 60 percent of the starting amount of those two peptides remained, while up to 80 percent remained for the five peptides that did show a therapeutic effect. The paper presents that as a stability result, not as a dosing instruction. [1]

On resistance, they passaged the same strains 20 times. For CRAB, three peptides were unchanged, one doubled and one rose eightfold, against a 32-fold rise for polymyxin B. For MRSA, the peptide shifts were smaller than vancomycin’s, which the paper says rose at least 128-fold. That is a 20-passage comparison, not a promise that resistance cannot develop. [1]

The abstract says this happened without organ damage or disruption of gut microbiota. The results text is narrower. In the groups with a significant effect, the authors report no obvious change in the intestinal community at phylum, class or genus, and no obvious inflammatory infiltration in colon images for several peptides. Kidney images showed a small amount of venous stasis in the peptide groups and the polymyxin B group, and clearer tubular-cell changes in the vancomycin group. [1]

They rename one mined peptide, m_AMP76, Arkwillin, and describe it as a fragment from a protein of the fungus *Clavispora lusitaniae*. They report membrane damage and a gene-expression change in one susceptible *E. coli* strain. This article does not reprint the sequence or the gene list. The clinical strains came from Qilu Hospital, Shandong University. The mouse protocol was approved by the university’s animal-care committee. The authors declare no competing interests. [1]

## How does this compare with earlier AI antibiotic papers?

ProteoGPT searches peptides. Two earlier primary papers searched small molecules. The evidence ceiling is the same.

**Halicin, 2020.** Stokes, Yang, Swanson, Barzilay, Collins and colleagues trained a neural network to predict which molecules inhibit bacterial growth. In *Cell* they report finding halicin in the Drug Repurposing Hub, structurally unlike conventional antibiotics, with activity against pathogens including *Mycobacterium tuberculosis* and carbapenem-resistant Enterobacteriaceae, and in mouse models of *Clostridioides difficile* and pan-resistant *Acinetobacter baumannii*. Of 23 molecules they tested, from predictions over more than 107 million compounds in ZINC15, they report eight antibacterial compounds distant from known antibiotics. [2]

**An explainable search, 20 December 2023.** Wong, Zheng, Valeri, Collins and colleagues measured activity and human-cell toxicity for 39,312 compounds, then used graph-neural-network ensembles to score 12,076,365 compounds. They tested 283. They report that hits against *Staphylococcus aureus* clustered in structural classes the model flagged, and that one class is selective against MRSA and vancomycin-resistant enterococci and reduces bacterial counts in mouse models of MRSA skin and thigh infection. [3]

Put the three side by side and the pattern is stable.

| | ProteoGPT, 2025 [1] | Halicin paper, 2020 [2] | Explainable search, 2023 [3] |
|---|---|---|---|
| What the model searched | Short peptide sequences, mined and generated | Small molecules in chemical libraries | Small molecules, with a substructure explanation |
| What was tested in animals | Seven peptides, thigh infections with CRAB or MRSA | Halicin in two mouse infection models; eight further compounds identified in vitro | One structural class, in MRSA skin and thigh models |
| Human efficacy trial in the paper | No | No | No |

A headline that says “AI discovered an antibiotic” flattens that table. Each paper discovered **candidates** that met the experiments the authors ran. [1][2][3]

## What this means if you are reading from India

The ProteoGPT experiments were done at Shandong University, with isolates from one hospital’s strain bank. The paper does not report an approval for patients in India or anywhere else. A mouse result is not a treatment a hospital can order. [1]

A classifier score, a dish result and a mouse count are three different facts. Our guide to [how to read an AI model card](/article/how-to-read-an-ai-model-card/) is the same habit for ordinary model releases: find the test, the comparator and what the number does not measure. For another scientific model, see [NVIDIA’s Nemotron models for science](/article/nvidia-nemotron-for-science-explained/). g_AMP41 is the caution inside this paper: a high rank and a strong dish result, then no clearance of the infection in mice. Dropping that failure is how a summary outruns the experiment. [1]

## What we don’t know yet

- **An independent repeat of the mouse results.** The sources here are the ProteoGPT paper and two earlier primary papers. [1]
- **Any human study of the seven peptides.** The 2025 paper does not report one. [1]
- **Other pathogens.** The animal infections are one CRAB strain and one MRSA strain, and the authors say their classifiers are qualitative. [1]

## FAQ

### Did AI discover an antibiotic that people can take?

No. The ProteoGPT paper reports peptides that inhibited resistant bacteria in laboratory assays and, for five of seven candidates, reduced bacteria in mouse thigh infections. It does not report a human trial or an approved drug. [1]

### What is ProteoGPT?

A protein language model with more than 124 million parameters, pretrained on 609,216 Swiss-Prot sequences and then adapted into three tools: one that classifies antimicrobial peptides, one that flags cytotoxicity, and one that generates short sequences. It is a research system, not a general-purpose chat model. [1]

### How many sequences did the model actually test in mice?

Seven. The mining search started from 410,192,277 peptide windows. The generator produced 7,798 unique sequences. The authors synthesized 154 mined peptides and 42 generated peptides for laboratory tests, then took seven into the mouse models. [1]

### Why did some peptides work in the dish and not in the mouse?

The authors report that g_AMP41 and g_AMP42 inhibited bacteria in vitro but did not clear the thigh infections. In a serum-stability test, less of those two peptides remained after four hours than of the peptides that did show an effect in mice. The paper treats that as one explanation, not as proof that stability was the only reason. [1]

### Is this the same result as halicin?

No. Halicin is a small molecule reported in a 2020 *Cell* paper, found by a classifier over chemical libraries and tested in different mouse infection models. ProteoGPT searches short peptide sequences. Both papers are preclinical. [1][2]

### Where can the data be checked?

The paper says the datasets used to build and test the models are on Zenodo, and that the generation and prediction code is in a public GitHub repository. It also points to sequence archives for the gene-expression and gut-microbiota data. Those are the authors’ deposits. This article did not re-run the code. [1]

## Sources

1. Wang, Zhao, Li, Xi, Pan, Zhao and Zhang, *A generative artificial intelligence approach for the discovery of antimicrobial peptides against multidrug-resistant bacteria*, *Nature Microbiology*, published 3 October 2025 (volume 10, pages 2997–3012). DOI 10.1038/s41564-025-02114-4. https://www.nature.com/articles/s41564-025-02114-4
2. Stokes, Yang, Swanson, Barzilay, Collins and colleagues, *A Deep Learning Approach to Antibiotic Discovery*, *Cell*, published 20 February 2020. https://doi.org/10.1016/j.cell.2020.01.021
3. Wong, Zheng, Valeri, Collins and colleagues, *Discovery of a structural class of antibiotics with explainable deep learning*, *Nature*, published 20 December 2023 (volume 626, pages 177–185, 2024). DOI 10.1038/s41586-023-06887-8. https://www.nature.com/articles/s41586-023-06887-8

## Methodology note

Research and drafting for the 10 December 2026 revision were AI-assisted. Every number, model name and experimental claim in this version was checked the same day against the three papers above. The ProteoGPT paper was read on the Nature page and the PubMed Central full text. The 2020 paper was read on the *Cell* full text and its PubMed record. The 2023 paper was read on the Nature page, including the abstract and author list.

This account leaves out peptide sequences, synthesis steps, culture conditions and dosing schedules. Mouse elimination rates are the authors’ reported results. A World Health Organization page was requested and did not load, so no WHO figure is used. See our [editorial policy](/editorial-policy/).

## Update

**10 December 2026.** The September 2026 version of this article summarised one *Nature Microbiology* paper in about 900 words, with a single source and no FAQ. This revision adds the screening funnel, the two peptides that failed in mice, the authors’ own limit on their classifiers, and two earlier primary papers so the ProteoGPT result can be compared with halicin and with the 2023 explainable-search study. No claim from the old version was kept if it was not in the paper. The URL is unchanged.
