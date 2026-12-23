// Finds model IDs in pasted code or config and matches them to the retirement
// table. Pure, so scripts/test-model-scan.mjs can test it. Runs in the browser:
// nothing the reader pastes leaves the page.
import type { Retirement } from '../data/retirements';

export interface Hit {
  id: string;                 // as written in the reader's text
  row?: Retirement;           // absent: a model ID that is not in the table
  via?: string;               // the listed ID, when only the date suffix differs
  cloud?: boolean;            // written the way Bedrock or Google Cloud writes it
}

const ID = /(?<![\w-])(?:(?:gpt|chatgpt|claude|tts|whisper)-[a-z0-9]+(?:[.-][a-z0-9]+)*|o\d(?:-(?:mini|pro|preview|deep-research))?(?:-\d{4}-\d\d-\d\d)?(?![\w-]))/g;
const ENDPOINT = /\/v1\/[a-z]+(?:\/[a-z]+)*/g;
const undated = (id: string) => id.replace(/-(?:\d{4}-\d\d-\d\d|\d{8})$/, '');

export function scan(text: string, rows: Retirement[]): Hit[] {
  const exact = new Map<string, Retirement>();
  const loose = new Map<string, [string, Retirement]>();
  for (const row of rows) for (const w of row.what) {
    const id = w.split(' (')[0];
    if (/\s/.test(id)) continue; // a feature described in words, not an ID
    exact.set(id, row);
    if (undated(id) !== id && !loose.has(undated(id))) loose.set(undated(id), [id, row]);
  }
  const hits = new Map<string, Hit>();
  for (const m of text.matchAll(ID)) {
    let id = m[0];
    const after = text.slice(m.index + id.length);
    const cloud = /anthropic\.$/.test(text.slice(0, m.index)) || /^@\d{8}/.test(after) || /-v\d+$/.test(id);
    id = id.replace(/-v\d+$/, '');
    if (hits.has(id)) { if (cloud) hits.get(id)!.cloud = true; continue; }
    const base = undated(id);
    const row = exact.get(id);
    const near = row ? undefined : exact.has(base) ? ([base, exact.get(base)!] as const) : id === base ? loose.get(base) : undefined;
    hits.set(id, { id, row: row ?? near?.[1], via: near?.[0], cloud: cloud || undefined });
  }
  for (const m of text.matchAll(ENDPOINT)) if (exact.has(m[0])) hits.set(m[0], { id: m[0], row: exact.get(m[0]) });
  const rank = (h: Hit) => (!h.row ? 3 : h.row.dateKind === 'shutdown' ? 0 : h.row.dateKind === 'to-be-announced' ? 1 : 2);
  return [...hits.values()].sort((a, b) => rank(a) - rank(b) || (a.row?.date ?? '').localeCompare(b.row?.date ?? '') || a.id.localeCompare(b.id));
}
