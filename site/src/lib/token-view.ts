// Shared by the token calculator's build-time example and its browser script.
export interface Piece { text: string; n: number } // n: tokens spent on this piece

/** Turns token IDs back into readable pieces. A character can be split across several
    tokens; those are joined until they decode to whole text, and counted in `n`. */
export function pieces(ids: number[], decode: (ids: number[]) => string): Piece[] {
  const out: Piece[] = []; let held: number[] = [];
  for (const id of ids) {
    held.push(id);
    const text = decode(held);
    if (text.includes('\uFFFD') && held.length < 12) continue;
    out.push({ text, n: held.length }); held = [];
  }
  if (held.length) out.push({ text: decode(held), n: held.length });
  return out;
}

export interface Price { input: number; output: number } // US$ per million tokens
export const perRequest = (p: Price, tokens: number, reply: number) => (tokens * p.input + reply * p.output) / 1e6;

/** Small amounts keep two significant figures; larger ones follow the currency's habit. */
export function money(usd: number, fx: number | null) {
  const v = fx ? usd * fx : usd, sign = fx ? '₹' : '$';
  if (v === 0) return `${sign}0`;
  if (v < 0.01) return sign + Number(v.toPrecision(2)).toLocaleString('en-IN', { maximumFractionDigits: 10 });
  return sign + v.toLocaleString(fx ? 'en-IN' : 'en-US', v < 100 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 });
}
