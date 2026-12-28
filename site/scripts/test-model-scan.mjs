// Run: node scripts/test-model-scan.mjs (Node 22.18+ reads TypeScript directly)
import assert from 'node:assert/strict';
import { scan } from '../src/lib/model-scan.ts';
import { RETIREMENTS } from '../src/data/retirements.ts';
const one = (t) => scan(t, RETIREMENTS)[0];
const ids = (t) => scan(t, RETIREMENTS).map((h) => h.id);
// Every ID in the table is found, and matches its own row.
for (const r of RETIREMENTS) for (const w of r.what) { const id = w.split(' (')[0]; if (/\s|^[A-Z]/.test(id)) continue; const h = scan(`model="${id}"`, RETIREMENTS).find((x) => x.id === id); assert.equal(h?.row, r, id); }
assert.deepEqual(ids('gpt-4o-mini'), ['gpt-4o-mini']);
assert.equal(one("model: 'gpt-6-luna'").row, undefined);
// gpt-4o-2024-08-06 is listed in its own right since 2026-12-28, so it matches exactly, with no alias step.
assert.equal(one('gpt-4o-2024-08-06').via, undefined, 'a listed snapshot matches exactly');
assert.equal(one('gpt-4o-2024-08-06').row.date, '2027-01-14');
// A dated snapshot we do not list individually still resolves via its undated base.
assert.equal(one('gpt-4o-2030-01-01').via, 'gpt-4o', 'unlisted snapshot resolves via its base');
assert.equal(one('claude-haiku-4-5').via, 'claude-haiku-4-5-20251001');
assert.equal(one('gpt-5.2').row, undefined, 'gpt-5.2 is not gpt-5');
const bedrock = one('anthropic.claude-opus-4-5-20251101-v1:0');
assert.ok(bedrock.cloud && bedrock.row && bedrock.id === 'claude-opus-4-5-20251101');
assert.ok(one('claude-opus-4-5@20251101').cloud);
assert.equal(one('openai/gpt-4.1').row.date, '2027-01-14');
assert.equal(one('Use gpt-4o.').id, 'gpt-4o', 'full stop is not part of the ID');
assert.deepEqual(ids('gcc -o3 -O3 main.c foo3 my-gpt-4o-wrapper'), []);
assert.deepEqual(ids('o3 and o3-pro'), ['o3', 'o3-pro']);
assert.deepEqual(ids('gpt-4o gpt-4o'), ['gpt-4o']);
assert.deepEqual(ids('https://api.openai.com/v1/audio/translations'), ['/v1/audio/translations']);
assert.deepEqual(ids('/v1/audio/speech'), []);
console.log('model-scan: all checks passed');
