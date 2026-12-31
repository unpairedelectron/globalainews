// Price presets for the token cost calculator. Only prices read from the
// vendor's own page go here, with the date they were checked. Readers can
// always type their own price.
export const PRICE_PRESETS = [
  { id: 'mistral-small-4', label: 'Mistral Small 4', input: 0.15, output: 0.6, source: 'https://docs.mistral.ai/models/model-cards/mistral-small-4-0-26-03', checked: '2026-12-31' },
  // Read from Google's own pricing page on 2026-12-01; re-checked unchanged on 2026-12-09, 2026-12-12, 2026-12-13, 2026-12-15, 2026-12-17, 2026-12-22, 2026-12-23, 2026-12-25, 2026-12-28, 2026-12-29 and 2026-12-31. Gemini 4 Carbon's
  // introductory rate ($2.00/$10.00) ended on 2026-11-30; these are the
  // standing rates. Gemini 3.8 Flash is still on an introductory rate that
  // Google says rises to $1.50/$7.50 on 2027-01-01, so its label carries the
  // end date, and the first build on or after that date switches to the new rate.
  { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon', input: 4.0, output: 20.0, source: 'https://aistudio.google.com/docs/pricing', checked: '2026-12-31' },
  { id: 'gemini-3-8-flash', ...(new Date().toISOString() < '2027-01-01' ? { label: 'Gemini 3.8 Flash (rate to 31 Dec 2026)', input: 0.75, output: 3.75 } : { label: 'Gemini 3.8 Flash', input: 1.5, output: 7.5 }), source: 'https://aistudio.google.com/docs/pricing', checked: '2026-12-31' },
  { id: 'gemini-3-5-flash-lite', label: 'Gemini 3.5 Flash-Lite', input: 0.3, output: 2.5, source: 'https://aistudio.google.com/docs/pricing', checked: '2026-12-31' },
  // Added 2026-12-22, read from each vendor's own pricing page that day. The calculator had no
  // OpenAI or Anthropic preset at all, which left out the two vendors readers ask about most.
  // Both vendors price by prompt length, so the labels carry the tier rather than letting one
  // number look universal:
  //  - OpenAI publishes "short" and "long" context rates. Its page states that above 272,000
  //    input tokens the long rates apply to *all* input and output tokens in that request, so a
  //    single long prompt reprices the whole call (gpt-6.3-astra goes $8.00/$40.00 to $16.00/$60.00).
  //  - Anthropic prices Claude Haiku 5.5 differently above 100,000 tokens ($0.50/$2.50).
  // Figures below are the base input and output rates per 1M tokens, excluding caching.
  { id: 'gpt-6-3-astra', label: 'GPT-6.3 Astra (to 272K input tokens)', input: 8.0, output: 40.0, source: 'https://developers.openai.com/api/docs/pricing', checked: '2026-12-31' },
  { id: 'gpt-6-2-sol', label: 'GPT-6.2 Sol (to 272K input tokens)', input: 2.0, output: 10.0, source: 'https://developers.openai.com/api/docs/pricing', checked: '2026-12-31' },
  { id: 'gpt-6-luna', label: 'GPT-6 Luna (to 272K input tokens)', input: 0.1, output: 0.5, source: 'https://developers.openai.com/api/docs/pricing', checked: '2026-12-31' },
  { id: 'claude-opus-5-6', label: 'Claude Opus 5.6', input: 4.0, output: 20.0, source: 'https://platform.claude.com/docs/en/about-claude/pricing', checked: '2026-12-31' },
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5', input: 4.0, output: 20.0, source: 'https://platform.claude.com/docs/en/about-claude/pricing', checked: '2026-12-31' },
  { id: 'claude-sonnet-5-6', label: 'Claude Sonnet 5.6', input: 2.0, output: 10.0, source: 'https://platform.claude.com/docs/en/about-claude/pricing', checked: '2026-12-31' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5', input: 2.0, output: 10.0, source: 'https://platform.claude.com/docs/en/about-claude/pricing', checked: '2026-12-31' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5 (prompts to 100K tokens)', input: 0.1, output: 0.5, source: 'https://platform.claude.com/docs/en/about-claude/pricing', checked: '2026-12-31' },
];
