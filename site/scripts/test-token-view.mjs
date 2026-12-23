// Run: node scripts/test-token-view.mjs
import assert from 'node:assert/strict';
import { Tiktoken } from 'js-tiktoken/lite';
import o200k from 'js-tiktoken/ranks/o200k_base';
import cl100k from 'js-tiktoken/ranks/cl100k_base';
import { pieces, perRequest, money } from '../src/lib/token-view.ts';
import { UDHR_SAMPLES } from '../src/data/udhr-samples.ts';
for (const ranks of [o200k, cl100k]) {
  const enc = new Tiktoken(ranks);
  for (const t of [...UDHR_SAMPLES.map((s) => s.text), '👩🏽‍💻 ok', 'x\uFFFDy', '']) {
    const ids = enc.encode(t), ps = pieces(ids, (i) => enc.decode(i));
    assert.equal(ps.map((p) => p.text).join(''), t, 'pieces rebuild the text');
    assert.equal(ps.reduce((a, p) => a + p.n, 0), ids.length, 'every token is counted once');
  }
}
assert.equal(perRequest({ input: 2, output: 10 }, 1000, 500), 0.007);
assert.equal(money(0.007, 100), '₹0.70');
assert.equal(money(0.00002, 100), '₹0.002');
assert.equal(money(1234.5, 100), '₹1,23,450');
assert.equal(money(1234.5, null), '$1,235');
console.log('token-view: all checks passed');
