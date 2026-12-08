// Generates the 1200x630 social card for /trackers/gpu-prices/ from the
// tracker data, so the link preview on X/LinkedIn shows the H100 comparison.
// Re-run whenever src/data/gpu-prices.ts changes:
//   node scripts/make-gpu-card.mjs   (uses the system Playwright/Chromium; Node 22.18+ for .ts import)
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { GPU_OFFERS, perGpuInr } from '../src/data/gpu-prices.ts';
const { chromium } = createRequire(import.meta.url)('playwright');

const OUT = 'public/images/trackers/gpu-prices-og.png';
const b64 = (f) => fs.readFileSync(`public/fonts/${f}`).toString('base64');
const logo = fs.readFileSync('public/logo.svg', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const short = { 'IndiaAI Compute Portal': 'IndiaAI portal', 'Yotta Shakti Cloud': 'Yotta', 'Microsoft Azure': 'Azure India', AWS: 'AWS Mumbai' };
const rows = GPU_OFFERS.filter((o) => o.gpu === 'h100')
  .map((o) => ({ name: short[o.provider] ?? o.provider, inr: perGpuInr(o), usd: o.currency === 'USD', gov: o.route === 'IndiaAI' }))
  .sort((a, b) => a.inr - b.inr);
const max = Math.max(...rows.map((r) => r.inr));
const checked = GPU_OFFERS.map((o) => o.checked).sort().at(-1);
const when = new Date(`${checked}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const money = (r) => `${r.usd ? '≈' : ''}₹${Math.round(r.inr).toLocaleString('en-IN')}`;

const bars = rows.map((r) => `
  <div class="row"><div class="lab${r.gov ? ' gov' : ''}">${esc(r.name)}</div>
  <div class="track"><div class="bar${r.gov ? ' gov' : ''}" style="width:${(r.inr / max) * 100}%"></div><span class="val">${money(r)}</span></div></div>`).join('');

const html = `<html><head><style>
@font-face{font-family:Serif;src:url(data:font/woff2;base64,${b64('source-serif-4-latin-wght.woff2')});font-weight:200 900}
@font-face{font-family:Sans;src:url(data:font/woff2;base64,${b64('inter-latin-wght.woff2')});font-weight:100 900}
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${b64('ibm-plex-mono-latin-500.woff2')});font-weight:500}
html,body{margin:0}
body{width:1200px;height:630px;background:#f5f1e9;color:#202321;font-family:Sans,sans-serif;box-sizing:border-box;padding:54px 72px 44px;display:flex;flex-direction:column;border-top:14px solid #b3262d}
.kick{font-weight:700;font-size:22px;letter-spacing:.12em;text-transform:uppercase;color:#b3262d}
h1{font:700 58px/1.05 Serif,serif;margin:12px 0 30px;letter-spacing:-.01em}
.rows{display:flex;flex-direction:column;gap:16px;flex:1}
.row{display:flex;align-items:center;gap:22px}
.lab{width:210px;text-align:right;font-size:27px;font-weight:500}
.lab.gov{font-weight:800;color:#b3262d}
.track{flex:1;display:flex;align-items:center;gap:14px;padding-right:150px}
.bar{height:38px;background:#202321;border-radius:2px}
.bar.gov{background:#b3262d}
.val{font:500 28px Mono,monospace;white-space:nowrap}
.foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:22px;font-size:20px;color:#5b5852}
.brand{display:flex;align-items:center;gap:12px;font:700 30px Serif,serif;color:#202321}
</style></head><body>
<div class="kick">India GPU price tracker</div>
<h1>What one H100 hour costs in India</h1>
<div class="rows">${bars}</div>
<div class="foot"><div>Per GPU-hour, list prices before GST, checked ${esc(when)}.<br>IndiaAI rate is for approved projects only. ≈ converted from US$.</div>
<div class="brand">${logo.replace('<svg', '<svg width="44" height="44"')}globalainews.in</div></div>
</body></html>`;

fs.mkdirSync('public/images/trackers', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: OUT, type: 'png' });
await browser.close();
console.log(`wrote ${OUT}`);
