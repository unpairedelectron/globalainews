// India GPU price tracker: what one GPU-hour costs through the IndiaAI Compute
// Portal, Indian GPU clouds and hyperscalers' Indian regions.
//
// Rules for this file:
// - Every price is a published list price read from the provider's own page,
//   price API or rate card on the `checked` date. No quotes, no estimates.
// - `price` is per INSTANCE per hour as published; the page divides by `gpus`.
// - Prices are pre-tax (GST or local taxes extra) unless `notes` says otherwise.
// - USD prices are converted to rupees on the page with FX below, and are
//   always shown as approximate. Never mix in another exchange rate.

export type GpuKey = 'h100' | 'h200' | 'b200' | 'b300' | 'a100-80' | 'rtx-pro-6000' | 'l40s';
export type Route = 'IndiaAI' | 'Indian cloud' | 'Hyperscaler (India region)';

export interface GpuOffer {
  gpu: GpuKey;
  provider: string;
  route: Route;
  product: string;      // instance / SKU name as the provider writes it
  variant: string;      // GPU variant actually supplied
  gpus: number;         // GPUs in the instance the price refers to
  price: number;        // per instance per hour, on-demand
  currency: 'INR' | 'USD';
  // Bigger servers whose listed price is not simply the 1-GPU price times the GPUs. Price per server-hour;
  // `as` names the variant when the cheapest listing is a different one.
  servers?: { gpus: number; price: number; term: number; as?: string }[];
  term?: { label: string; price: number; gpus?: number }; // cheapest published longer-term rate, per instance per hour; gpus: smallest number sold on that term
  region?: string;
  notes?: string;
  source: { label: string; url: string };
  checked: string;      // YYYY-MM-DD
}

export const GPUS: Record<GpuKey, { name: string; gb: number; blurb: string }> = {
  h100: { name: 'NVIDIA H100', gb: 80, blurb: 'The workhorse for training and serving large models; 80 GB (SXM) or 94 GB (NVL).' },
  h200: { name: 'NVIDIA H200', gb: 141, blurb: 'H100 with 141 GB of faster memory; fits bigger models per GPU.' },
  b200: { name: 'NVIDIA B200', gb: 180, blurb: 'Blackwell generation; the newest GPU most Indian providers list.' },
  // AWS lists 2,144 GB for eight (268 GB each); E2E’s B300 page gives 288 GB. The lower figure keeps the planner on the safe side.
  b300: { name: 'NVIDIA B300', gb: 268, blurb: 'Blackwell Ultra; the largest memory here, at 268 GB per GPU as AWS lists it.' },
  'a100-80': { name: 'NVIDIA A100 80 GB', gb: 80, blurb: 'Previous generation; still common for fine-tuning and inference.' },
  'rtx-pro-6000': { name: 'NVIDIA RTX PRO 6000', gb: 96, blurb: '96 GB Blackwell card for inference and graphics; double the L40S’s memory.' },
  l40s: { name: 'NVIDIA L40S', gb: 48, blurb: '48 GB inference and graphics card; the cheapest serious option for serving models.' },
};

// Exchange rate: derived from the ECB euro foreign exchange reference rates. The ECB lets anyone reuse its
// statistics free of charge, commercially or not, if the source is quoted and the figures are not modified.
// We store the two published rates unchanged and derive INR per USD from them (INR per EUR / USD per EUR).
// Do not switch back to FBIL: its terms limit the free website data to non-commercial viewing.
const ECB = { inrPerEur: 99.8255, usdPerEur: 1.0677, date: '2026-12-28' };
export const FX = {
  inrPerUsd: Math.round((ECB.inrPerEur / ECB.usdPerEur) * 100) / 100,
  date: ECB.date,
  ecb: ECB,
  source: {
    label: `ECB euro reference rates for 28 Dec 2026 (₹${ECB.inrPerEur} and $${ECB.usdPerEur} per euro). Source: ECB statistics`,
    url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html',
  },
};

// The IndiaAI subsidy: the portal states a maximum of 40% of compute cost, subject to approval.
export const INDIAAI_SUBSIDY_MAX = 0.4;

const INDIAAI = { label: 'IndiaAI Compute Portal price calculator (last updated 14 Nov 2026)', url: 'https://compute.indiaai.gov.in/indiaaipricecalculator' };
const E2E = { label: 'E2E Networks rate card (pricing.json)', url: 'https://www.e2enetworks.com/pricing' };
const YOTTA = { label: 'Yotta Shakti Cloud pricing', url: 'https://shakticloud.ai/pricing' };
const AWS = { label: 'AWS EC2 price list, Asia Pacific (Mumbai), published 28 Dec 2026', url: 'https://aws.amazon.com/ec2/pricing/on-demand/' };
const AZURE = { label: 'Azure retail prices API, Central India', url: 'https://azure.microsoft.com/en-in/pricing/details/virtual-machines/linux/' };
const C = '2026-12-29';

export const GPU_OFFERS: GpuOffer[] = [
  // ---- H100 ----
  { gpu: 'h100', provider: 'IndiaAI Compute Portal', route: 'IndiaAI', product: 'H100SXM.1x', variant: 'H100 SXM 80 GB', gpus: 1, price: 153.0, currency: 'INR', term: { label: '12-month reserved', price: 117.0 }, notes: 'Eligible, approved projects only. Before the subsidy of up to 40%. GST extra.', source: INDIAAI, checked: C },
  { gpu: 'h100', provider: 'E2E Networks', route: 'Indian cloud', product: 'H100', variant: 'H100 80 GB', gpus: 1, price: 379.05, currency: 'INR', term: { label: 'Committed (3+ months)', price: 347.7 }, notes: 'Spot (interruptible) ₹70/hr. GST extra.', source: E2E, checked: C },
  { gpu: 'h100', provider: 'Yotta Shakti Cloud', route: 'Indian cloud', product: 'VM – 1 x H100 On Demand', variant: 'H100 SXM 80 GB', gpus: 1, price: 596, currency: 'INR', term: { label: 'Bare metal, 8 GPUs, monthly', price: 428, gpus: 8 }, notes: 'Bare-metal rate is per GPU for an 8-GPU server. Tax treatment not stated on the page.', source: YOTTA, checked: C },
  { gpu: 'h100', provider: 'AWS', route: 'Hyperscaler (India region)', product: 'p5.4xlarge', variant: 'H100 80 GB', gpus: 1, price: 8.256, currency: 'USD', region: 'Mumbai (ap-south-1)', notes: 'Linux, on-demand. Taxes extra.', source: AWS, checked: C },
  { gpu: 'h100', provider: 'Microsoft Azure', route: 'Hyperscaler (India region)', product: 'NC40ads H100 v5', variant: 'H100 NVL 94 GB', gpus: 1, price: 9.772, currency: 'USD', region: 'Central India (Pune)', notes: 'Linux, pay-as-you-go. A different H100 variant (NVL). Taxes extra.', source: AZURE, checked: C },

  // ---- H200 ----
  { gpu: 'h200', provider: 'IndiaAI Compute Portal', route: 'IndiaAI', product: 'H200SXM.1x', variant: 'H200 SXM 141 GB', gpus: 1, price: 140.0, servers: [{ gpus: 2, price: 292.75, term: 276.18, as: 'H200 NVL' }, { gpus: 4, price: 585.5, term: 552.36, as: 'H200 NVL' }, { gpus: 8, price: 1125, term: 785 }], currency: 'INR', term: { label: '12-month reserved', price: 100.0 }, notes: 'Two- and four-GPU H200 SXM servers are listed at ₹255 per GPU-hour; the H200 NVL is about ₹146 per GPU-hour in every size. Eligible projects only; before subsidy; GST extra.', source: INDIAAI, checked: C },
  { gpu: 'h200', provider: 'E2E Networks', route: 'Indian cloud', product: 'H200', variant: 'H200 141 GB', gpus: 1, price: 502.55, currency: 'INR', term: { label: 'Committed (3+ months)', price: 462.65 }, notes: 'Spot ₹88/hr. GST extra.', source: E2E, checked: C },
  { gpu: 'h200', provider: 'AWS', route: 'Hyperscaler (India region)', product: 'p5en.48xlarge', variant: 'H200 141 GB', gpus: 8, price: 75.9552, currency: 'USD', region: 'Mumbai (ap-south-1)', notes: 'Sold as an 8-GPU instance only. Linux, on-demand. Taxes extra.', source: AWS, checked: C },

  // ---- B200 ----
  { gpu: 'b200', provider: 'IndiaAI Compute Portal', route: 'IndiaAI', product: 'B200SXM.1x', variant: 'B200 SXM', gpus: 1, price: 290.7, currency: 'INR', term: { label: '12-month reserved', price: 251.1 }, notes: 'On 29 December 2026 the portal’s calculator listed this rate but did not let users select the GPU; it does not say why. Eligible projects only; before subsidy; GST extra.', source: INDIAAI, checked: C },
  { gpu: 'b200', provider: 'E2E Networks', route: 'Indian cloud', product: 'B200', variant: 'B200 180 GB', gpus: 1, price: 759.05, currency: 'INR', term: { label: 'Committed (3+ months)', price: 683.05 }, notes: 'GST extra.', source: E2E, checked: C },
  { gpu: 'b200', provider: 'AWS', route: 'Hyperscaler (India region)', product: 'p6-b200.48xlarge', variant: 'B200', gpus: 8, price: 160.64525, currency: 'USD', region: 'Mumbai (ap-south-1)', notes: 'Sold as an 8-GPU instance only. Linux, on-demand. Taxes extra.', source: AWS, checked: C },

  // ---- B300 ----
  { gpu: 'b300', provider: 'IndiaAI Compute Portal', route: 'IndiaAI', product: 'B300SXM.1x', variant: 'B300 SXM', gpus: 1, price: 351, currency: 'INR', term: { label: '12-month reserved', price: 319.5 }, notes: 'When we checked on 31 December 2026, the portal’s calculator listed this rate but did not let users select the GPU; it does not say why. Eligible projects only; before subsidy; GST extra.', source: INDIAAI, checked: '2026-12-31' },
  { gpu: 'b300', provider: 'AWS', route: 'Hyperscaler (India region)', product: 'p6-b300.48xlarge', variant: 'B300', gpus: 8, price: 200.80656, currency: 'USD', region: 'Hyderabad (ap-south-2)', notes: 'Sold as an 8-GPU instance only. Not in AWS’s Mumbai price list. Linux, on-demand. Taxes extra.', source: { label: 'AWS EC2 price list, Asia Pacific (Hyderabad), published 29 Dec 2026', url: 'https://aws.amazon.com/ec2/pricing/on-demand/' }, checked: '2026-12-31' },

  // ---- A100 80 GB ----
  { gpu: 'a100-80', provider: 'IndiaAI Compute Portal', route: 'IndiaAI', product: 'A100.80GB.1x', variant: 'A100 80 GB', gpus: 1, price: 135.9, currency: 'INR', term: { label: '12-month reserved', price: 81.0 }, notes: 'Eligible projects only; before subsidy; GST extra.', source: INDIAAI, checked: C },
  { gpu: 'a100-80', provider: 'E2E Networks', route: 'Indian cloud', product: 'A100 80GB', variant: 'A100 80 GB', gpus: 1, price: 189, currency: 'INR', notes: 'Spot ₹66/hr. GST extra.', source: E2E, checked: C },
  { gpu: 'a100-80', provider: 'Microsoft Azure', route: 'Hyperscaler (India region)', product: 'NC24ads A100 v4', variant: 'A100 80 GB PCIe', gpus: 1, price: 5.142, currency: 'USD', region: 'Central India (Pune)', notes: 'Linux, pay-as-you-go. Taxes extra.', source: AZURE, checked: C },

  // ---- RTX PRO 6000 (Blackwell, 96 GB) ----
  { gpu: 'rtx-pro-6000', provider: 'IndiaAI Compute Portal', route: 'IndiaAI', product: 'RTX.PRO.6000.1x', variant: 'RTX PRO 6000', gpus: 1, price: 114.6, currency: 'INR', term: { label: '12-month reserved', price: 99.0 }, notes: 'On 29 December 2026 the portal’s calculator listed this rate but did not let users select the GPU; it does not say why. The portal does not state this GPU’s memory or edition. Eligible projects only; before subsidy; GST extra.', source: INDIAAI, checked: C },
  { gpu: 'rtx-pro-6000', provider: 'E2E Networks', route: 'Indian cloud', product: 'RTX PRO 6000', variant: 'RTX PRO 6000 Server Edition 96 GB', gpus: 1, price: 236.55, currency: 'INR', term: { label: 'Committed (3+ months)', price: 217.55 }, notes: 'GST extra.', source: E2E, checked: C },
  { gpu: 'rtx-pro-6000', provider: 'AWS', route: 'Hyperscaler (India region)', product: 'g7e.2xlarge', variant: 'RTX PRO 6000 Server Edition 96 GB', gpus: 1, price: 5.49303, currency: 'USD', region: 'Mumbai (ap-south-1)', notes: 'Linux, on-demand. Taxes extra.', source: { ...AWS, label: 'AWS EC2 price list, Asia Pacific (Mumbai), published 28 Dec 2026' }, checked: C },
  { gpu: 'rtx-pro-6000', provider: 'Microsoft Azure', route: 'Hyperscaler (India region)', product: 'NC144lds xl RTXPRO6000BSE v6', variant: 'RTX PRO 6000 Server Edition 96 GB', gpus: 1, price: 7.7, currency: 'USD', region: 'Central India (Pune)', notes: 'Smallest size with a whole GPU; Azure also rents quarter- and half-GPU sizes. Linux, pay-as-you-go. Taxes extra.', source: AZURE, checked: C },

  // ---- L40S ----
  { gpu: 'l40s', provider: 'IndiaAI Compute Portal', route: 'IndiaAI', product: 'L40S.1x', variant: 'L40S 48 GB', gpus: 1, price: 67.5, servers: [{ gpus: 4, price: 306, term: 180 }], currency: 'INR', term: { label: '12-month reserved', price: 45.0 }, notes: 'A four-GPU server is listed at ₹76.50 per GPU-hour. Eligible projects only; before subsidy; GST extra.', source: INDIAAI, checked: C },
  { gpu: 'l40s', provider: 'E2E Networks', route: 'Indian cloud', product: 'L40S', variant: 'L40S 48 GB', gpus: 1, price: 102, currency: 'INR', notes: 'GST extra.', source: E2E, checked: C },
  { gpu: 'l40s', provider: 'Yotta Shakti Cloud', route: 'Indian cloud', product: 'VM – 1 x L40S On Demand', variant: 'L40S 48 GB', gpus: 1, price: 302, currency: 'INR', term: { label: 'Bare metal, 4 GPUs, monthly', price: 238, gpus: 4 }, notes: 'Bare-metal rate is per GPU for a 4-GPU server. Tax treatment not stated on the page.', source: YOTTA, checked: C },
  { gpu: 'l40s', provider: 'AWS', route: 'Hyperscaler (India region)', product: 'g6e.xlarge', variant: 'L40S 48 GB', gpus: 1, price: 2.235, currency: 'USD', region: 'Mumbai (ap-south-1)', notes: 'Linux, on-demand. Taxes extra.', source: AWS, checked: C },
];

// Context figures from government sources (shown beside the price table).
export const INDIAAI_CONTEXT = [
  { text: 'The government’s headline figure: more than 38,000 GPUs “available at ₹65 per hour”. This is a programme-wide average, not the rate for any one GPU.', source: { label: 'PIB, Democratising AI in India, 10 Feb 2026', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026210784401.pdf' } },
  { text: 'By August 2026, 237 projects had used subsidised compute, covering 93.18 lakh GPU-hours.', source: { label: 'PIB factsheet, 13 Aug 2026', url: 'https://www.pib.gov.in/FactsheetDetails.aspx?Id=150860&lang=1&reg=48' } },
];

/** Per-GPU-hour price in the offer's own currency. */
export const perGpu = (o: GpuOffer, price = o.price) => price / o.gpus;
/** Per-GPU-hour price in rupees (USD converted at FX.inrPerUsd). */
export const perGpuInr = (o: GpuOffer, price = o.price) => perGpu(o, price) * (o.currency === 'USD' ? FX.inrPerUsd : 1);
