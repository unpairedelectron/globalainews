// Draws the still images the Chips & Infrastructure header shows before (or instead of) the 3D model.
// Run after changing src/scripts/compute-scene.js: npm run build, serve dist, then
//   node scripts/make-compute-stills.mjs http://localhost:8123
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] ?? 'http://localhost:4321';
mkdirSync('public/images/compute', { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const colorScheme of ['light', 'dark']) {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, colorScheme })).newPage();
  await page.route('**', (r) => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
  await page.goto(`${base}/infrastructure/#media`);
  await page.addStyleTag({ content: '.stage-view{width:1000px!important;height:800px!important;left:0!important;right:auto!important}' });
  await page.waitForFunction(() => window.computeScene);
  await page.waitForTimeout(300);
  const data = await page.evaluate(() => {
    const src = document.querySelector('.stage canvas');
    for (let i = 0; i < 20; i++) window.computeScene.render(0.05);
    const out = Object.assign(document.createElement('canvas'), { width: 1000, height: 800 });
    const g = out.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, 1000, 800);
    return out.toDataURL('image/webp', 0.82);
  });
  const buf = Buffer.from(data.split(',')[1], 'base64');
  writeFileSync(`public/images/compute/hall-${colorScheme}.webp`, buf);
  console.log(colorScheme, `${Math.round(buf.length / 1024)} KB`);
}
await browser.close();
