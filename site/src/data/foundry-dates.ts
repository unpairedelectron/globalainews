// Retirement dates for OpenAI models on Microsoft Foundry (Azure OpenAI), which differ from
// OpenAI's own. Read from Microsoft's model retirement schedule on FOUNDRY.checked.
// `openai` is only needed when the version is not in retirements.ts; the page looks up the rest there.
export const FOUNDRY = {
  checked: '2027-01-01',
  schedule: { label: 'Microsoft Foundry model retirement schedule', url: 'https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule' },
  policy: { label: 'Microsoft Foundry lifecycle and support policy', url: 'https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements' },
};

export interface FoundryDate { model: string; version: string; id: string; foundry: string; openai?: string }

export const FOUNDRY_DATES: FoundryDate[] = [
  { model: 'gpt-4o', version: '2024-05-13', id: 'gpt-4o-2024-05-13', foundry: '2027-01-14', openai: '2026-10-23' },
  { model: 'gpt-4o', version: '2024-08-06', id: 'gpt-4o-2024-08-06', foundry: '2027-04-14' },
  { model: 'gpt-4o', version: '2024-11-20', id: 'gpt-4o-2024-11-20', foundry: '2027-04-14' },
  { model: 'gpt-4o-mini', version: '2024-07-18', id: 'gpt-4o-mini-2024-07-18', foundry: '2027-04-14' },
  { model: 'gpt-4.1', version: '2025-04-14', id: 'gpt-4.1-2025-04-14', foundry: '2027-04-14' },
  { model: 'gpt-4.1-mini', version: '2025-04-14', id: 'gpt-4.1-mini-2025-04-14', foundry: '2027-04-14' },
  { model: 'gpt-5', version: '2025-08-07', id: 'gpt-5-2025-08-07', foundry: '2027-02-09' },
  { model: 'gpt-5-mini', version: '2025-08-07', id: 'gpt-5-mini-2025-08-07', foundry: '2027-07-13' },
  { model: 'gpt-5-nano', version: '2025-08-07', id: 'gpt-5-nano-2025-08-07', foundry: '2027-02-09' },
  { model: 'gpt-5.1', version: '2025-11-13', id: 'gpt-5.1-2025-11-13', foundry: '2027-07-13' },
  { model: 'whisper', version: '001', id: 'whisper-1', foundry: '2027-02-26' },
];
