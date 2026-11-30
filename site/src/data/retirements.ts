// AI model and API retirement tracker. Every row comes from the vendor's own
// deprecation page (see SOURCES) and is re-read by the newsroom; `checked` is
// the date the row was last confirmed. Dates are YYYY-MM-DD, as each vendor
// publishes them. Keep vendor wording: OpenAI says "shutdown", Anthropic
// says "retired" — they are the same end state.

export type Vendor = 'OpenAI' | 'Anthropic';
export type Kind = 'model' | 'feature';

export interface Retirement {
  vendor: Vendor;
  kind: Kind;
  what: string[];        // model IDs or feature names
  date: string;          // shutdown / retirement date
  dateKind: 'shutdown' | 'not-sooner-than';
  outcome: string;       // what happens on the date
  replacement: string;   // vendor's recommended path
  notice?: string;       // date the deprecation was announced
  source: keyof typeof SOURCES;
  checked: string;
}

export const SOURCES = {
  openai: { label: 'OpenAI: Deprecations', url: 'https://platform.openai.com/docs/deprecations' },
  openaiFt: { label: 'OpenAI: Supervised fine-tuning guide', url: 'https://developers.openai.com/api/docs/guides/supervised-fine-tuning' },
  anthropic: { label: 'Anthropic: Model deprecations', url: 'https://docs.anthropic.com/en/docs/about-claude/model-deprecations' },
} as const;

export const RETIREMENTS: Retirement[] = [
  { vendor: 'Anthropic', kind: 'model', what: ['claude-sonnet-4-5-20250929', 'claude-sonnet-4-5'], date: '2026-11-30', dateKind: 'shutdown', outcome: 'Retired: requests fail', replacement: 'claude-sonnet-5-5', notice: '2026-09-30', source: 'anthropic', checked: '2026-11-30' },
  { vendor: 'OpenAI', kind: 'feature', what: ['/v1/prompts (reusable prompt objects)'], date: '2026-11-30', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'Move prompt content into application code', notice: '2026-06-03', source: 'openai', checked: '2026-11-30' },
  { vendor: 'OpenAI', kind: 'feature', what: ['Evals dashboard, API and graders'], date: '2026-11-30', dateKind: 'shutdown', outcome: 'Read-only', replacement: 'Promptfoo', notice: '2026-06-03', source: 'openai', checked: '2026-11-30' },
  { vendor: 'OpenAI', kind: 'feature', what: ['Agent Builder'], date: '2026-11-30', dateKind: 'shutdown', outcome: 'Shut down (ChatKit remains available)', replacement: 'Agents SDK or ChatGPT Workspace Agents', notice: '2026-06-03', source: 'openai', checked: '2026-11-30' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-image-1-mini', 'gpt-image-1.5', 'chatgpt-image-latest'], date: '2026-12-01', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-image-2.6-sunburst or gpt-image-2.6-flare', source: 'openai', checked: '2026-11-30' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-5', 'gpt-5-mini', 'gpt-5-nano', 'gpt-5-pro', 'o3', 'o3-pro'], date: '2026-12-11', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-6.1-sol, gpt-6.1-terra or gpt-6-luna', source: 'openai', checked: '2026-11-30' },
  { vendor: 'OpenAI', kind: 'feature', what: ['Self-serve fine-tuning: creating new jobs'], date: '2026-12-15', dateKind: 'shutdown', outcome: 'No new jobs; existing fine-tunes keep serving until their base model shuts down', replacement: 'No hosted replacement', source: 'openaiFt', checked: '2026-11-30' },
  { vendor: 'OpenAI', kind: 'model', what: ['tts-1', 'tts-1-hd', 'gpt-4o-mini-tts'], date: '2027-01-06', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-realtime-2.1-mini', source: 'openai', checked: '2026-11-30' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-4o', 'gpt-4o-mini', 'gpt-4.1', 'gpt-4.1-mini'], date: '2027-01-14', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-6-luna', source: 'openai', checked: '2026-11-30' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-realtime', 'gpt-audio', 'gpt-4o-realtime', 'gpt-4o-audio', 'and their mini variants'], date: '2027-01-20', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-realtime-2.1 or gpt-audio-1.5', source: 'openai', checked: '2026-11-30' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-opus-4-5-20251101'], date: '2027-01-22', dateKind: 'shutdown', outcome: 'Retirement', replacement: 'claude-opus-5-5', source: 'anthropic', checked: '2026-11-30' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-opus-5'], date: '2027-07-24', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2026-11-30' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-sonnet-5-5'], date: '2027-09-28', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2026-11-30' },
];

export const NOTICE_POLICY = [
  { vendor: 'OpenAI', rule: 'Generally available models: at least 6 months’ notice. Specialised variants and image models: at least 3 months. Preview models: as little as 2 weeks.', source: 'openai' as const },
  { vendor: 'Anthropic', rule: 'No class-wide minimum. Each model gets a “not sooner than” retirement date; affected customers are notified by email and in the documentation.', source: 'anthropic' as const },
];
