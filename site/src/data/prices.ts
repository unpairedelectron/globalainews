// Price presets for the token cost calculator. Only prices read from the
// vendor's own page go here, with the date they were checked. Readers can
// always type their own price.
export const PRICE_PRESETS = [
  { id: 'mistral-small-4', label: 'Mistral Small 4', input: 0.15, output: 0.6, source: 'https://docs.mistral.ai/models/model-cards/mistral-small-4-0-26-03', checked: '2026-12-19' },
  // Read from Google's own pricing page on 2026-12-01; re-checked unchanged on 2026-12-09, 2026-12-12, 2026-12-13, 2026-12-15, 2026-12-17 and 2026-12-19. Gemini 4 Carbon's
  // introductory rate ($2.00/$10.00) ended on 2026-11-30; these are the
  // standing rates. Gemini 3.8 Flash is still on an introductory rate that
  // Google says rises to $1.50/$7.50 on 2027-01-01, so its label carries the
  // end date rather than letting a stale number look current.
  { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon', input: 4.0, output: 20.0, source: 'https://ai.google.dev/gemini-api/docs/pricing', checked: '2026-12-19' },
  { id: 'gemini-3-8-flash', label: 'Gemini 3.8 Flash (rate to 31 Dec 2026)', input: 0.75, output: 3.75, source: 'https://ai.google.dev/gemini-api/docs/pricing', checked: '2026-12-19' },
  { id: 'gemini-3-5-flash-lite', label: 'Gemini 3.5 Flash-Lite', input: 0.3, output: 2.5, source: 'https://ai.google.dev/gemini-api/docs/pricing', checked: '2026-12-19' },
];
