// Arithmetic behind the GPU tracker's calculators. Pure, tested by scripts/test-gpu-cost.mjs.

export interface Rate {
  gpu: string; provider: string; gov: boolean; usd: boolean;
  size: number;            // GPUs in the smallest unit sold: you pay for whole units
  od: number;              // on-demand, rupees per GPU-hour
  servers: { gpus: number; price: number; term: number; as?: string }[]; // bigger servers with their own listed price, per server-hour
  lt: number | null; ltSize: number; ltLabel: string | null;
}

const whole = (n: number, size: number) => Math.ceil(n / size) * size;
export const billed = (r: Rate, n: number) => whole(n, r.size);
/** The listed servers that make up n GPUs, largest first; the rest are billed one GPU at a time. */
function split(r: Rate, n: number) {
  const used: Rate['servers'] = []; let left = n;
  for (const s of [...r.servers].sort((a, b) => b.gpus - a.gpus)) while (left >= s.gpus) { used.push(s); left -= s.gpus; }
  return { used, left };
}
export function hourly(r: Rate, n: number) {
  if (!r.servers.length) return billed(r, n) * r.od;
  const { used, left } = split(r, n);
  return used.reduce((t, s) => t + s.price, 0) + left * r.od;
}
/** The other variant a price refers to, if any. */
export const variant = (r: Rate, n: number) => split(r, n).used.find((s) => s.as)?.as;
/** Longer-term hourly cost, or null when none is published. */
export function hourlyLong(r: Rate, n: number) {
  if (r.lt == null) return null;
  if (!r.servers.length) return whole(n, r.ltSize) * r.lt;
  const { used, left } = split(r, n);
  return used.reduce((t, s) => t + s.term, 0) + left * r.lt;
}

/** Memory a model needs: its weights, plus 20% for the cache and working memory. */
export const memoryGb = (billions: number, bits: number) => (billions * bits) / 8 * 1.2;
/** GPUs to hold it in one server: 1, 2, 4 or 8 (serving software splits a model evenly). Null when 8 are not enough. */
export const gpusFor = (gb: number, perGpu: number) => [1, 2, 4, 8].find((n) => n * perGpu >= gb) ?? null;

/** Tokens per hour at which an API bill equals an hourly server cost, at 3 input tokens per output token. */
export const breakEven = (rupeesPerHour: number, usdIn: number, usdOut: number, inrPerUsd: number) =>
  (rupeesPerHour / (((3 * usdIn + usdOut) / 4) * inrPerUsd)) * 1e6;
