// Runs a 3D header (SceneStage.astro, HomeStage.astro): step buttons, pause, and loading the scene
// once the page is idle and the model is on screen. Without WebGL the still image stays.
const SCENES: Record<string, () => Promise<any>> = {
  globe: () => import('./globe-scene.js'),
  india: () => import('./india-scene.js'),
  models: () => import('./models-scene.js'),
  policy: () => import('./policy-scene.js'),
  compute: () => import('./compute-scene.js'),
  safety: () => import('./safety-scene.js'),
  business: () => import('./business-scene.js'),
  guides: () => import('./guides-scene.js'),
  research: () => import('./research-scene.js'),
  desk: () => import('./desk-scene.js'),
  press: () => import('./press-scene.js'),
};
const stage = document.querySelector<HTMLElement>('.stage')!;
const canvas = stage.querySelector('canvas')!;
const buttons = [...stage.querySelectorAll<HTMLButtonElement>('.stage-steps button:not(.stage-pause)')];
const notes = [...stage.querySelectorAll<HTMLElement>('.stage-notes > div')];
const pause = stage.querySelector<HTMLButtonElement>('.stage-pause')!;
const onCount = (values: Record<string, number>) => { for (const el of stage.querySelectorAll<HTMLElement>('[data-count]')) { const n = values[el.dataset.count!]; if (n !== undefined) el.textContent = n.toLocaleString('en-IN'); } };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const saving = (navigator as any).connection?.saveData === true;
let scene: any, step = 0, paused = still;

const show = (n: number) => {
  step = n;
  buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
  notes.forEach((d, i) => { d.hidden = i !== n; });
  if (scene) scene.go(n); else load();
};
buttons.forEach((b, i) => b.addEventListener('click', () => show(i)));
pause.addEventListener('click', () => { paused = !paused; pause.textContent = paused ? 'Play' : 'Pause'; scene?.pause(paused); });

let loading = false;
async function load() {
  if (loading) return;
  loading = true;
  try {
    const { start } = await SCENES[stage.dataset.scene!]();
    const labels = [...stage.querySelectorAll<HTMLElement>('.stage-label')].map((el) => ({ el, at: el.dataset.at!.split(',').map(Number), steps: el.dataset.steps!.split(',').map(Number) }));
    scene = start(canvas, { labels, still, data: JSON.parse(stage.dataset.input ?? '{}'), anyGpu: location.hash === '#media', onCount });
    stage.classList.add('is-live');
    if (step) scene.go(step);
    pause.hidden = false; pause.textContent = paused ? 'Play' : 'Pause';
    if (location.hash === '#media') (window as any).stageScene = scene;
  } catch (e) { console.warn('3D header unavailable, showing the still image:', e); }
}
const idle = (f: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(f, { timeout: 2500 }) : setTimeout(f, 600));
if (!saving) {
  // The page's own text, fonts and image get the connection to themselves first.
  const begin = () => setTimeout(watch, 900);
  const watch = () => new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); idle(load); } }).observe(canvas);
  if (document.readyState === 'complete') begin(); else addEventListener('load', begin, { once: true });
}
export {};
