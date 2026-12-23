// Open datasets: the same data that powers the trackers and tools, published
// as JSON and CSV under CC BY 4.0 so journalists, researchers and developers
// can reuse it with a credit link. Built from the data files at every deploy.
import { SITE } from '../site.config';
import { RETIREMENTS, SOURCES as RT_SOURCES } from '../data/retirements';
import { GPU_OFFERS, GPUS, FX, perGpu, perGpuInr } from '../data/gpu-prices';
import { CAPEX_TRACKER, INDIA_AI_TRACKER } from '../data/trackers';
import { TOKEN_GAP } from './token-gap';

export interface Dataset {
  id: string;
  title: string;
  description: string;
  page: string;           // the tracker or tool page the data belongs to
  columns: string[];
  rows: Record<string, string | number>[];
  sources: string[];
  checked: string;
}

const latest = (xs: string[]) => [...xs].sort().at(-1)!;

export const DATASETS: Dataset[] = [
  {
    id: 'model-retirements',
    title: 'AI model retirement dates (OpenAI, Anthropic)',
    description: 'Announced shutdown and retirement dates for OpenAI and Anthropic models and API features, with the vendor-recommended replacement.',
    page: '/trackers/model-retirements/',
    columns: ['date', 'date_kind', 'vendor', 'kind', 'what', 'outcome', 'replacement', 'notice_date', 'source_url', 'checked'],
    rows: [...RETIREMENTS].sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999')).map((r) => ({
      date: r.date, date_kind: r.dateKind, vendor: r.vendor, kind: r.kind, what: r.what.join('; '), outcome: r.outcome,
      replacement: r.replacement, notice_date: r.notice ?? '', source_url: RT_SOURCES[r.source].url, checked: r.checked,
    })),
    sources: Object.values(RT_SOURCES).map((s) => s.url),
    checked: latest(RETIREMENTS.map((r) => r.checked)),
  },
  {
    id: 'indian-language-token-premium',
    title: 'Indian-language token premium (same text, tiktoken)',
    description: 'Tokens needed for Articles 1–3 of the Universal Declaration of Human Rights in English and 10 Indian languages, counted with OpenAI’s o200k_base and cl100k_base tokenizers, and the multiple versus English.',
    page: '/tools/token-cost-calculator/',
    columns: ['language', 'iso639_3', 'characters', 'tokens_o200k_base', 'x_english_o200k_base', 'tokens_cl100k_base', 'x_english_cl100k_base'],
    rows: TOKEN_GAP.map((r) => ({
      language: r.name, iso639_3: r.code, characters: r.chars, tokens_o200k_base: r.o200k, x_english_o200k_base: +r.ratio.toFixed(3),
      tokens_cl100k_base: r.cl100k, x_english_cl100k_base: +r.ratioOld.toFixed(3),
    })),
    sources: ['https://www.ohchr.org/en/human-rights/universal-declaration/translations', 'https://github.com/openai/tiktoken'],
    checked: '2026-11-30',
  },
  {
    id: 'india-gpu-prices',
    title: 'India GPU cloud prices (per GPU-hour)',
    description: 'Published on-demand prices for NVIDIA GPUs via the IndiaAI Compute Portal, Indian GPU clouds and hyperscalers’ Indian regions, per GPU-hour, pre-tax.',
    page: '/trackers/gpu-prices/',
    columns: ['gpu', 'provider', 'route', 'product', 'variant', 'gpus_in_instance', 'price_per_instance_hour', 'currency', 'price_per_gpu_hour', 'approx_inr_per_gpu_hour', 'region', 'notes', 'source_url', 'checked'],
    rows: GPU_OFFERS.map((o) => ({
      gpu: GPUS[o.gpu].name, provider: o.provider, route: o.route, product: o.product, variant: o.variant, gpus_in_instance: o.gpus,
      price_per_instance_hour: o.price, currency: o.currency, price_per_gpu_hour: +perGpu(o).toFixed(4), approx_inr_per_gpu_hour: Math.round(perGpuInr(o)),
      region: o.region ?? '', notes: o.notes ?? '', source_url: o.source.url, checked: o.checked,
    })),
    sources: [...new Set(GPU_OFFERS.map((o) => o.source.url)), FX.source.url],
    checked: latest(GPU_OFFERS.map((o) => o.checked)),
  },
  {
    id: 'india-ai-tracker',
    title: 'India AI rules, public compute and models',
    description: 'Status of India’s AI rules (in force, phased or not law), IndiaAI Mission compute figures and Indian open-weight models, one row each.',
    page: '/trackers/india-ai/',
    columns: ['section', 'item', 'status', 'binding', 'date', 'who_it_affects', 'detail', 'source_url', 'checked'],
    rows: INDIA_AI_TRACKER.flatMap((s) => s.rows.map((r) => ({
      section: s.title, item: r.item, status: r.status ?? '', binding: r.force ?? '', date: r.date, who_it_affects: r.who ?? '',
      detail: r.detail, source_url: r.source.url, checked: r.checked,
    }))),
    sources: [...new Set(INDIA_AI_TRACKER.flatMap((s) => s.rows.map((r) => r.source.url)))],
    checked: latest(INDIA_AI_TRACKER.flatMap((s) => s.rows.map((r) => r.checked))),
  },
  {
    id: 'bigtech-ai-capex-2026',
    title: 'Big Tech 2026 capex guidance',
    description: '2026 capital-expenditure guidance from Alphabet, Amazon, Meta and Microsoft, on each company’s own basis (US$ billions). Not additive.',
    page: '/trackers/ai-capex/',
    columns: ['company', 'min_usd_billion', 'max_usd_billion', 'guidance', 'basis', 'latest_quarter', 'source_url', 'checked'],
    rows: CAPEX_TRACKER.map((r) => ({
      company: r.company, min_usd_billion: r.min, max_usd_billion: r.max, guidance: r.guidance, basis: r.basis,
      latest_quarter: r.latestQuarter, source_url: r.source.url, checked: r.checked,
    })),
    sources: CAPEX_TRACKER.map((r) => r.source.url),
    checked: latest(CAPEX_TRACKER.map((r) => r.checked)),
  },
];

export const LICENSE = { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' };
export const credit = (d: Dataset) => `${d.title}, ${SITE.name}, ${SITE.url}${d.page}`;

export function toCsv(d: Dataset): string {
  const esc = (v: unknown) => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  return [d.columns.join(','), ...d.rows.map((r) => d.columns.map((c) => esc(r[c])).join(','))].join('\n') + '\n';
}

export function toJson(d: Dataset) {
  return {
    title: d.title, description: d.description, publisher: SITE.name, page: `${SITE.url}${d.page}`,
    license: LICENSE, attribution: `Source: ${credit(d)}`, last_checked: d.checked, sources: d.sources,
    columns: d.columns, rows: d.rows,
  };
}

// Schema.org helpers for the tracker pages, so each tracker's Dataset markup
// points at the same downloadable files and licence as /datasets/.
export const distribution = (id: string) => [
  { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE.url}/datasets/${id}.csv` },
  { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${SITE.url}/datasets/${id}.json` },
];
export const trackerBreadcrumb = (name: string, path: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
    { '@type': 'ListItem', position: 2, name: 'Trackers', item: `${SITE.url}/trackers/` },
    { '@type': 'ListItem', position: 3, name, item: `${SITE.url}${path}` },
  ],
});
