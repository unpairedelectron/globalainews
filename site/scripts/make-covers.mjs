// Draws the 3D cover of every story from src/scripts/covers/scenes.js:
//   node scripts/make-covers.mjs                 stories and pages that have no picture yet
//   node scripts/make-covers.mjs slug [slug...]  redraw these
//   node scripts/make-covers.mjs --all           redraw everything (several minutes)
// Output: public/images/covers/<slug>.webp (1200x800), <slug>-600.webp and <slug>-og.jpg (1200x630),
// plus src/data/covers.json with each picture's background colour.
// A story with no scene of its own gets its section's default. --draft writes small, quick versions
// to the folder in COVERS_OUT. Uses the system Playwright.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { LETTERFORMS } from '../src/data/letterforms.ts';
import { INDIA_MAP } from '../src/data/india-map.ts';
const { chromium } = createRequire(import.meta.url)('playwright');
const args = process.argv.slice(2), draft = args.includes('--draft'), all = args.includes('--all'), want = args.filter((a) => !a.startsWith('--'));
const OUT = process.env.COVERS_OUT ?? 'public/images/covers';
// Three shades per section: soft, mid, deep. They sit well on both the light and the dark page.
const FLOORS = {
  models: ['#dcaec6', '#c98fb0', '#8a4a73'], policy: ['#a9c0e4', '#89a7d8', '#3f62a6'], india: ['#f3bd88', '#eda565', '#c9702c'], infrastructure: ['#a3cdb7', '#83b99e', '#3d8267'],
  safety: ['#f0a99d', '#e78d80', '#b8453d'], business: ['#e9cb80', '#dfb95a', '#a97f22'], research: ['#cdd296', '#b9c074', '#7d8638'], guides: ['#b4c6d6', '#97aec3', '#5b7590'],
  desk: ['#a9ced2', '#87b7bd', '#3b7480'],
};
const dir = 'src/content/articles';
const stories = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => ({ slug: f.slice(0, -3), cat: fs.readFileSync(path.join(dir, f), 'utf8').match(/^category:\s*"?(\w+)/m)[1] }));
// Pages other than stories, and one picture per section for a story that has no scene yet.
const scenes = fs.readFileSync('src/scripts/covers/scenes.js', 'utf8');
const extra = [...[...scenes.matchAll(/^  '(page-[a-z0-9-]+)': \['(\w+)'/gm)].map((m) => ({ slug: m[1], cat: m[2] })), ...Object.keys(FLOORS).filter((c) => c !== 'desk').map((cat) => ({ slug: `section-${cat}`, cat }))];
const jobs = [...stories, ...extra].filter((s) => (want.length ? want.includes(s.slug) : all || !fs.existsSync(`${OUT}/${s.slug}.webp`)));
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { js: 'text/javascript', woff2: 'font/woff2' };
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const work = async () => {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error(e.message));
  await page.route('http://covers.local/**', (r) => { const p = new URL(r.request().url()).pathname.slice(1); return p ? r.fulfill({ body: fs.readFileSync(p), contentType: TYPES[p.split('.').pop()] ?? 'text/plain' }) : r.fulfill({ contentType: 'text/html', body: `<style>@font-face{font-family:Inter4;src:url(/public/fonts/inter-latin-wght.woff2);font-weight:100 900}@font-face{font-family:Serif4;src:url(/public/fonts/source-serif-4-latin-wght.woff2);font-weight:200 900}</style><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script>` }); });
  await page.goto('http://covers.local/');
  const v = INDIA_MAP.viewBox.split(' ').map(Number);
  await page.evaluate(async ({ L, I, LAND }) => { await Promise.all(['700 40px Inter4', '700 40px Serif4'].map((f) => document.fonts.load(f))); const [a, b] = await Promise.all([import('/src/scripts/covers/studio.js'), import('/src/scripts/covers/scenes.js')]); Object.assign(a.lib, { LETTERS: L, INDIA: I, LAND }); window.studio = { ...a, ...b }; }, { L: LETTERFORMS, I: { path: INDIA_MAP.path, w: v[2] }, LAND: JSON.parse(fs.readFileSync('src/data/land.json', 'utf8')) });
  for (let job; (job = jobs.shift());) {
    try {
      const files = await page.evaluate(async ({ slug, cat, floors, draft }) => {
        const { SCENES, PAGES, DEFAULTS, shoot } = window.studio, [shade, build, view] = PAGES[slug]?.slice(1) ?? SCENES[slug] ?? DEFAULTS[cat];
        const big = await shoot(build, { floor: floors[shade], w: draft ? 480 : 1200, h: draft ? 320 : 800, n: draft ? 14 : 64, view });
        const crop = (w, h, type, q) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; const s = Math.max(w / big.width, h / big.height); g.drawImage(big, (w - big.width * s) / 2, (h - big.height * s) / 2, big.width * s, big.height * s); return c.toDataURL(type, q).split(',')[1]; };
        return draft ? { '.webp': crop(480, 320, 'image/webp', 0.85) } : { '.webp': crop(1200, 800, 'image/webp', 0.84), '-600.webp': crop(600, 400, 'image/webp', 0.82), '-og.jpg': crop(1200, 630, 'image/jpeg', 0.86) };
      }, { ...job, floors: FLOORS[job.cat], draft });
      for (const [ext, d] of Object.entries(files)) fs.writeFileSync(`${OUT}/${job.slug}${ext}`, Buffer.from(d, 'base64'));
      if (!draft) console.log(job.slug);
    } catch (e) { console.error(job.slug, e.message.split('\n')[0]); process.exitCode = 1; }
  }
};
await Promise.all([work(), work(), work(), work()].slice(0, Math.max(1, Math.min(4, jobs.length))));
// The colour around each picture's edge, so a page can continue it as its own background.
if (!draft) {
  const page = await browser.newPage(), out = {};
  for (const f of fs.readdirSync(OUT).filter((x) => x.endsWith('-600.webp')).sort()) {
    const slug = f.slice(0, -9);
    if (!stories.some((s) => s.slug === slug) && !extra.some((s) => s.slug === slug)) continue;
    out[slug] = await page.evaluate(async (d) => {
      const i = new Image(); i.src = `data:image/webp;base64,${d}`; await i.decode();
      const c = document.createElement('canvas'); c.width = 600; c.height = 400; const g = c.getContext('2d'); g.drawImage(i, 0, 0);
      const px = []; for (const [x, y, w, h] of [[0, 0, 600, 8], [0, 392, 600, 8], [0, 0, 8, 400]]) { const q = g.getImageData(x, y, w, h).data; for (let k = 0; k < q.length; k += 4) px.push([q[k], q[k + 1], q[k + 2]]); }
      return '#' + [0, 1, 2].map((k) => { const v = px.map((p) => p[k]).sort((a, b) => a - b); return v[v.length >> 1].toString(16).padStart(2, '0'); }).join('');
    }, fs.readFileSync(`${OUT}/${f}`).toString('base64'));
  }
  fs.writeFileSync('src/data/covers.json', JSON.stringify(out, null, 1) + '\n');
}
await browser.close();
