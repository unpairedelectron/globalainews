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
  date: string;          // shutdown / retirement date; empty when dateKind is 'to-be-announced'
  dateKind: 'shutdown' | 'not-sooner-than' | 'to-be-announced';
  outcome: string;       // what happens on the date
  replacement: string;   // vendor's recommended path
  notice?: string;       // date the deprecation was announced
  source: keyof typeof SOURCES;
  checked: string;
}

export const SOURCES = {
  openai: { label: 'OpenAI: Deprecations', url: 'https://developers.openai.com/api/docs/deprecations' },
  openaiFt: { label: 'OpenAI: Supervised fine-tuning guide', url: 'https://developers.openai.com/api/docs/guides/supervised-fine-tuning' },
  openaiEvals: { label: 'OpenAI: Migrate from OpenAI Evals', url: 'https://developers.openai.com/api/docs/guides/evals' },
  openaiAgents: { label: 'OpenAI: Migrate from Agent Builder', url: 'https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder' },
  anthropic: { label: 'Anthropic: Model deprecations', url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations' },
} as const;

export const RETIREMENTS: Retirement[] = [
  // --- Already past (kept until more than 90 days old) ---
  { vendor: 'Anthropic', kind: 'model', what: ['claude-sonnet-4-5-20250929', 'claude-sonnet-4-5'], date: '2026-11-30', dateKind: 'shutdown', outcome: 'Retired on Anthropic-operated platforms: requests fail (still offered as deprecated on Amazon Bedrock)', replacement: 'claude-sonnet-5-6', notice: '2026-09-30', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'feature', what: ['/v1/prompts (reusable prompt objects)'], date: '2026-11-30', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'Move prompts into code', notice: '2026-06-03', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'feature', what: ['Evals API and dashboard', 'Datasets', 'prompt optimizer', 'graders for eval workflows'], date: '2026-11-30', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'Promptfoo', notice: '2026-06-03', source: 'openaiEvals', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'feature', what: ['Agent Builder'], date: '2026-11-30', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'Agents SDK or ChatGPT Workspace Agents', notice: '2026-06-03', source: 'openaiAgents', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-image-1-mini', 'gpt-image-1.5', 'gpt-image-1.5-2025-12-16', 'chatgpt-image-latest'], date: '2026-12-01', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-image-2.6-sunburst or gpt-image-2.6-flare', notice: '2026-06-02', source: 'openai', checked: '2027-01-01' },

  // --- Upcoming (the page groups by date at render time; this comment is only a reading aid) ---
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-5', 'gpt-5-2025-08-07', 'o3', 'o3-2025-04-16'], date: '2026-12-11', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-6.2-sol', notice: '2026-06-11', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-5-pro', 'gpt-5-pro-2025-10-06', 'o3-pro', 'o3-pro-2025-06-10'], date: '2026-12-11', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-6.2-sol with reasoning.mode: pro, in the Responses API', notice: '2026-06-11', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-5-mini', 'gpt-5-mini-2025-08-07'], date: '2026-12-11', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-6.1-terra', notice: '2026-06-11', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-5-nano', 'gpt-5-nano-2025-08-07'], date: '2026-12-11', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-6-luna', notice: '2026-06-11', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'feature', what: ['Self-serve fine-tuning API and dashboard'], date: '2026-12-15', dateKind: 'shutdown', outcome: 'Shut down: no new jobs, and the Fine-tuning dashboard tab is gone. The jobs, checkpoint-permissions, graders and model_limits endpoints now return HTTP 410, so past jobs, their events and checkpoints can no longer be looked up. Existing fine-tuned models keep serving until their base model shuts down', replacement: 'Keep using existing fine-tuned models until their base model shuts down; to revoke checkpoint access, an organisation owner contacts Support', notice: '2026-05-07', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['tts-1', 'tts-1-hd', 'gpt-4o-mini-tts', 'gpt-4o-mini-tts-2025-03-20', 'gpt-4o-mini-tts-2025-12-15'], date: '2027-01-06', dateKind: 'shutdown', outcome: 'Shut down. Not a drop-in: OpenAI says the replacement cannot run on /v1/audio/speech and needs the Realtime API, and that the speech "may not match your text word for word"', replacement: 'gpt-realtime-2.1-mini (via the Realtime API)', notice: '2026-10-01', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'feature', what: ['GPT-5.2, GPT-5.4 and GPT-5.4 mini with EU data residency on service_tier: fast or priority'], date: '2027-01-11', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'The same models with EU data residency on standard processing, or the GPT-6.2 family', notice: '2026-11-18', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14'], date: '2027-01-14', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-6-luna', notice: '2026-10-14', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-realtime', 'gpt-realtime-2025-08-28', 'gpt-audio', 'gpt-audio-2025-08-28', 'gpt-4o-realtime', 'gpt-4o-audio'], date: '2027-01-20', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-realtime-2.1 (realtime) or gpt-audio-1.5 (audio)', notice: '2026-07-20', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-realtime-mini', 'gpt-realtime-mini-2025-12-15', 'gpt-audio-mini', 'gpt-audio-mini-2025-12-15', 'gpt-4o-mini-realtime', 'gpt-4o-mini-audio'], date: '2027-01-20', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-realtime-2.1-mini (realtime) or gpt-audio-1.5 (audio)', notice: '2026-07-20', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-4o-mini-transcribe-2025-03-20'], date: '2027-01-20', dateKind: 'shutdown', outcome: 'Shut down (this dated snapshot only; the gpt-4o-mini-transcribe alias follows on 2027-02-26)', replacement: 'gpt-4o-mini-transcribe-2025-12-15', notice: '2026-07-20', source: 'openai', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-opus-4-5-20251101', 'claude-opus-4-5'], date: '2027-01-22', dateKind: 'shutdown', outcome: 'Retirement', replacement: 'claude-opus-5-6, or claude-opus-5-5 if you cannot meet Opus 5.6’s data retention requirement', notice: '2026-11-23', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-5.5-cyber-preview'], date: '2027-02-01', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'The most capable cyber model available to you', notice: '2026-11-05', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-image-2', 'gpt-image-2-2026-04-21'], date: '2027-02-10', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-image-2.6-sunburst or gpt-image-2.6-flare', notice: '2026-11-10', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['whisper-1', 'gpt-4o-transcribe', 'gpt-4o-mini-transcribe', 'gpt-4o-mini-transcribe-2025-12-15', 'gpt-4o-transcribe-diarize'], date: '2027-02-26', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-live-transcribe or gpt-transcribe', notice: '2026-08-26', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'feature', what: ['/v1/audio/translations'], date: '2027-02-26', dateKind: 'shutdown', outcome: 'Shut down', replacement: '/v1/realtime/translations', notice: '2026-08-26', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-5.3-codex', 'gpt-5.1', 'gpt-5.1-2025-11-13'], date: '2027-04-01', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-6.2-sol', notice: '2026-10-01', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-5.4-nano', 'gpt-5.4-nano-2026-03-17'], date: '2027-04-01', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-6-luna', notice: '2026-10-01', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-realtime-2'], date: '2027-06-01', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-realtime-2.1', notice: '2026-12-01', source: 'openai', checked: '2027-01-01' },
  { vendor: 'OpenAI', kind: 'model', what: ['gpt-live-1'], date: '2027-06-01', dateKind: 'shutdown', outcome: 'Shut down', replacement: 'gpt-live-1.1', notice: '2026-12-01', source: 'openai', checked: '2027-01-01' },

  { vendor: 'Anthropic', kind: 'feature', what: ['temperature, top_p and top_k (sampling parameters)'], date: '2026-10-21', dateKind: 'shutdown', outcome: 'Removed in API version 2026-10-21, where they return a 400 error. Tied to the API version you send, not to a calendar cutover: on earlier versions they still work, except that Claude 4.7 and later models and Claude Mythos Preview return an error when one is set to a non-default value', replacement: 'Omit them and steer behaviour by prompting', source: 'anthropic', checked: '2027-01-01' },

  // --- Deprecated, but Anthropic has not published a retirement date ---
  { vendor: 'Anthropic', kind: 'model', what: ['claude-mythos-preview'], date: '', dateKind: 'to-be-announced', outcome: 'Deprecated; retirement date "To be announced"', replacement: '—', notice: '2026-06-09', source: 'anthropic', checked: '2027-01-01' },

  // --- Not yet deprecated: Anthropic's published earliest-retirement floors ---
  { vendor: 'Anthropic', kind: 'model', what: ['claude-haiku-4-5-20251001'], date: '2026-10-15', dateKind: 'not-sooner-than', outcome: 'Floor already passed: may be deprecated at any time (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-opus-4-6'], date: '2027-02-05', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-sonnet-4-6'], date: '2027-02-17', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-fable-5'], date: '2027-06-09', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-mythos-5'], date: '2027-06-09', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-fable-5-1'], date: '2027-09-01', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-mythos-5-1'], date: '2027-09-01', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-fable-5-2'], date: '2027-11-09', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-mythos-5-2'], date: '2027-11-09', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-opus-4-7'], date: '2027-04-16', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-opus-4-8'], date: '2027-05-28', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-sonnet-5'], date: '2027-06-30', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-opus-5'], date: '2027-07-24', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-opus-5-5'], date: '2027-09-22', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-sonnet-5-5'], date: '2027-09-28', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-haiku-5-5'], date: '2027-10-07', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-opus-5-6'], date: '2027-12-21', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
  { vendor: 'Anthropic', kind: 'model', what: ['claude-sonnet-5-6'], date: '2027-12-21', dateKind: 'not-sooner-than', outcome: 'Earliest possible retirement (not yet deprecated)', replacement: '—', source: 'anthropic', checked: '2027-01-01' },
];

export const NOTICE_POLICY = [
  { vendor: 'OpenAI', rule: 'Generally available models: at least 6 months’ notice. Specialised variants and image models: at least 3 months. Preview models: as little as 2 weeks.', source: 'openai' as const },
  { vendor: 'Anthropic', rule: 'At least 60 days’ notice for publicly released models, and each active model also carries a published “not sooner than” retirement date. Affected customers are notified by email and in the documentation.', source: 'anthropic' as const },
];
