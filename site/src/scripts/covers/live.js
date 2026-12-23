// Plays the cover scenes on a page. One renderer draws every picture in turn and copies it into that
// picture's own canvas, so a page of twenty stories costs one graphics context. Only what is on screen
// moves, nearest the middle first, and a slow device gets fewer moving pictures at a lower resolution.
import * as T from 'three';
import { aim, bake, lib, stageSet } from './studio.js';
import { DEFAULTS, PAGES, SCENES } from './scenes.js';
import { LETTERFORMS } from '../../data/letterforms';
import { INDIA_MAP } from '../../data/india-map';
import land from '../../data/land.json';

const recipe = (key) => { const [, build, view] = PAGES[key]?.slice(1) ?? SCENES[key] ?? DEFAULTS[key.replace('section-', '')] ?? []; return build && { build, view }; };
const UP = new T.Vector3(0, 1, 0);
// Where the camera has to look, and how far it has to step back, so that nothing leaves the picture while it moves.
const room = ({ root, pose }, { cam, look, dist }) => {
  const v = new T.Vector3(), parts = []; let x0 = -1, x1 = 1, y0 = -1, y1 = 1; cam.updateMatrixWorld(true);
  root.traverse((o) => { if (!o.isMesh) return; o.geometry.computeBoundingBox(); const { min: a, max: b } = o.geometry.boundingBox; parts.push([o, [0, 1, 2, 3, 4, 5, 6, 7].map((i) => new T.Vector3(i & 1 ? a.x : b.x, i & 2 ? a.y : b.y, i & 4 ? a.z : b.z))]); });
  for (let t = 0.5; t < 6.5; t += 0.4) { pose(t); root.updateMatrixWorld(true); for (const [o, pts] of parts) for (const p of pts) { v.copy(p).applyMatrix4(o.matrixWorld).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); } }
  const half = Math.tan((cam.fov * Math.PI) / 360) * dist, axis = (i) => new T.Vector3().setFromMatrixColumn(cam.matrixWorld, i);
  return { far: Math.min(1.25, Math.max(1.05, Math.max(x1 - x0, y1 - y0) / 2 * 1.03)), aimAt: look.clone().addScaledVector(axis(0), ((x0 + x1) / 2) * half * cam.aspect).addScaledVector(axis(1), ((y0 + y1) / 2) * half) };
};

export async function play(boxes, { media = false } = {}) {
  Object.assign(lib, { LETTERS: LETTERFORMS, INDIA: { path: INDIA_MAP.path, w: Number(INDIA_MAP.viewBox.split(' ')[2]) }, LAND: land, sans: 'Inter', serif: '"Source Serif 4"', text: 110, map: 1024, fine: false });
  await Promise.all(['700 40px Inter', '700 40px "Source Serif 4"'].map((f) => document.fonts.load(f)));
  const coarse = matchMedia('(pointer: coarse)').matches;
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: !media });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.setClearColor(0, 0);
  const surface = renderer.domElement;

  // Light: a warm key from the left and a soft sky. The floor only shows shadows; the page's colour does the rest.
  const scene = new T.Scene(), key = new T.DirectionalLight('#fff6e8', 2.5), fill = new T.DirectionalLight('#f2f6ff', 0.55), hemi = new T.HemisphereLight('#f6f8ff', '#ffffff', 1.55);
  key.castShadow = true; key.shadow.mapSize.setScalar(coarse ? 1024 : 2048); Object.assign(key.shadow, { bias: -0.0006, normalBias: 0.02, radius: 5 }); Object.assign(key.shadow.camera, { near: 1, far: 60 });
  const floor = new T.Mesh(new T.PlaneGeometry(80, 80), new T.ShadowMaterial({ opacity: 0.3 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  scene.add(key, key.target, fill, fill.target, hemi, floor);

  const items = boxes.map((el) => ({ el, hero: 'hero' in el.dataset, made: null, seen: false, t: 0, at: 0, yaw: 0, yawTo: 0, bg: new T.Color(getComputedStyle(el.closest('.cover-hero') ?? el).getPropertyValue('--field').trim() || getComputedStyle(el).backgroundColor) }));
  let level = 0, paused = false, raf = 0, last = 0, turn = 0, slow = 0, scrolled = 0, used = 0;

  // Built in short steps with a pause between them, so scrolling and taps never wait for a scene.
  const rest = () => new Promise((r) => setTimeout(r, 0));
  let making = false;
  const make = async (it) => {
    const r = recipe(it.el.dataset.cover); if (!r) { it.dead = true; return; }
    making = true;
    const { root, pose } = stageSet(r.build); await rest(); const cam = aim(root, 1.5, r.view); await rest(); bake(root); await rest();
    const space = room({ root, pose }, cam); await rest();
    const canvas = it.canvas ?? it.el.insertBefore(document.createElement('canvas'), it.el.querySelector('button'));
    canvas.style.background = `#${it.bg.getHexString()}`;
    it.canvas = canvas; it.ctx = canvas.getContext('2d'); scene.add(root); root.visible = true; await renderer.compileAsync(root, cam.cam, scene); root.visible = false; it.made = { root, pose, ...cam, ...space }; making = false;
    // Free the scenes seen longest ago.
    const old = items.filter((x) => x.made && x !== it && !x.seen).sort((a, b) => a.used - b.used);
    while (items.filter((x) => x.made).length > (coarse ? 5 : 9) && old.length) drop(old.shift());
  };
  const drop = (it) => { it.made.root.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }); scene.remove(it.made.root); it.made = null; };

  const off = new T.Vector3(), goal = new T.Vector3();
  const draw = (it) => {
    const { root, pose, cam, look, dir, dist, mid, far, aimAt } = it.made, ratio = Math.min(devicePixelRatio || 1, level > 0 ? 1 : it.hero ? 2 : 1.5);
    const w = Math.min(1100, Math.round(Math.max(it.el.clientWidth, it.el.clientHeight * 1.5) * ratio)), h = Math.round(w / 1.5);
    if (it.canvas.width !== w) { it.canvas.width = w; it.canvas.height = h; }
    // The shared surface only ever grows; smaller pictures use a corner of it.
    if (surface.width < w || surface.height < h) renderer.setSize(Math.max(surface.width, w), Math.max(surface.height, h), false);
    pose(it.t); it.yaw += (it.yawTo - it.yaw) * 0.12;
    const settle = Math.min(1, it.t / 2.5), e = settle * settle * (3 - 2 * settle);
    off.copy(dir).multiplyScalar(dist * (1 + (far - 1) * e)).applyAxisAngle(UP, it.yaw + 0.17 * Math.sin(it.t * 0.42)); goal.copy(look).lerp(aimAt, e); cam.position.copy(goal).add(off); cam.lookAt(goal);
    const R = dist * 0.36, c = key.shadow.camera; if (c.right !== R) { Object.assign(c, { left: -R, right: R, top: R, bottom: -R }); c.updateProjectionMatrix(); }
    key.position.set(mid.x - 9, mid.y + 15, mid.z + 9); key.target.position.copy(mid); fill.position.set(mid.x + 8, mid.y + 6, mid.z + 10); fill.target.position.copy(mid); hemi.groundColor.copy(it.bg);
    root.visible = true; renderer.setViewport(0, 0, w, h); renderer.setScissor(0, 0, w, h); renderer.setScissorTest(true); renderer.render(scene, cam); root.visible = false;
    it.ctx.clearRect(0, 0, w, h); it.ctx.drawImage(surface, 0, surface.height - h, w, h, 0, 0, w, h);
    if (!it.on) { it.on = true; it.el.classList.add('is-live'); }
  };

  const tick = (now) => {
    raf = 0; const dt = Math.min(0.1, (now - last) / 1000); last = now;
    // Nearest the middle of the screen first; a header always plays.
    const mid = innerHeight / 2, cap = [coarse ? 4 : 6, 3, 1][level];
    const on = items.filter((i) => i.seen && !i.dead).map((i) => { const b = i.el.getBoundingClientRect(); return [i.hero ? -1 : Math.abs((b.top + b.bottom) / 2 - mid), i]; }).sort((a, b) => a[0] - b[0]).slice(0, cap).map((x) => x[1]);
    const next = on.find((i) => !i.made);
    // Building a scene takes a moment, so never in the middle of a scroll.
    if (next && !making && now - scrolled > 140) make(next).catch((e) => { making = false; next.dead = true; console.warn('Picture stays still:', e); });
    const ready = on.filter((i) => i.made); if (!ready.length) return queue(on.length > 0);
    const n = Math.min(ready.length, level ? 1 : 2);
    for (let k = 0; k < n; k++) { const it = ready[0].hero && k === 0 ? ready[0] : ready[turn++ % ready.length]; if (it.at === now) continue; it.t += Math.min(0.1, it.at ? (now - it.at) / 1000 : 0); it.at = now; it.used = ++used; draw(it); }
    slow = next || making ? 0 : dt > 0.036 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && level < 2 && !media) { level++; slow = 0; if (level === 2) { key.shadow.mapSize.setScalar(512); key.shadow.map?.dispose(); key.shadow.map = null; } }
    queue(true);
  };
  const queue = (more) => { if (more && !raf && !paused && !document.hidden) raf = requestAnimationFrame(tick); };
  const wake = () => { last = performance.now(); items.forEach((i) => { i.at = 0; }); queue(items.some((i) => i.seen)); };

  const io = new IntersectionObserver((es) => { for (const e of es) items.find((i) => i.el === e.target).seen = e.isIntersecting; wake(); }, { threshold: 0.3 });
  items.forEach((i) => io.observe(i.el));
  addEventListener('scroll', () => { scrolled = performance.now(); }, { passive: true });
  document.addEventListener('visibilitychange', wake);
  surface.addEventListener('webglcontextlost', () => { paused = true; items.forEach((i) => i.el.classList.remove('is-live')); });

  // Drag a header sideways to turn the model.
  for (const it of items.filter((i) => i.hero)) {
    let from = null;
    it.el.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || !it.on) return; from = { x: e.clientX, yaw: it.yawTo }; it.el.setPointerCapture(e.pointerId); });
    it.el.addEventListener('pointermove', (e) => { if (from) it.yawTo = Math.max(-1.1, Math.min(1.1, from.yaw - (e.clientX - from.x) * 0.007)); });
    for (const n of ['pointerup', 'pointercancel']) it.el.addEventListener(n, () => { from = null; it.yawTo = 0; });
  }
  return {
    pause(p) { paused = p; if (p) { cancelAnimationFrame(raf); raf = 0; } else wake(); },
    // For our own screenshots and checks.
    async frame(n, t) { paused = true; cancelAnimationFrame(raf); raf = 0; const it = items[n]; while (making) await rest(); if (!it.made) await make(it); it.t = t; it.yaw = 0; draw(it); return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles }; },
  };
}
