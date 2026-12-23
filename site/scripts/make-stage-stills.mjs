// Draws the still images the 3D section headers show before (or instead of) the live model.
// Run after changing a scene in src/scripts/: npm run build, serve dist, then
//   node scripts/make-stage-stills.mjs http://localhost:8123
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] ?? 'http://localhost:4321';
mkdirSync('public/images/stage', { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const PAGES = { globe: '', india: 'india', models: 'models', policy: 'policy', compute: 'infrastructure', safety: 'safety', business: 'business', guides: 'reports', research: 'research', desk: 'trackers', press: 'latest' };
const only = process.argv.slice(3); // e.g. "globe india" to redraw just those
const jobs = Object.entries(PAGES).filter(([s]) => !only.length || only.includes(s));
const work = async () => { for (let job; (job = jobs.shift());) { const [scene, path] = job; for (const colorScheme of ['light', 'dark']) {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, colorScheme })).newPage();
  await page.route('**', (r) => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
  await page.goto(`${base}/${path && `${path}/`}#media`);
  await page.addStyleTag({ content: '.stage-view{width:1000px!important;height:800px!important;left:0!important;right:auto!important;margin:0!important}' });
  await page.waitForFunction(() => window.stageScene, null, { timeout: 60000 });
  await page.waitForTimeout(300);
  const data = await page.evaluate(() => {
    const src = document.querySelector('.stage canvas');
    for (let i = 0; i < 12; i++) window.stageScene.render(0.05);
    const out = Object.assign(document.createElement('canvas'), { width: 1000, height: 800 });
    const g = out.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, 1000, 800);
    return out.toDataURL('image/webp', 0.82);
  });
  const buf = Buffer.from(data.split(',')[1], 'base64');
  writeFileSync(`public/images/stage/${scene}-${colorScheme}.webp`, buf);
  console.log(scene, colorScheme, `${Math.round(buf.length / 1024)} KB`);
} } };
await Promise.all([work(), work()]); // two at a time: each draws in software
await browser.close();
