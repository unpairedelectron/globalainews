// Which Data Desk tracker (or tool) an article should point readers to. Articles are
// matched on their tags (and, for the India AI tracker, on the explainers the
// tracker rows already cite). The box sits at the end of the article body, so
// every reader who finishes a relevant piece sees the live data behind it.
import { INDIA_AI_TRACKER } from './trackers';

export interface TrackerLink { href: string; title: string; blurb: string }

const TRACKERS: (TrackerLink & { match: RegExp })[] = [
  {
    href: '/trackers/model-retirements/',
    title: 'AI model retirement tracker',
    blurb: 'Every announced OpenAI and Anthropic shutdown date, with days left and what to move to.',
    match: /deprecation|^api$|migration/i,
  },
  {
    href: '/trackers/gpu-prices/',
    title: 'India GPU price tracker',
    blurb: 'What one H100, H200, B200, B300, A100, RTX PRO 6000 or L40S hour costs in India, from the IndiaAI portal to AWS Mumbai.',
    match: /^indiaai$|compute|gpu/i,
  },
  {
    href: '/tools/token-cost-calculator/',
    title: 'AI token cost calculator',
    blurb: 'Count tokens and estimate API cost in English and Indian languages, using vendor list prices.',
    match: /^tokens?$|api pricing/i,
  },
  {
    href: '/trackers/india-ai/',
    title: 'India AI tracker',
    blurb: 'India’s AI rules in force or in draft, IndiaAI compute figures and Indian foundation models, each with its source.',
    match: /india|meity|it rules|dpdp|depa|sarvam|bharatgen/i,
  },
  {
    href: '/trackers/ai-capex/',
    title: 'Big Tech AI capex tracker',
    blurb: '2026 capital-spending guidance from Alphabet, Amazon, Meta and Microsoft, and what each figure includes.',
    match: /capex|data cent/i,
  },
];

const INDIA_EXPLAINERS = new Set(
  INDIA_AI_TRACKER.flatMap((s) => s.rows.map((r) => r.article).filter(Boolean)),
);

/** Up to `n` trackers relevant to an article, most specific first. */
export function trackersFor(id: string, tags: string[], n = 2): TrackerLink[] {
  const out = TRACKERS.filter((t) =>
    tags.some((tag) => t.match.test(tag)) || (t.href === '/trackers/india-ai/' && INDIA_EXPLAINERS.has(id)),
  );
  return out.slice(0, n).map(({ href, title, blurb }) => ({ href, title, blurb }));
}
