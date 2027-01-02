// Tracker data. Every row must come from a primary source we have read, with
// the date it was checked. `article` links to our explainer once published.
export interface TrackerRow {
  item: string;
  status?: string;
  date: string; // date of the event or document (YYYY-MM-DD); empty when the source gives none
  detail: string;
  source: { label: string; url: string };
  checked: string; // YYYY-MM-DD the source was last checked
  article?: string;
  force?: 'law' | 'phased' | 'court' | 'not-law'; // rules only: is it binding?
  who?: string; // rules only: who has to act, in plain words
}

export interface NextDate { date: string; what: string; detail: string; source: { label: string; url: string } }

export interface TrackerSection { title: string; intro?: string; rows: TrackerRow[] }

export const INDIA_AI_TRACKER: TrackerSection[] = [
  {
    title: 'Rules and regulation',
    intro: 'What binds you today, what is coming, and what is only advice or a proposal.',
    rows: [
      {
        item: 'IT Rules amendment on synthetically generated information',
        force: 'law',
        who: 'Platforms, and AI tools that make or share synthetic audio, images or video.',
        status: 'In force',
        date: '2026-02-20',
        detail: 'India’s deepfake rules. Notified on 10 February 2026 and in force from 20 February. Specified unlawful synthetic content must be blocked and the rest prominently labelled. Unlawful content must come down within three hours of a court order or a reasoned written government intimation.',
        source: { label: 'Gazette of India, G.S.R. 120(E)', url: 'https://egazette.gov.in/WriteReadData/2026/269993.pdf' },
        checked: '2027-01-01',
        article: 'india-deepfake-rules-what-platforms-must-do',
      },
      {
        item: 'Digital Personal Data Protection (DPDP) Act and Rules',
        force: 'phased',
        who: 'Any AI product that processes people’s digital personal data, including from outside India if it serves people here.',
        status: 'Main duties start 13 May 2027',
        date: '2026-11-13',
        detail: 'Not an AI law, but it covers AI that uses personal data. The Rules were notified on 14 November 2025, and Consent Manager registration opened on 13 November 2026. People’s rights, companies’ obligations and the Board’s penalty powers are scheduled for 13 May 2027.',
        source: { label: 'PIB, 14 November 2026', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2336151' },
        checked: '2027-01-01',
        article: 'dpdp-act-ai-teams-consent-withdrawal',
      },
      {
        item: 'AI training and copyright: ANI v OpenAI',
        force: 'court',
        who: 'AI developers who train on published work, and the publishers and artists who own it.',
        status: 'Interim ruling, under appeal',
        date: '2026-07-24',
        detail: 'The Delhi High Court refused to stop OpenAI training on ANI’s news reports. It found, provisionally, that storing them for training is fair dealing under the Copyright Act. ANI has appealed, and the next hearing is listed for 15 March 2027.',
        source: { label: 'MediaNama, updated 18 December 2026', url: 'https://www.medianama.com/2026/12/223-delhi-hc-intervenors-ani-appeal-openai-fair-dealing/' },
        checked: '2027-01-01',
        article: 'india-ai-training-copyright-one-licence',
      },
      {
        item: 'India AI Governance Guidelines',
        force: 'not-law',
        who: 'Anyone building or deploying AI in India, as guidance.',
        status: 'Voluntary',
        date: '2025-11-05',
        detail: 'Released by MeitY on 5 November 2025. They ask for transparency reports and a way to handle complaints, and say a separate AI law “is not needed” at this stage.',
        source: { label: 'MeitY, India AI Governance Guidelines (PDF)', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc2025115685601.pdf' },
        checked: '2027-01-01',
        article: 'india-ai-governance-guidelines-voluntary-vs-binding',
      },
      {
        item: 'Copyright licence for AI training',
        force: 'not-law',
        who: 'AI developers who train on copyrighted work, and the people who own it.',
        status: 'Proposal, needs a change to the Copyright Act',
        date: '2025-12-08',
        detail: 'A DPIIT working paper proposes one mandatory licence for training on copyrighted works, with royalties paid only once a system earns revenue. When we checked on 10 December 2026, we found no sign of its second part.',
        source: { label: 'DPIIT working paper, Part 1', url: 'https://www.dpiit.gov.in/static/uploads/2025/12/ff266bbeed10c48e3479c941484f3525.pdf' },
        checked: '2026-12-10',
        article: 'india-ai-training-copyright-one-licence',
      },
      {
        item: 'Draft amendment on synthetic information (2025)',
        force: 'not-law',
        status: 'Superseded draft',
        date: '2025-10-22',
        detail: 'MeitY’s October 2025 draft, which proposed a fixed 10% marking formula. The final February 2026 rules use different wording.',
        source: { label: 'MeitY draft amendment rules, 2025', url: 'https://www.meity.gov.in/static/uploads/2025/10/9de47fb06522b9e40a61e4731bc7de51.pdf' },
        checked: '2027-01-01',
        article: 'india-ai-consultation-paper-what-is-law',
      },
      {
        item: 'AI regulation consultation paper',
        force: 'not-law',
        who: 'Anyone who wants a say: companies, start-ups, researchers and the public.',
        status: 'Open for comments until 31 January 2027',
        date: '2026-12-24',
        detail: 'MeitY published “Regulatory Framework for Artificial Intelligence in India” on 24 December 2026. It has 26 questions and 15 guiding principles, and leaves open whether India needs an AI law at all. It is marked as a draft for consultation, not a government decision. Comments go to ai.regulation@meity.gov.in or the MyGov portal.',
        source: { label: 'MeitY consultation paper (PDF), 24 December 2026', url: 'https://static.mygov.in/innovateindia/2026/12/24/mygov-10000000002087968705.pdf' },
        checked: '2027-01-01',
        article: 'india-ai-consultation-paper-what-is-law',
      },
    ],
  },
  {
    title: 'IndiaAI Mission and public compute',
    intro: 'Official figures for India’s shared AI compute programme. They describe different stages—target, onboarded, shared, used—and do not add up to a single capacity number.',
    rows: [
      {
        item: 'IndiaAI Mission approved',
        status: 'Approved',
        date: '2024-03-07',
        detail: 'Five-year outlay of ₹10,371.92 crore, with a common compute target of more than 10,000 GPUs.',
        source: { label: 'PIB, Cabinet approves IndiaAI Mission', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2012355' },
        checked: '2027-01-01',
        article: 'india-ai-compute-access-2026',
      },
      {
        item: 'GPUs onboarded',
        status: 'Reported',
        date: '2026-03-25',
        detail: '38,231 GPUs onboarded from 14 providers, according to the government. A PIB backgrounder of 29 October 2026 (release 2329978) says more than 45,000 have been onboarded, without a provider count. Onboarded capacity is not the same as capacity in active use.',
        source: { label: 'PIB, 25 March 2026', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2245063' },
        checked: '2027-01-01',
        article: 'india-ai-compute-access-2026',
      },
      {
        item: 'Provider table on the IndiaAI Compute Portal',
        status: 'Revised',
        date: '2026-11-03',
        detail: 'The portal’s provider/accelerator PDF (file created 3 November 2026) lists 44,077 accelerators from 13 bidders, including non-GPU chips. The 2 September version listed 45,081 from 14; Ctrls Datacenters Ltd’s row of 1,004 is no longer there. The PDF gives no reason and does not say whether the units are installed or bookable. The file returned HTTP 404 on 17 December 2026; by 19 December it was back at the same address, and on 1 January 2027 it was still the 3 November file with the same totals.',
        source: { label: 'IndiaAI Compute Portal, empanelled GPUs PDF', url: 'https://compute.indiaai.gov.in/files/empanelled-gpus.pdf' },
        checked: '2027-01-01',
        article: 'india-ai-compute-access-2026',
      },
      {
        item: 'Shared compute capacity and usage',
        status: 'Reported',
        date: '2026-08-13',
        detail: 'Shared capacity of more than 45,000 GPUs as of June 2026; 237 projects and 93.18 lakh GPU-hours reported by August. The factsheet does not define whether hours are allocated or metered.',
        source: { label: 'PIB factsheet, Semiconductor and AI Revolution', url: 'https://www.pib.gov.in/FactsheetDetails.aspx?Id=150860&lang=1&reg=48' },
        checked: '2027-01-01',
        article: 'india-ai-compute-access-2026',
      },
      {
        item: 'C-DAC tender for up to 10,000 AI compute units',
        status: 'Open: bids due 18 January 2027',
        date: '2026-12-18',
        detail: 'Request for empanelment of AI compute service providers in two stages, first published on 7 October 2026. C-DAC’s sixth corrigendum, published on 18 December, moved bid submission from 22 December 2026 to 18 January 2027, 3:30 p.m. IST, with bids opening on 19 January at 4 p.m. The original deadline was 29 October. Correction: until 23 December this row said we had found no later corrigendum; C-DAC lists all six on its expressions-of-interest page. A tender requirement, not deployed capacity.',
        source: { label: 'C-DAC corrigendum 6, 18 December 2026', url: 'https://www.cdac.in/index.aspx?id=tenders_India-AI-Corrigendum_6' },
        checked: '2027-01-01',
        article: 'indiaai-10000-gpu-tender-explained',
      },
    ],
  },
  {
    title: 'Indian AI models you can download',
    intro: 'Open-weight models from Indian labs, and what each licence allows. Read the licence itself before commercial use.',
    rows: [
      {
        item: 'EKA-1 (Soket)',
        status: 'Downloadable (Apache 2.0)',
        date: '2026-11-03',
        detail: 'Released by the IndiaAI Mission on 3 November. The weights are now public on Soket’s Hugging Face page under Apache 2.0, with no access request needed as of 1 January 2027 (loading needs trust_remote_code). The model card gives 26.3 billion parameters, 3.6 billion active per token, and 7.15 trillion pre- and mid-training tokens plus 1.78 trillion for fine-tuning; the government release said about 7.5 trillion.',
        source: { label: 'Soket, EKA-1 model card on Hugging Face', url: 'https://huggingface.co/soketlabs/EKA-1' },
        checked: '2027-01-01',
        article: 'indiaai-eka-1-dhir-models-explained',
      },
      {
        item: 'Dhīr 2B and Dhīr 5B (ZenteiQ)',
        status: 'Downloadable (Apache 2.0)',
        date: '2026-11-03',
        detail: 'Small models for English and ten Indian languages that ZenteiQ says run fully offline. Dhīr 5B is a mixture-of-experts model with 5.09 billion parameters, 1.79 billion active per token.',
        source: { label: 'ZenteiQ, Dhīr model page', url: 'https://zenteiq.ai/dhir/' },
        checked: '2027-01-01',
        article: 'indiaai-eka-1-dhir-models-explained',
      },
      {
        item: 'Sarvam 30B and Sarvam 105B',
        status: 'Downloadable (Apache 2.0)',
        date: '2026-03-03',
        detail: 'General chat models with 32 billion and 106 billion parameters. No access request needed. Sarvam’s separate translation model uses GPL-3.0, which has stricter sharing terms.',
        source: { label: 'Sarvam, model page on Hugging Face', url: 'https://huggingface.co/sarvamai/sarvam-105b' },
        checked: '2027-01-01',
        article: 'indian-open-ai-models-compared',
      },
      {
        item: 'Param2 17B Thinking (BharatGen)',
        status: 'Downloadable after sign-in (Apache 2.0)',
        date: '2026-02-16',
        detail: 'Reasoning model from the government-funded group led by IIT Bombay, supporting all 22 Scheduled Indian languages. You must sign in to Hugging Face and share your contact details; approval is automatic.',
        source: { label: 'BharatGen, model page on Hugging Face', url: 'https://huggingface.co/bharatgenai/Param2-17B-A2.4B-Thinking' },
        checked: '2027-01-01',
        article: 'indian-open-ai-models-compared',
      },
      {
        item: 'Krutrim-2 Instruct (Ola Krutrim)',
        status: 'Downloadable (its own licence)',
        date: '2025-02-02',
        detail: 'Not an open-source licence. Products that compete with Krutrim are barred at any size, and commercial use above 1 million monthly users needs a separate agreement.',
        source: { label: 'Krutrim Community License Agreement v1.0', url: 'https://huggingface.co/krutrim-ai-labs/Krutrim-2-instruct/raw/main/LICENSE.md' },
        checked: '2027-01-01',
        article: 'indian-open-ai-models-compared',
      },
    ],
  },
];

// Dated events still ahead. Past ones drop off the page by themselves.
export const INDIA_NEXT_DATES: NextDate[] = [
  { date: '2027-01-31', what: 'Comments close on MeitY’s AI regulation paper.', detail: 'It asks 26 questions, including whether India needs a dedicated AI law and who answers for AI agents.', source: { label: 'MyGov, Consultation Paper on AI', url: 'https://innovateindia.mygov.in/ai-consultation/' } },
  { date: '2027-01-18', what: 'Bids close for up to 10,000 more AI compute units.', detail: 'C-DAC has moved this deadline before. Bids are due at 3:30 p.m. IST and open the next day.', source: { label: 'C-DAC corrigendum 6', url: 'https://www.cdac.in/index.aspx?id=tenders_India-AI-Corrigendum_6' } },
  { date: '2027-03-15', what: 'ANI’s appeal against OpenAI is listed at the Delhi High Court.', detail: 'It will review the first ruling, which found that training ChatGPT on ANI’s reports is fair dealing.', source: { label: 'MediaNama, updated 18 December 2026', url: 'https://www.medianama.com/2026/12/223-delhi-hc-intervenors-ani-appeal-openai-fair-dealing/' } },
  { date: '2027-05-13', what: 'The main DPDP duties begin.', detail: 'People gain rights over their data, companies’ obligations start, and the Data Protection Board can investigate and fine.', source: { label: 'PIB, 14 November 2026', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2336151' } },
];

export interface CapexRow {
  company: string;
  min: number; // billions of US dollars
  max: number;
  guidance: string;
  basis: string;
  latestQuarter: string;
  source: { label: string; url: string };
  checked: string;
}

export const CAPEX_TRACKER: CapexRow[] = [
  {
    company: 'Alphabet',
    min: 195,
    max: 205,
    guidance: '$195–205 billion',
    basis: 'Capital expenditures; most spending on technical infrastructure (not an AI-only figure)',
    latestQuarter: 'Q3 2026: $51.4 billion',
    source: { label: 'Alphabet Q3 2026 earnings call, 28 Oct 2026', url: 'https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/default.aspx' },
    checked: '2027-01-01',
  },
  {
    company: 'Amazon',
    min: 220,
    max: 220,
    guidance: '~$220 billion',
    basis: 'Cash capital expenditures; majority for AWS',
    latestQuarter: 'Not used here',
    source: { label: 'Amazon Q3 2026 results, 29 Oct 2026', url: 'https://www.aboutamazon.com/news/company-news/amazon-earnings-q3-2026-report' },
    checked: '2027-01-01',
  },
  {
    company: 'Meta',
    min: 135,
    max: 145,
    guidance: '$135–145 billion',
    basis: 'Capital expenditures including principal payments on finance leases',
    latestQuarter: 'Q3 2026: $34.91 billion (same basis)',
    source: { label: 'Meta Q3 2026 results, 21 Oct 2026', url: 'https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx' },
    checked: '2027-01-01',
  },
  {
    company: 'Microsoft',
    min: 170,
    max: 170,
    guidance: '~$170 billion (calendar 2026 estimate)',
    basis: 'Capital expenditures; fiscal year ends in June, so calendar and fiscal figures differ',
    latestQuarter: 'Quarter to 30 Sep 2026: $45.2 billion, incl. $7.4 billion finance leases',
    source: { label: 'Microsoft FY2027 Q1 earnings call, 28 Oct 2026', url: 'https://www.microsoft.com/en-us/Investor/events/fy-2027/earnings-fy-2027-q1' },
    checked: '2027-01-01',
  },
];

// IndiaAI GPU figures by stage (same unit: GPUs). Different stages, not additive.
export const INDIA_GPU_STAGES = [
  { stage: 'Original target', value: 10000, plus: true, date: 'Mar 2024', source: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2012355', note: 'Common compute target when the IndiaAI Mission was approved' },
  { stage: 'Onboarded', value: 38231, plus: false, date: 'Mar 2026', source: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2245063', note: 'GPUs onboarded from 14 providers, per the government' },
  { stage: 'Shared capacity', value: 45000, plus: true, date: 'Jun 2026', source: 'https://www.pib.gov.in/FactsheetDetails.aspx?Id=150860&lang=1&reg=48', note: 'Shared capacity as of June 2026, per the August factsheet' },
];
