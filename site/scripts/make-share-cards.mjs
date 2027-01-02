// Generates 1200x630 social cards (og:image / twitter:image) for the site's
// non-article pages into public/images/share/<key>.png, where <key> is the page
// path with slashes turned into dashes ("/" -> "home"). Base.astro picks a card
// up automatically when one exists for the page's path; articles keep their own.
//
// Tracker cards are drawn from the tracker data, so re-run this whenever
// src/data/gpu-prices.ts or src/data/trackers.ts changes:
//   node scripts/make-share-cards.mjs          (all cards)
//   node scripts/make-share-cards.mjs trackers (only the data cards)
// Needs Playwright (if it isn't resolvable, install it in a temp folder and set
// NODE_PATH to that node_modules) and Node 22.18+ for the .ts imports.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { GPU_OFFERS, perGpuInr } from '../src/data/gpu-prices.ts';
import { CAPEX_TRACKER, INDIA_GPU_STAGES } from '../src/data/trackers.ts';
import { CATEGORIES } from '../src/site.config.ts';
import { LETTERFORMS, SECTION_SCRIPT } from '../src/data/letterforms.ts';
import { SECTION_COLORS } from './section-colors.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');

const OUT = 'public/images/share';
const b64 = (f) => fs.readFileSync(`public/fonts/${f}`).toString('base64');
const logo = fs.readFileSync('public/logo.svg', 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const keyOf = (path) => path.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';
const fmtDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const latest = (rows) => rows.map((r) => r.checked).sort().at(-1);

// ---------- data cards ----------
const short = { 'IndiaAI Compute Portal': 'IndiaAI portal', 'Yotta Shakti Cloud': 'Yotta', 'Microsoft Azure': 'Azure India', AWS: 'AWS Mumbai' };
const gpuRows = GPU_OFFERS.filter((o) => o.gpu === 'h100')
  .map((o) => ({ name: short[o.provider] ?? o.provider, v: perGpuInr(o), hi: o.route === 'IndiaAI', label: `${o.currency === 'USD' ? '≈' : ''}₹${Math.round(perGpuInr(o)).toLocaleString('en-IN')}` }))
  .sort((a, b) => a.v - b.v);

const capexRows = [...CAPEX_TRACKER].sort((a, b) => b.max - a.max)
  .map((r) => ({ name: r.company, v: r.max, hi: false, label: r.min === r.max ? `~$${r.max}bn` : `$${r.min}–${r.max}bn` }));
capexRows[0].hi = true;

const stageRows = INDIA_GPU_STAGES.map((s) => ({ name: s.stage, v: s.value, hi: false, label: `${s.value.toLocaleString('en-IN')}${s.plus ? '+' : ''} · ${s.date}` }));
stageRows[stageRows.length - 1].hi = true;

const CARDS = [
  { path: '/trackers/gpu-prices/', kick: 'India GPU price tracker', title: 'What one H100 hour costs in India', rows: gpuRows,
    foot: `Per GPU-hour, list prices before GST, checked ${fmtDate(latest(GPU_OFFERS))}.<br>IndiaAI rate is for approved projects only. ≈ converted from US$.`, data: true },
  { path: '/trackers/ai-capex/', kick: 'Big Tech AI capex tracker', title: '2026 capital-spending guidance', rows: capexRows,
    foot: `Company guidance for 2026, US dollars, checked ${fmtDate(CAPEX_TRACKER.map((r) => r.checked).sort()[0])}.<br>Bases differ by company; not AI-only figures.`, data: true },
  { path: '/trackers/india-ai/', kick: 'India AI tracker', title: 'IndiaAI GPU figures, stage by stage', rows: stageRows, pad: 330,
    foot: 'Different stages of the same programme, per PIB releases.<br>Not additive. Plus rules in force vs draft and Indian AI models.', data: true },

  // ---------- title cards ----------
  { path: '/', kick: 'Global AI News', title: 'AI news, explained with the sources', sub: 'Models, policy, chips, jobs and India’s AI push, with every claim linked to its source.' },
  ...Object.entries(CATEGORIES).map(([key, c]) => ({ key, path: c.path, kick: `${c.name} · Global AI News`, title: c.name, sub: c.description })),
  { path: '/latest/', kick: 'Global AI News', title: 'Latest AI news and analysis', sub: 'Every story, newest first, with its sources.' },
  { path: '/wire/', kick: 'The Wire', title: 'Short AI briefs, as they happen', sub: 'Quick, sourced updates on AI models, rules and infrastructure.' },
  { path: '/this-week/', kick: 'This week', title: 'This week in AI', sub: 'The week’s AI stories in one place, with their sources.' },
  { path: '/trackers/', kick: 'Trackers', title: 'AI trackers, with every source linked', sub: 'India GPU prices, India’s AI rules and compute, Big Tech capex and model shutdown dates.' },
  { path: '/trackers/model-retirements/', kick: 'Model retirement tracker', title: 'When OpenAI and Claude models shut down', sub: 'Every announced shutdown date, with days left and what to move to.' },
  { path: '/tools/', kick: 'Tools', title: 'Free AI tools for developers', sub: 'Token counts, API cost in Indian languages, and model shutdown dates.' },
  { path: '/tools/token-cost-calculator/', kick: 'Token cost calculator', title: 'What your prompt costs in Hindi, Tamil and more', sub: 'Count tokens and estimate API cost in your browser, with our measured Indian-language token premium.' },
  { path: '/glossary/', kick: 'AI glossary', title: 'AI terms, explained simply', sub: 'Plain-English definitions, from tokens and RAG to agents and open weights.' },
  { path: '/authors/', kick: 'Global AI News', title: 'Who writes and reviews our coverage', sub: 'The people behind Global AI News and how we work.' },
];

const css = `
@font-face{font-family:'Source Serif 4';src:url(data:font/woff2;base64,${b64('source-serif-4-latin-wght.woff2')}) format('woff2');font-weight:200 900}
@font-face{font-family:Inter;src:url(data:font/woff2;base64,${b64('inter-latin-wght.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:'IBM Plex Mono';src:url(data:font/woff2;base64,${b64('ibm-plex-mono-latin-500.woff2')}) format('woff2');font-weight:500}
html,body{margin:0}
body{width:1200px;height:630px;background:#f5f1e9;color:#202321;font-family:Inter,sans-serif;box-sizing:border-box;padding:54px 72px 44px;display:flex;flex-direction:column;border-top:14px solid #b3262d;overflow:hidden}
.kick{font-weight:700;font-size:22px;letter-spacing:.12em;text-transform:uppercase;color:#b3262d}
h1{font-family:'Source Serif 4',serif;font-weight:700;margin:12px 0 30px;letter-spacing:-.015em;line-height:1.05}
.rows{display:flex;flex-direction:column;gap:16px;flex:1}
.row{display:flex;align-items:center;gap:22px}
.lab{width:230px;text-align:right;font-size:26px;font-weight:500;white-space:nowrap}
.lab.hi{font-weight:800;color:#b3262d}
.track{flex:1;display:flex;align-items:center;gap:14px;padding-right:220px}
.bar{height:38px;background:#202321;border-radius:2px;flex:none}
.bar.hi{background:#b3262d}
.val{font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:26px;white-space:nowrap}
.sub{font-size:34px;line-height:1.4;color:#4a4d4c;max-width:980px;flex:1}
.foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:22px;font-size:20px;line-height:1.4;color:#5b5852;gap:24px}
.brand{display:flex;align-items:center;gap:12px;font-family:'Source Serif 4',serif;font-weight:700;font-size:30px;color:#202321;white-space:nowrap}
.rule{height:3px;background:#202321;width:120px;margin:0 0 26px}`;

const brand = `<div class="brand">${logo.replace('<svg', '<svg width="44" height="44"')}globalainews.in</div>`;
function html(c) {
  const size = c.data ? 56 : c.title.length > 40 ? 68 : 80;
  let body;
  if (c.data) {
    const max = Math.max(...c.rows.map((r) => r.v));
    body = `<div class="rows">${c.rows.map((r) => `<div class="row"><div class="lab${r.hi ? ' hi' : ''}">${esc(r.name)}</div>
      <div class="track"${c.pad ? ` style="padding-right:${c.pad}px"` : ''}><div class="bar${r.hi ? ' hi' : ''}" style="width:${(r.v / max) * 100}%"></div><span class="val">${esc(r.label)}</span></div></div>`).join('')}</div>
      <div class="foot"><div>${c.foot}</div>${brand}</div>`;
  } else {
    body = `<div class="rule"></div><div class="sub">${esc(c.sub)}</div><div class="foot"><div></div>${brand}</div>`;
  }
  const letter = c.key && LETTERFORMS.find((l) => l.name === SECTION_SCRIPT[c.key]);
  const color = c.key && SECTION_COLORS[c.key];
  // Section cards: the section's colour and its signature letter, large, at the right.
  const strip = c.path === '/' ? `<div style="position:absolute;left:72px;bottom:44px;display:flex;align-items:flex-end;gap:20px">${LETTERFORMS.filter((l) => l.name !== 'Urdu').map((l) => `<svg height="${l.name === 'Tamil' ? 52 : 44}" viewBox="${l.box.join(' ')}"><path fill="${SECTION_COLORS[Object.keys(SECTION_SCRIPT).find((k) => SECTION_SCRIPT[k] === l.name)]}" transform="scale(1 -1)" d="${l.d}"/></svg>`).join('')}</div>` : '';
  const art = strip ? strip : letter ? `<svg style="position:absolute;right:72px;top:150px;height:270px;max-width:360px" viewBox="${letter.box.join(' ')}"><path fill="${color}" transform="scale(1 -1)" d="${letter.d}"/></svg>
    <style>body{border-top-color:${color};position:relative}.kick{color:${color}}h1{max-width:640px}.sub{max-width:640px;font-size:30px}</style>` : '';
  return `<html><head><style>${css}</style></head><body>${art}<div class="kick">${esc(c.kick)}</div><h1 style="font-size:${size}px">${esc(c.title)}</h1>${body}</body></html>`;
}

const only = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
let n = 0;
for (const c of CARDS) {
  if (only === 'trackers' && !c.data) continue;
  await page.setContent(html(c));
  await page.evaluate(async () => {
    await Promise.all(['700 60px "Source Serif 4"', '500 26px Inter', '800 26px Inter', '500 26px "IBM Plex Mono"'].map((f) => document.fonts.load(f)));
  });
  const overflow = await page.evaluate(() => document.body.scrollHeight > 630 || document.body.scrollWidth > 1200);
  if (overflow) console.warn(`warning: content overflows the card for ${c.path}`);
  await page.screenshot({ path: `${OUT}/${keyOf(c.path)}.png`, type: 'png' });
  n++;
}
await browser.close();
console.log(`wrote ${n} card(s) to ${OUT}`);
