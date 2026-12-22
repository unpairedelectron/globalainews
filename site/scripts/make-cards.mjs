// Generates a 1200x675 hero and a 1200x630 social card for articles.
//   node scripts/make-cards.mjs            articles with no `image` yet; adds it to the front matter
//   node scripts/make-cards.mjs --refresh  also redraws every existing generated card (hero.jpg)
// Articles with a drawn figure (src/data/story-art.ts) get that figure on the card, taken from the
// built page, so run `npm run build` first. Uses the system Playwright/Chromium and Node 22.18+.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { LETTERFORMS, SECTION_SCRIPT } from '../src/data/letterforms.ts';
import { STORY_ART } from '../src/data/story-art.ts';
import { CATEGORIES } from '../src/site.config.ts';
import { SECTION_COLORS } from './section-colors.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');

const refresh = process.argv.includes('--refresh');
// The site's own stylesheet with its fonts inlined, so figures look the same as on the page.
const siteCss = fs.readFileSync('src/styles/global.css', 'utf8').replace(/url\('\/fonts\/([^']+)'\)/g, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(`public/fonts/${f}`).toString('base64')})`);
const logo = fs.readFileSync('public/logo.svg', 'utf8');
const dir = 'src/content/articles';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const figureOf = (slug) => {
  if (!(slug in STORY_ART)) return '';
  const built = ['article', 'reports'].map((d) => `dist/${d}/${slug}/index.html`).find((f) => fs.existsSync(f));
  const fig = built && fs.readFileSync(built, 'utf8').match(/<figure class="story-art"[\s\S]*?<\/svg>/)?.[0];
  if (!fig) throw new Error(`${slug} has a drawn figure but no built page: run "npm run build" first`);
  return `${fig}</figure>`;
};

const browser = await chromium.launch();
const page = await browser.newPage();
let n = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
  const file = path.join(dir, f);
  const src = fs.readFileSync(file, 'utf8');
  const image = src.match(/^image:\s*"?([^"\n]+)/m)?.[1];
  if (image && !(refresh && image.endsWith('/hero.jpg'))) continue;
  const slug = f.replace(/\.md$/, '');
  const title = JSON.parse(src.match(/^title:\s*(".*")\s*$/m)[1]);
  const cat = JSON.parse(src.match(/^category:\s*(".*")\s*$/m)[1]);
  const color = SECTION_COLORS[cat];
  const letter = LETTERFORMS.find((l) => l.name === SECTION_SCRIPT[cat]);
  const art = figureOf(slug);
  const outDir = `public/images/articles/${slug}`;
  fs.mkdirSync(outDir, { recursive: true });
  for (const [w, h, name] of [[1200, 675, 'hero.jpg'], [1200, 630, 'og.jpg']]) {
    const size = art ? (title.length > 80 ? 40 : 46) : title.length > 80 ? 58 : title.length > 55 ? 66 : 78;
    const brand = `<div class="cbrand">${logo.replace('<svg', '<svg width="46" height="46"')}Global AI News</div>`;
    const svg = (css) => `<svg style="${css}" viewBox="${letter.box.join(' ')}"><path fill="${color}" transform="scale(1 -1)" d="${letter.d}"/></svg>`;
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<html data-theme="light"><head><style>${siteCss}
      body{width:${w}px;height:${h}px;box-sizing:border-box;padding:40px 60px 36px;border-top:14px solid ${color};overflow:hidden;display:flex;flex-direction:column;background:#f5f1e9}
      .ck{font:700 22px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:${color}}
      h1{font:700 ${size}px/1.07 var(--serif);margin:12px 0 0;letter-spacing:-.015em}
      .cbrand{display:flex;align-items:center;gap:12px;font:700 30px var(--serif);white-space:nowrap}
      .low{flex:1;min-height:0;display:flex;justify-content:space-between;align-items:flex-end;gap:40px;margin-top:22px}
      .story-art{margin:0;height:100%;flex:none}.story-art svg{height:100%;width:auto;max-width:none}
      .side{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;height:100%}
      </style></head><body><div class="ck">${esc(CATEGORIES[cat].name)}</div><h1>${esc(title)}</h1>
      <div class="low">${art ? `${art}<div class="side">${svg('height:120px;max-width:220px')}${brand}</div>` : `${brand}${svg('height:150px;max-width:300px')}`}</div></body></html>`);
    await page.evaluate(async () => { await Promise.all(['700 60px "Source Serif 4"', '700 22px Inter', '400 20px Inter'].map((x) => document.fonts.load(x))); });
    if (await page.evaluate(() => document.body.scrollHeight > innerHeight)) console.warn(`warning: content overflows ${slug}/${name}`);
    await page.screenshot({ path: `${outDir}/${name}`, type: 'jpeg', quality: 86 });
  }
  if (!image) fs.writeFileSync(file, src.replace(/^(category:.*)$/m, `$1\nimage: "/images/articles/${slug}/hero.jpg"\nimageAlt: ${JSON.stringify(title)}`));
  n++;
}
await browser.close();
console.log(`cards generated for ${n} article(s)`);
