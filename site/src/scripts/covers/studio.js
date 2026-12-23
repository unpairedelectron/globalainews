// The box of props behind every story's 3D cover. Each prop knows how to move. live.js plays the scenes
// on the site; scripts/make-covers.mjs photographs them at rest (time 0) for the still pictures.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

export const C = { ink: '#262d31', paper: '#fbf7ee', cream: '#efe3cc', red: '#cf3f33', gold: '#e3ac36', green: '#2f8f68', blue: '#2f66b8', orange: '#dd7326', plum: '#7d3a66', steel: '#93a1aa', dark: '#3b464c', wood: '#a8713f', pink: '#e59a94', sky: '#8fb9dc', skin: '#c98b62', teal: '#2f7f86' };
const pi = Math.PI;
let cache = {};
// Outlines the letter, India and globe props are cut from, and the names of the page's fonts.
export const lib = { LETTERS: [], INDIA: null, LAND: null, sans: 'Inter4', serif: 'Serif4', text: 220, map: 2048, fine: true };

// --- Motion ----------------------------------------------------------------------
// tick(object, (o, t) => ...) runs every frame, after every moving part has been put back in its rest
// position, so a tick only ever adds to it. At t = 0 nothing may have moved: that is the still picture.
let ticks = [], seed = 0;
export const live = (o) => { o.userData.live = true; return o; };
export const tick = (o, f) => { live(o); const i = seed++; ticks.push((t) => f(o, t, i)); return o; };
// Runs build() and returns its objects with the motions they registered.
export const stageSet = (build) => {
  ticks = []; seed = 0; gears = 0; cache = {};
  const root = G(build()), run = ticks, rest = [];
  root.traverse((o) => { if (o.userData.live) rest.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]); });
  const pose = (t) => { for (const [o, p, q, k] of rest) { o.position.copy(p); o.quaternion.copy(q); o.scale.copy(k); o.visible = true; } for (const f of run) f(t); };
  pose(0);
  return { root, pose };
};
// Joins everything that moves together and shares a material into one mesh, so a phone draws dozens of
// objects a frame instead of hundreds.
export const bake = (root) => {
  const visit = (node) => {
    const groups = new Map(), inner = [], back = new T.Matrix4().copy(node.matrixWorld).invert();
    const walk = (o) => { for (const c of o.children) { if (c.userData.live) { inner.push(c); continue; } if (c.isMesh) { const k = `${c.material.uuid}${c.castShadow}`; groups.set(k, [...(groups.get(k) ?? []), c]); } walk(c); } };
    walk(node);
    for (const list of groups.values()) {
      if (list.length < 2) continue;
      const geos = list.map((m) => { const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); for (const n of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(n)) g.deleteAttribute(n); g.clearGroups(); return g.applyMatrix4(new T.Matrix4().multiplyMatrices(back, m.matrixWorld)); });
      const m = new T.Mesh(mergeGeometries(geos), list[0].material); m.castShadow = list[0].castShadow; m.receiveShadow = true;
      for (const x of list) { x.removeFromParent(); x.geometry.dispose(); } geos.forEach((g) => g.dispose()); node.add(m);
    }
    inner.forEach(visit);
  };
  root.updateMatrixWorld(true); visit(root);
};
const S = Math.sin, smooth = (k) => k * k * (3 - 2 * k), frac = (x) => x - Math.floor(x);
// 0 to 1 while an action of `dur` seconds runs, once every `per` seconds, first after `wait`; otherwise 0.
export const beat = (t, per, wait, dur) => { const q = t - wait; if (q < 0) return 0; const k = (q % per) / dur; return k > 1 ? 0 : k; };
export const hump = (k) => S(k * pi);
// Goes up quickly, stays, comes back.
export const hold = (k, e = 0.2) => (k <= 0 || k >= 1 ? 0 : k < e ? smooth(k / e) : k > 1 - e ? smooth((1 - k) / e) : 1);
export const spin = (o, v = 0.5, ax = 'y') => tick(o, (m, t) => { m.rotation[ax] += t * v; });
export const bob = (o, a = 0.08, w = 1.6) => tick(o, (m, t, i) => { m.position.y += a * (1 - Math.cos(t * (w + (i % 3) * 0.17))) * 0.5; });
export const hop = (o, a = 0.35, per = 4, wait = 1) => tick(o, (m, t) => { m.position.y += a * hump(beat(t, per, wait, 0.55)); });
export const sway = (o, a = 0.12, w = 1.1, ax = 'z') => tick(o, (m, t) => { m.rotation[ax] += a * S(t * w); });
export const slide = (o, dx = 0.3, dz = 0, w = 0.9) => tick(o, (m, t) => { m.position.x += dx * S(t * w); m.position.z += dz * S(t * w); });
// Turns a group about a point that is not its origin.
const about = (m, a, px, py) => { m.rotation.z += a; m.position.x += px - (px * Math.cos(a) - py * S(a)); m.position.y += py - (px * S(a) + py * Math.cos(a)); };
// Beads that travel along a tube.
export const flow = (tb, c = C.gold, n = 3, v = 0.22) => { const { curve, r } = tb.userData; return G(tb, ...Array.from({ length: n }, (_, i) => tick(ball(r * 1.75, c), (m, t) => { const k = frac(t * v + i / n); curve.getPointAt(k, m.position); m.position.y -= r * 1.75; m.scale.setScalar(Math.max(0.001, Math.min(1, t) * Math.min(1, k * 8, (1 - k) * 8))); }))); };

const M = (c, o = {}) => { const k = c + JSON.stringify(o); return (cache[k] ??= new T.MeshStandardMaterial({ color: c, roughness: 0.55, ...o })); };
const mesh = (g, c, o) => { const m = new T.Mesh(g, typeof c === 'string' ? M(c, o) : c); m.castShadow = m.receiveShadow = true; return m; };
const at = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); return m; };
const G = (...c) => { const g = new T.Group(); c.flat().forEach((x) => x && g.add(x)); return g; };

// --- Shapes. Boxes and cylinders stand on y = 0. ---------------------------------
// The same part is often used many times; it is only calculated once. Live scenes use fewer facets.
const parts = new Map();
const cut = (id, make) => { if (!parts.has(id)) parts.set(id, make()); return parts.get(id).clone(); };
export const box = (w, h, d, c = C.paper, r = 0.05, o) => { const size = Math.max(w, h, d); return mesh(cut(`b${[w, h, d, r]}`, () => new RoundedBoxGeometry(w, h, d, lib.fine ? 4 : size > 0.8 ? 3 : size > 0.3 ? 2 : 1, Math.min(r, w / 2.01, h / 2.01, d / 2.01)).translate(0, h / 2, 0)), c, o); };
export const cyl = (r, h, c = C.paper, o, r2 = r) => { const b = Math.min(0.035, h / 3, r / 3); return mesh(cut(`c${[r, h, r2]}`, () => new T.LatheGeometry([[0, 0], [r - b, 0], [r, b], [r2, h - b], [r2 - b, h], [0, h]].map((a) => new T.Vector2(...a)), lib.fine ? 56 : r > 0.5 ? 48 : r > 0.2 ? 32 : 16)), c, { ...o, flatShading: false }); };
export const ball = (r, c, o) => { const m = mesh(new T.SphereGeometry(r, r < 0.06 ? 10 : r < 0.15 ? 20 : 40, r < 0.06 ? 8 : r < 0.15 ? 14 : 28), c, o); m.geometry.translate(0, r, 0); return m; };
export const ring = (r, t, c, arc = pi * 2) => mesh(new T.TorusGeometry(r, t, 20, 80, arc), c);
export const tube = (pts, r, c) => { const curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)), false, 'catmullrom', 0.4); const m = mesh(new T.TubeGeometry(curve, 64, r, 12), c); Object.assign(m.userData, { curve, r }); return m; };
export const shape = (pts, depth, c, bevel = 0.03) => { const s = Array.isArray(pts) ? new T.Shape(pts.map((p) => new T.Vector2(...p))) : pts; const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: lib.fine ? 4 : 2, curveSegments: lib.fine ? 24 : 14 }); g.translate(0, 0, -depth / 2); return mesh(g, c); };
export const put = (o, x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) => { const g = G(o); g.position.set(x, y, z); g.rotation.set(rx, ry, rz); g.scale.setScalar(s); return g; };

// Text on a flat plane, centred on its origin.
export const text = (t, h, c = C.ink, { font = 'sans', w = 700, bg } = {}) => {
  const px = lib.text, lines = String(t).split('\n'), cv = document.createElement('canvas'), g = cv.getContext('2d');
  const f = `${w} ${px}px ${font === 'serif' ? lib.serif : lib.sans}`; g.font = f; const W = Math.max(...lines.map((l) => g.measureText(l).width)) + px * 0.18;
  cv.width = W; cv.height = px * 1.16 * lines.length + px * 0.09; g.font = f; g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, W / 2, px * 1.16 * (i + 0.5) + px * 0.064));
  const map = new T.CanvasTexture(cv); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8;
  const m = new T.Mesh(new T.PlaneGeometry((h * W) / px, (h * cv.height) / px), new T.MeshStandardMaterial({ map, transparent: true, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.receiveShadow = true; return m;
};
export const line = (w, c = C.steel, t = 0.045) => box(w, t, 0.012, c, 0.006);

// --- Props -----------------------------------------------------------------------
export const sheet = (w = 1.3, h = 1.75, { c = C.paper, lines = 6, head = C.ink, mark, marks = [], d = 0.05 } = {}) => {
  const g = G(box(w, h, d, c, 0.02)); const z = d / 2 + 0.006, L = w * 0.13;
  if (head) { const m = line(w * 0.52, head, 0.085); at(m, -w / 2 + L + w * 0.26, h - 0.3, z); g.add(m); }
  for (let i = 0; i < lines; i++) { const len = w * (i % 3 === 2 ? 0.5 : 0.74); const hi = marks.includes(i); const m = line(len, hi ? mark ?? C.red : '#c3c1b8', hi ? 0.075 : 0.04); at(m, -w / 2 + L + len / 2, h - 0.52 - i * ((h - 0.75) / Math.max(1, lines)), z); g.add(m); if (hi) tick(m, (o, t, q) => { const k = beat(t, 5.2, 1.1 + (q % 3) * 0.5, 1.3), e = k ? smooth(k) : 1; o.scale.x *= Math.max(0.001, e); o.position.x -= (len / 2) * (1 - e); }); }
  return g;
};
export const book = (w, h, d, c, { band = C.gold } = {}) => G(box(w, h, d, c, 0.03), at(box(w - 0.04, h - 0.1, d - 0.06, C.paper, 0.01), 0.05, 0.05, 0.05), band && at(box(0.02, h * 0.5, d * 0.5, band, 0.005), -w / 2 - 0.004, h * 0.25, 0));
export const books = (cs, w = 1.5, d = 1.05) => { const g = G(); let y = 0; cs.forEach((c, i) => { const h = 0.24 + (i % 2) * 0.07; g.add(put(book(w - (i % 3) * 0.12, h, d - (i % 2) * 0.08, c), 0, y, 0, (i % 2 ? -1 : 1) * 0.09 * (i % 3))); y += h; }); tick(g.children.at(-1), (m, t) => { const k = hump(beat(t, 5, 1.8, 1.4)); m.position.y += 0.16 * k; m.rotation.y += 0.25 * k; }); return g; };
export const coin = (r = 0.38, t, c = C.gold) => { const g = G(cyl(r, 0.1, c, { metalness: 0.25, roughness: 0.4 }), at(cyl(r * 0.8, 0.012, '#f0c764', { roughness: 0.45 }), 0, 0.098, 0)); if (t) { const x = text(t, r * 0.95, '#7a5410'); x.rotation.x = -pi / 2; at(x, 0, 0.118, 0); g.add(x); } return g; };
export const coins = (n, r = 0.38, t) => { const g = G(); for (let i = 0; i < n; i++) g.add(put(coin(r, i === n - 1 ? t : 0), Math.sin(i * 2.1) * 0.025, i * 0.104, Math.cos(i * 1.7) * 0.025, i === n - 1 ? 0.25 : i)); const k0 = Math.min(5, n - 1), w = seed % 4; for (let j = 0; j < k0; j++) tick(g.children[n - 1 - j], (m, t) => { const k = beat(t, 5, 0.7 + w * 0.45 + j * 0.09, 0.95 - j * 0.07); m.position.y += (1.15 - j * 0.2) * hump(k); if (k) m.rotation.x += smooth(k) * pi * 2 * (j % 2 ? -1 : 1); }); return g; };
export const pawn = (c = C.blue, s = 1) => { const p = [[0, 0], [0.3, 0], [0.32, 0.04], [0.3, 0.1], [0.2, 0.3], [0.13, 0.62], [0.15, 0.68], [0.1, 0.72], [0, 0.72]].map((a) => new T.Vector2(...a)); const g = G(mesh(new T.LatheGeometry(p, 40), c), at(ball(0.2, c), 0, 0.68, 0)); g.scale.setScalar(s); return tick(G(g), (m, t, i) => { const k = beat(t, 4.6, 0.6 + (i * 0.37) % 3.4, 0.6); m.position.y += 0.3 * hump(k); m.rotation.z += 0.1 * S(k * pi * 2); m.rotation.y += 0.2 * S(t * 0.9); }); };
export const robot = (c = C.paper, { face = '#8fe0c5', arm, eyes = 'o', trim = C.ink } = {}) => {
  const head = G(box(0.92, 0.7, 0.72, c, 0.16), at(box(0.7, 0.42, 0.06, trim, 0.1), 0, 0.14, 0.35));
  const eye = []; for (const x of [-0.16, 0.16]) eye.push(eyes === 'o' ? at(ball(0.062, face, { emissive: face, emissiveIntensity: 0.5 }), x, 0.29, 0.375) : at(box(0.14, 0.035, 0.03, face, 0.012, { emissive: face, emissiveIntensity: 0.5 }), x, 0.33, 0.385)); head.add(...eye);
  head.add(at(cyl(0.022, 0.22, trim), 0, 0.68, 0), at(ball(0.07, C.red), 0, 0.88, 0), put(cyl(0.12, 0.07, trim), -0.45, 0.36, 0, 0, 1, 0, pi / 2), put(cyl(0.12, 0.07, trim), 0.52, 0.36, 0, 0, 1, 0, pi / 2));
  const g = G(at(box(0.74, 0.62, 0.5, c, 0.13), 0, 0.2, 0), at(box(0.3, 0.2, 0.03, trim, 0.05), 0, 0.42, 0.25), at(box(0.24, 0.24, 0.34, trim, 0.06), -0.2, 0, 0.03), at(box(0.24, 0.24, 0.34, trim, 0.06), 0.2, 0, 0.03), at(cyl(0.12, 0.1, trim), 0, 0.8, 0), at(head, 0, 0.88, 0));
  const a = arm ?? [0.35, -0.35]; [[-1, a[0]], [1, a[1]]].forEach(([s, r]) => { const m = mesh(new T.CapsuleGeometry(0.085, 0.36, 8, 20), trim); m.position.y = -0.22; const p = G(m, at(ball(0.11, c), 0, -0.58, 0)); p.position.set(s * 0.42, 0.72, 0.02); p.rotation.z = -s * Math.abs(r) * 1; p.rotation.x = r < 0 ? 0 : 0; if (Math.abs(r) > 1.2) p.rotation.x = -0.5; g.add(p);
    tick(p, (o, t, i) => { if (Math.abs(r) > 1.2) o.rotation.z += s * 0.32 * S(t * 7) * hold(beat(t, 4.4, 0.8 + (i % 4) * 0.4, 1.9)); else o.rotation.x += 0.14 * S(t * 1.7 + (s > 0 ? pi : 0)); }); });
  // Looks around, blinks, breathes and now and then takes a small jump.
  tick(head, (o, t, i) => { const w = 0.7 + (i % 5) * 0.07; o.rotation.y += 0.42 * S(t * w) * (0.65 + 0.35 * Math.cos(t * 0.31)); o.rotation.z += 0.05 * S(t * w * 1.7); o.position.y += 0.02 * S(t * 2.1); });
  eye.forEach((e) => { const b = seed; tick(e, (o, t) => { o.scale.y *= 1 - 0.92 * hump(beat(t, 3.1 + (b % 5) * 0.23, 0.9, 0.17)); }); });
  tick(g, (o, t, i) => { const k = beat(t, 6.2, 2.1 + (i % 4) * 0.7, 0.62); o.position.y += 0.2 * hump(k); o.scale.y *= 1 + 0.012 * S(t * 2.1) - (k ? 0.06 * S(k * pi * 3) : 0); });
  return G(g);
};
export const lock = (c = C.gold, { open = false, s = 1 } = {}) => { const u = tube([[-0.34, 0, 0], [-0.34, 0.42, 0], [-0.24, 0.68, 0], [0, 0.78, 0], [0.24, 0.68, 0], [0.34, 0.42, 0], [0.34, open ? 0.25 : 0, 0]], 0.085, C.steel); const g = G(box(1.1, 0.88, 0.42, c, 0.12), put(u, open ? 0.0 : 0, open ? 0.98 : 0.78, 0, open ? 0.5 : 0), at(cyl(0.1, 0.03, C.ink), 0, 0, 0)); g.children[2].rotation.x = pi / 2; at(g.children[2], 0, 0.5, 0.2); g.add(at(box(0.075, 0.24, 0.03, C.ink, 0.01), 0, 0.24, 0.215)); tick(g.children[1], (m, t, i) => { const k = beat(t, 4.6, 1.2 + (i % 3) * 0.5, 0.9); m.position.y += open ? 0.05 * hump(k) : 0.11 * hump(Math.min(1, k * 1.6)); if (open) m.rotation.y += 0.35 * hump(k); }); g.scale.setScalar(s); return tick(G(g), (m, t, i) => { const k = beat(t, 4.6, 1.2 + ((i - 1) % 3) * 0.5, 0.9); m.rotation.z += 0.055 * S(k * 40) * hump(k); }); };
export const key = (c = C.steel) => { const g = G(at(ring(0.26, 0.07, c), 0, 0.26, 0), put(cyl(0.055, 0.95, c), 0.24, 0.26, 0, 0, 1, 0, -pi / 2), at(box(0.09, 0.26, 0.08, c, 0.02), 0.95, 0.02, 0), at(box(0.09, 0.2, 0.08, c, 0.02), 1.1, 0.08, 0)); return tick(G(at(g, 0, -0.26, 0)), (m, t) => { m.position.y += 0.26; m.rotation.x += 1.5 * hold(beat(t, 4.4, 1, 1.8)); m.position.x += 0.12 * hold(beat(t, 4.4, 1, 1.8)); }); };
export const chip = (s = 1.3, t = '', c = C.ink) => { const g = G(at(box(s, 0.2, s, c, 0.05), 0, 0.1, 0), at(box(s * 0.62, 0.03, s * 0.62, C.steel, 0.015, { metalness: 0.4, roughness: 0.35 }), 0, 0.295, 0)); { const d = g.children[1]; d.material = d.material.clone(); d.material.emissive.set('#5fd0a8'); d.material.emissiveIntensity = 0; tick(d, (m, t) => { m.material.emissiveIntensity = 0.42 * (0.5 - 0.5 * Math.cos(t * 2.4)); }); } const n = Math.round(s * 5); for (let i = 0; i < n; i++) for (const [ax, sg] of [[0, 1], [0, -1], [1, 1], [1, -1]]) { const o = (i + 0.5) * (s / n) - s / 2, e = sg * (s / 2 + 0.05); const p = box(ax ? 0.07 : 0.16, 0.05, ax ? 0.16 : 0.07, C.gold, 0.01, { metalness: 0.4, roughness: 0.4 }); g.add(at(p, ax ? o : e, 0.13, ax ? e : o), at(box(0.06, 0.15, 0.06, C.gold, 0.01), ax ? o : sg * (s / 2 + 0.1), 0, ax ? sg * (s / 2 + 0.1) : o)); } if (t) { const x = text(t, s * 0.21, C.ink); x.rotation.x = -pi / 2; g.add(at(x, 0, 0.345, 0)); } return g; };
export const rack = (h = 2, c = C.ink, { w = 0.95, d = 0.9, led = '#8fe0c5' } = {}) => { const g = G(box(w, h, d, c, 0.05)); const n = Math.floor((h - 0.2) / 0.25), leds = [G(), G(), G()]; for (let i = 0; i < n; i++) { const y = 0.13 + i * 0.25; g.add(at(box(w - 0.14, 0.19, 0.05, C.dark, 0.02), 0, y, d / 2)); for (let k = 0; k < 3; k++) leds[(i * 2 + k) % 3].add(at(ball(0.026, (i * 3 + k) % 5 === 3 ? C.gold : led, { emissive: led, emissiveIntensity: 0.5 }), -w / 2 + 0.17 + k * 0.1, y + 0.07, d / 2 + 0.02)); g.add(at(box(0.3, 0.035, 0.03, C.steel, 0.01), w / 2 - 0.29, y + 0.075, d / 2 + 0.02)); } leds.forEach((l, j) => g.add(tick(l, (m, t) => { m.visible = frac(t * (1.3 + j * 0.45)) < 0.72; }))); return g; };
export const scale = (tilt = 0.18) => { const beam = G(put(cyl(0.05, 2.4, C.gold), 1.2, 0, 0, 0, 1, 0, pi / 2)); const g = G(cyl(0.55, 0.14, C.ink), at(cyl(0.07, 1.85, C.gold), 0, 0.1, 0), at(ball(0.12, C.gold), 0, 1.88, 0), put(beam, 0, 1.92, 0, 0, 1, 0, tilt)); g.pans = [-1, 1].map((s) => { const x = s * 1.2 * Math.cos(tilt), y = 1.92 + s * 1.2 * Math.sin(tilt); for (const a of [0, 2.1, 4.2]) g.add(tube([[x, y, 0], [x + Math.cos(a) * 0.25, y - 0.4, Math.sin(a) * 0.25], [x + Math.cos(a) * 0.5, y - 0.8, Math.sin(a) * 0.5]], 0.012, C.ink)); g.add(at(cyl(0.4, 0.09, C.gold, {}, 0.55), x, y - 0.88, 0)); return [x, y - 0.79, 0]; }); return g; };
export const gavel = () => tick(G(put(cyl(0.3, 0.92, C.wood), 0, 0.62, 0, 0, 1, pi / 2, 0), put(cyl(0.33, 0.1, C.gold), 0, 0.62, 0.12, 0, 1, pi / 2), put(cyl(0.33, 0.1, C.gold), 0, 0.62, 0.7, 0, 1, pi / 2), put(cyl(0.075, 1.8, C.wood, {}, 0.1), 0.15, 0.62, 0.46, 0, 1, 0, -pi / 2 + 0.16)), (m, t) => { const k = beat(t, 4.2, 0.9, 1.5); about(m, -0.62 * (k < 0.5 ? smooth(k * 2) : k < 0.62 ? 1 - ((k - 0.5) / 0.12) ** 2 : 0.12 * hump(Math.min(1, (k - 0.62) / 0.2))), 1.85, 0.75); });
export const block = (r = 0.6) => G(cyl(r, 0.22, C.wood), at(cyl(r * 0.8, 0.06, '#c08a55'), 0, 0.2, 0));
const leaf = (big) => tick(at(G(at(box(1.42, 1.1, 0.014, C.paper, 0.004), 0, -1.12, 0), at(text(big, big.length > 2 ? 0.4 : 0.72, C.ink, { font: 'serif' }), 0, -0.6, 0.012)), 0, 1.2, 0.1), (m, t) => { const k = beat(t, 4.2, 1, 1.15); m.visible = k > 0; m.rotation.x -= smooth(k) * 2.9; m.position.z += 0.03 * hump(k); });
export const calendar = (top, big, c = C.red, { s = 1, sub } = {}) => { const g = G(box(1.5, 1.6, 0.16, C.paper, 0.05), at(box(1.52, 0.42, 0.18, c, 0.05), 0, 1.2, 0), at(text(top, 0.2, C.paper), 0, 1.41, 0.1), at(text(big, big.length > 2 ? 0.4 : 0.72, C.ink, { font: 'serif' }), 0, sub ? 0.7 : 0.6, 0.09), leaf(big), sub && at(text(sub, 0.16, '#6d6a62'), 0, 0.25, 0.09)); for (const x of [-0.45, 0.45]) g.add(put(ring(0.1, 0.028, C.steel), x, 1.64, 0, pi / 2)); g.scale.setScalar(s); return g; };
export const clock = (r = 0.8, hands = [0, 0.333], c = C.paper, rim = C.ink, sector = 0) => { const f = G(put(cyl(r, 0.16, rim), 0, 0, -0.08, 0, 1, pi / 2), put(cyl(r * 0.88, 0.03, c), 0, 0, 0.07, 0, 1, pi / 2)); if (sector) { const s = new T.Shape(); s.moveTo(0, 0); for (let i = 0; i <= 30; i++) { const a = pi / 2 - (i / 30) * sector * 2 * pi; s.lineTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8); } f.add(at(shape(s, 0.012, C.red, 0), 0, 0, 0.115)); } for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * pi; f.add(put(at(box(0.035, r * 0.12, 0.02, C.ink, 0.005), 0, r * 0.72, 0.11), 0, 0, 0, 0, 1, 0, a)); } [[hands[0], 0.62, 0.05], [hands[1], 0.42, 0.07]].forEach(([h, l, w], j) => f.add(tick(put(at(box(w, r * l, 0.03, C.ink, 0.01), 0, 0, 0.13), 0, 0, 0, 0, 1, 0, -h * 2 * pi), (m, t) => { if (!j) m.rotation.z -= t * 0.9; }))); f.add(put(cyl(0.07, 0.05, C.red), 0, 0, 0.13, 0, 1, pi / 2)); return at(G(f), 0, r, 0); };
export const magnifier = (r = 0.62, c = C.ink) => tick(G(ring(r, 0.075, c), put(cyl(r, 0.03, '#dff0f2', { transparent: true, opacity: 0.32, roughness: 0.05 }), 0, 0, -0.015, 0, 1, pi / 2), put(at(cyl(0.085, 1.05, C.wood), 0, r + 0.04, 0), 0, 0, 0, 0, 1, 0, pi + 0.7)), (m, t) => { m.position.x += 0.26 * S(t * 0.85); m.position.y += 0.1 * (1 - Math.cos(t * 1.25)); m.rotation.z += 0.07 * S(t * 0.85); });
export const bubble = (w, h, c = C.paper, content) => { const s = new T.Shape(), r = 0.2; s.moveTo(-w / 2 + r, 0); s.lineTo(-w / 4, 0); s.lineTo(-w / 4 - 0.1, -0.32); s.lineTo(-w / 4 + 0.32, 0); s.lineTo(w / 2 - r, 0); s.quadraticCurveTo(w / 2, 0, w / 2, r); s.lineTo(w / 2, h - r); s.quadraticCurveTo(w / 2, h, w / 2 - r, h); s.lineTo(-w / 2 + r, h); s.quadraticCurveTo(-w / 2, h, -w / 2, h - r); s.lineTo(-w / 2, r); s.quadraticCurveTo(-w / 2, 0, -w / 2 + r, 0); const m = shape(s, 0.16, c, 0.035); return tick(G(m, content && at(content, 0, h / 2, 0.13)), (o, t, i) => { const k = beat(t, 4, 0.5 + (i * 0.6) % 2.6, 0.7); o.scale.multiplyScalar(1 + 0.12 * hump(k)); o.rotation.z += 0.07 * S(k * pi * 2); o.position.y += 0.04 * S(t * 1.5); }); };
export const board = (t, w, h, { c = C.paper, ink = C.ink, size = 0.3, post = true, y = 1.1, pc = C.dark, font } = {}) => G(at(box(w, h, 0.12, c, 0.05), 0, post ? y : 0, 0.02), at(text(t, size, ink, { font }), 0, (post ? y : 0) + h / 2, 0.09), post && at(box(0.13, y + h * 0.5, 0.1, pc, 0.03), 0, 0, -0.07));
export const arrowSign = (dir, w, c, t, ink = C.paper) => { const h = 0.42, a = w / 2; const p = [[-a, 0], [a - 0.24, 0], [a, h / 2], [a - 0.24, h], [-a, h]].map(([x, y]) => [x * dir, y]); if (dir < 0) p.reverse(); return tick(G(shape(p, 0.09, c), t && at(text(t, 0.2, ink), -0.08 * dir, h / 2, 0.085)), (m, q, i) => { m.rotation.y += 0.32 * S(q * 2.1) * hold(beat(q, 5, 0.4 + (i % 5) * 0.5, 2.9), 0.35); }); };
const arrowShape = (l = 1, w = 0.36, c = C.red, d = 0.16) => shape([[0, w * 0.28], [l - w, w * 0.28], [l - w, w * 0.62], [l, 0], [l - w, -w * 0.62], [l - w, -w * 0.28], [0, -w * 0.28]].reverse(), d, c);
export const arrow = (...a) => G(tick(arrowShape(...a), (m, t) => { m.position.x += 0.17 * S(t * 2.6); }));
export const check = (s = 0.5, c = C.green, d = 0.12) => shape([[-0.5, 0.05], [-0.3, 0.25], [-0.1, 0.05], [0.38, 0.55], [0.56, 0.36], [-0.1, -0.33]].map(([x, y]) => [x * s, y * s]).reverse(), d, c);
export const cross = (s = 0.5, c = C.red, d = 0.12) => tick(G(put(at(box(s * 0.26, s * 1.2, d, c, 0.03), 0, -s * 0.6, 0), 0, 0, 0, 0, 1, 0, pi / 4), put(at(box(s * 0.26, s * 1.2, d * 0.98, c, 0.03), 0, -s * 0.6, 0), 0, 0, 0, 0, 1, 0, -pi / 4)), (m, t) => { const k = beat(t, 4, 1.4, 0.7); m.scale.multiplyScalar(1 + 0.18 * hump(k)); m.rotation.z += 0.12 * S(k * 25) * hump(k); });
export const badge = (r, c, inner) => tick(G(put(cyl(r, 0.14, c), 0, 0, -0.07, 0, 1, pi / 2), inner && at(inner, 0, 0, 0.09)), (m, t) => { const k = beat(t, 5, 1.3, 1.1); m.rotation.y += smooth(k) * pi * 2; m.scale.multiplyScalar(1 + 0.1 * hump(k)); });
export const shield = (s = 1, c = C.blue, inner) => { const p = new T.Shape(); p.moveTo(0, 1.5); p.quadraticCurveTo(0.34, 1.32, 0.68, 1.3); p.lineTo(0.68, 0.75); p.quadraticCurveTo(0.62, 0.25, 0, 0); p.quadraticCurveTo(-0.62, 0.25, -0.68, 0.75); p.lineTo(-0.68, 1.3); p.quadraticCurveTo(-0.34, 1.32, 0, 1.5); const g = G(shape(p, 0.2, c, 0.05), inner && at(inner, 0, 0.78, 0.18)); g.scale.setScalar(s); return tick(G(g), (m, t, i) => { m.rotation.y += 0.28 * S(t * 1.1); m.position.y += 0.14 * hump(beat(t, 4.5, 0.8 + (i % 4) * 0.45, 0.7)); }); };
const starShape = (r = 0.2, c = C.gold, d = 0.07) => shape(Array.from({ length: 10 }, (_, i) => { const a = pi / 2 + (i * pi) / 5, q = i % 2 ? r * 0.42 : r; return [Math.cos(a) * q, Math.sin(a) * q]; }), d, c, 0.015);
export const star = (...a) => tick(starShape(...a), (m, t, i) => { const k = beat(t, 3.6, 0.4 + (i * 0.23) % 2.8, 0.7); m.scale.multiplyScalar(1 + 0.28 * hump(k)); });
export const flask = (c = C.green, s = 1) => { const o = { transparent: true, opacity: 0.3, roughness: 0.08, depthWrite: false }; const p = [[0, 0], [0.55, 0], [0.62, 0.08], [0.6, 0.18], [0.17, 0.98], [0.17, 1.4], [0.24, 1.44]].map((a) => new T.Vector2(...a)), q = [[0, 0.04], [0.52, 0.04], [0.56, 0.12], [0.54, 0.2], [0.33, 0.62], [0, 0.62]].map((a) => new T.Vector2(...a)); const g = G(mesh(new T.LatheGeometry(p, 56), '#eaf6f6', { ...o, side: 2 }), mesh(new T.LatheGeometry(q, 56), c, { roughness: 0.25 })); g.children[0].castShadow = false; for (let i = 0; i < 5; i++) g.add(tick(ball(0.05 + (i % 3) * 0.018, c, { roughness: 0.25 }), (m, t) => { const k = t < 0.3 ? 0 : frac(t * 0.42 + i * 0.2); m.position.set(0.1 * S(i * 2.3 + t * 2) * (1 - k * 0.4), 0.55 + k * 1.25, 0.07 * Math.cos(i * 1.7)); m.scale.setScalar(Math.max(0.001, Math.min(1, k * 6, (1 - k) * 4))); })); g.scale.setScalar(s); return g; };
export const capsule = (a, b, s = 1) => { const top = mesh(new T.SphereGeometry(0.17, 32, 16, 0, 2 * pi, 0, pi / 2), a, { roughness: 0.3 }), bot = mesh(new T.SphereGeometry(0.17, 32, 16, 0, 2 * pi, pi / 2, pi / 2), b, { roughness: 0.3 }), t1 = mesh(new T.CylinderGeometry(0.17, 0.17, 0.24, 32), a, { roughness: 0.3 }), t2 = mesh(new T.CylinderGeometry(0.165, 0.165, 0.24, 32), b, { roughness: 0.3 }); const g = G(at(top, 0, 0.24, 0), at(t1, 0, 0.12, 0), at(t2, 0, -0.12, 0), at(bot, 0, -0.24, 0)); g.rotation.z = pi / 2; const w = at(G(g), 0, 0.17 * s, 0); w.scale.setScalar(s); return tick(G(w), (m, t, i) => { const k = beat(t, 4, 0.7 + (i % 3) * 0.6, 0.8); m.position.y += 0.35 * hump(k); m.rotation.y += smooth(k) * pi; }); };
export const dome = (r, h) => { const p = [[r, 0], [r, h - r]]; for (let i = 0; i <= 20; i++) p.push([Math.cos((i / 20) * pi / 2) * r, h - r + Math.sin((i / 20) * pi / 2) * r]); const m = mesh(new T.LatheGeometry(p.map((a) => new T.Vector2(...a)), 64), '#eef8f8', { transparent: true, opacity: 0.22, roughness: 0.05, side: 2, depthWrite: false }); m.castShadow = false; return G(m, at(ball(0.1, C.wood), 0, h, 0), cyl(r + 0.14, 0.1, C.wood)); };
export const door = (c, { open = 0, w = 1.0, h = 1.9, sign } = {}) => { const leaf = G(at(box(w, h, 0.09, c, 0.02), w / 2, 0, 0), at(ball(0.06, C.gold), w * 0.86, h * 0.46, 0.09), at(box(w * 0.62, h * 0.32, 0.03, c, 0.01), w / 2, h * 0.56, 0.05), at(box(w * 0.62, h * 0.3, 0.03, c, 0.01), w / 2, h * 0.12, 0.05), sign && at(G(box(0.66, 0.3, 0.04, C.paper, 0.02), at(text(sign, 0.15), 0, 0.15, 0.03)), w / 2, h * 0.68, 0.09)); leaf.position.set(-w / 2, 0, 0); leaf.rotation.y = -open; tick(leaf, (m, t, i) => { m.rotation.y += open < 0.3 ? open * hold(beat(t, 4.6, 0.8, 2), 0.12) - 0.5 * hump(beat(t, 4.6, 3, 1.2)) : 0.3 * S(t * (0.9 + (i % 3) * 0.13)); }); return G(at(box(0.13, h + 0.13, 0.2, C.paper, 0.02), -w / 2 - 0.075, 0, 0), at(box(0.13, h + 0.13, 0.2, C.paper, 0.02), w / 2 + 0.075, 0, 0), at(box(w + 0.28, 0.13, 0.2, C.paper, 0.02), 0, h + 0.01, 0), at(box(w, h, 0.03, C.ink, 0.01), 0, 0, -0.1), leaf); };
export const barrier = (w = 2.2, up = 0) => { const a = G(); const n = 7; for (let i = 0; i < n; i++) a.add(at(box(w / n + 0.002, 0.17, 0.1, i % 2 ? C.paper : C.red, 0.015), (i + 0.5) * (w / n), -0.085, 0)); return G(box(0.36, 1.0, 0.36, C.dark, 0.05), tick(put(a, 0.05, 0.86, 0.22, 0, 1, 0, up), (m, t) => { m.rotation.z += 1.05 * hold(beat(t, 5.6, 1.2, 2.6), 0.28); })); };
export const frame = (w, h, c = C.wood, inner) => G(at(box(w, h, 0.14, c, 0.03), 0, 0, 0), at(box(w - 0.2, h - 0.2, 0.05, C.paper, 0.01), 0, 0.1, 0.06), inner && at(inner, 0, 0.12, 0.1));
export const landscape = (w, h, sky = C.sky, hill = C.green, sun = C.gold) => { const c = (x, r) => { const p = []; for (let i = 0; i <= 20; i++) { const u = x + (i / 20) * r * 2 - r; p.push([Math.max(-w / 2, Math.min(w / 2, u)), Math.max(0.005, Math.cos(((i / 20) * 2 - 1) * pi / 2) * r * 0.75)]); } return [[Math.max(-w / 2, x - r), 0], ...p, [Math.min(w / 2, x + r), 0]].reverse(); }; return G(at(box(w, h, 0.02, sky, 0.005), 0, 0, 0), tick(put(cyl(h * 0.15, 0.03, sun), w * 0.2, h * 0.7, 0.01, 0, 1, pi / 2), (m, t) => { m.position.x -= w * 0.36 * (0.5 - 0.5 * Math.cos(t * 0.6)); m.position.y -= h * 0.12 * S(t * 0.6) ** 2; }), at(shape(c(-w * 0.18, w * 0.36), 0.03, hill, 0), 0, 0, 0.03), at(shape(c(w * 0.22, w * 0.32), 0.03, '#6bb08d', 0), 0, 0, 0.06)); };
export const laptop = (screen) => G(box(2.0, 0.1, 1.25, C.steel, 0.05, { metalness: 0.3 }), at(box(1.7, 0.02, 0.62, C.dark, 0.01), 0, 0.1, -0.12), at(box(0.55, 0.02, 0.32, '#aeb8be', 0.01), 0, 0.1, 0.42), put(G(box(2.0, 1.3, 0.09, C.steel, 0.05, { metalness: 0.3 }), at(box(1.84, 1.14, 0.03, C.ink, 0.02), 0, 0.08, 0.04), screen && tick(at(G(screen), 0, 0.65, 0.07), (m, t) => { m.scale.multiplyScalar(1 + 0.07 * hump(beat(t, 2.6, 0.8, 0.6))); })), 0, 0.08, -0.62, 0, 1, -0.16));
export const cursor = (s = 1, c = C.paper) => { const p = [[0, 0], [0, -1], [0.24, -0.78], [0.4, -1.14], [0.58, -1.06], [0.42, -0.71], [0.72, -0.7]].reverse(); const g = G(shape(p, 0.2, c, 0.04)); g.scale.setScalar(s); return tick(G(g), (m, t) => { m.position.x -= 0.75 * (0.5 - 0.5 * Math.cos(t * 1.05)); m.position.y -= 0.3 * S(t * 1.05) ** 2; m.scale.multiplyScalar(1 - 0.2 * hump(beat(t, 2 * pi / 1.05, pi / 1.05 - 0.15, 0.4))); }); };
export const cloud = (c = C.paper, s = 1) => { const g = G(at(ball(0.5, c), 0, 0.1, 0), at(ball(0.38, c), -0.55, 0.05, 0), at(ball(0.42, c), 0.55, 0.05, 0.02), at(ball(0.3, c), 0.98, 0, 0), at(ball(0.28, c), -0.95, 0, 0), at(ball(0.36, c), 0.15, 0, 0.25)); g.scale.setScalar(s); return tick(G(g), (m, t) => { m.position.x += 0.13 * S(t * 0.8); m.position.y += 0.05 * S(t * 1.3); }); };
let gears = 0;
export const gear = (r = 0.5, c = C.steel, n = 10, d = 0.18) => { const p = []; for (let i = 0; i < n * 4; i++) { const a = (i / (n * 4)) * 2 * pi, q = i % 4 < 2 ? r : r * 0.8; p.push([Math.cos(a) * q, Math.sin(a) * q]); } const s = new T.Shape(p.map((x) => new T.Vector2(...x))); const h = new T.Path(); h.absarc(0, 0, r * 0.32, 0, 2 * pi, true); s.holes.push(h); const dir = gears++ % 2 ? -1 : 1; return tick(shape(s, d, c, 0.02), (m, t) => { m.rotation.z += (dir * t * 0.42) / r; }); };
export const gauge = (needle, c = C.paper) => { const g = G(); [[C.green, 0], [C.gold, 1], [C.red, 2]].forEach(([k, i]) => { const s = new T.Shape(); const a0 = pi - (i * pi) / 3 - 0.02, a1 = pi - ((i + 1) * pi) / 3 + 0.02; s.absarc(0, 0, 1.12, a0, a1, true); s.absarc(0, 0, 0.74, a1, a0, false); g.add(shape(s, 0.14, k, 0.015)); }); g.add(at(box(2.6, 0.16, 0.5, C.ink, 0.05), 0, -0.2, 0), tick(put(shape([[-0.07, 0], [0.07, 0], [0.015, 0.98], [-0.015, 0.98]], 0.06, C.ink, 0.01), 0, 0, 0.17, 0, 1, 0, pi / 2 - needle * pi), (m, t) => { m.rotation.z += 0.75 * S(t * 0.9) + 0.13 * S(t * 3.7); }), put(cyl(0.14, 0.22, C.ink), 0, 0, 0.05, 0, 1, pi / 2)); return at(G(g), 0, 0.2, 0); };
export const drop = (r = 0.5, c = C.blue) => tick(mesh(new T.LatheGeometry(Array.from({ length: 41 }, (_, i) => { const t = (i / 40) * pi; return new T.Vector2(Math.max(0, r * Math.sin(t) * Math.sin(t / 2) ** 1.6), r * 1.35 * (1 + Math.cos(t))); }).reverse(), 56), c, { roughness: 0.15 }), (m, t) => { const k = beat(t, 3.2, 0.7, 0.9), q = 1 + 0.1 * S(k * pi * 2); m.position.y += 0.35 * hump(k); m.scale.y *= q; m.scale.x /= q; m.scale.z /= q; });
export const bolt = (s = 1, c = C.gold) => { const g = G(shape([[0.1, 1], [-0.35, 0.42], [-0.05, 0.42], [-0.2, 0], [0.35, 0.62], [0.05, 0.62], [0.3, 1]], 0.2, c)); g.scale.setScalar(s); return tick(G(g), (m, t) => { const k = beat(t, 2.8, 0.6, 0.6); m.scale.multiplyScalar(1 + 0.16 * hump(k)); m.rotation.z += 0.1 * S(k * 22) * hump(k); m.rotation.y += 0.35 * S(t * 0.9); }); };
export const crate = (w, h, d, c, { open = false, lid } = {}) => { if (!open) return G(box(w, h, d, c, 0.04), at(box(w + 0.03, 0.09, d + 0.03, lid ?? C.ink, 0.02), 0, h * 0.72, 0)); const t = 0.07; return G(box(w, t, d, c, 0.02), at(box(w, h, t, c, 0.02), 0, 0, -d / 2 + t / 2), at(box(w, h, t, c, 0.02), 0, 0, d / 2 - t / 2), at(box(t, h, d, c, 0.02), -w / 2 + t / 2, 0, 0), at(box(t, h, d, c, 0.02), w / 2 - t / 2, 0, 0)); };
export const plug = (c = C.ink) => G(box(0.42, 0.34, 0.34, c, 0.08), at(box(0.05, 0.26, 0.05, C.gold, 0.01), -0.1, 0.33, 0), at(box(0.05, 0.26, 0.05, C.gold, 0.01), 0.1, 0.33, 0));
export const dumbbell = (c = C.ink) => tick(G(put(cyl(0.07, 1.3, C.steel), 0.65, 0.42, 0, 0, 1, 0, pi / 2), ...[-0.62, -0.46, 0.34, 0.5].map((x, i) => put(cyl(i % 3 ? 0.42 : 0.3, 0.13, c), x + 0.13, 0.42, 0, 0, 1, 0, pi / 2))), (m, t) => { m.position.y += 0.4 * hold(beat(t, 4, 0.8, 2.2), 0.4); });
export const stanchion = () => G(cyl(0.24, 0.07, C.gold), cyl(0.05, 1.05, C.gold), at(ball(0.09, C.gold), 0, 1.02, 0));
export const pencil = () => put(tick(G(cyl(0.075, 1.2, C.gold), at(cyl(0.077, 0.12, C.steel), 0, 1.2, 0), at(cyl(0.075, 0.12, C.pink), 0, 1.32, 0), at(mesh(new T.ConeGeometry(0.075, 0.2, 24).rotateX(pi), C.cream), 0, -0.1, 0), at(mesh(new T.ConeGeometry(0.03, 0.08, 16).rotateX(pi), C.ink), 0, -0.165, 0)), (m, t) => { const e = hold(beat(t, 4, 0.7, 2.4)); m.position.x += 0.1 * S(t * 9) * e; m.rotation.z += 0.05 * S(t * 9) * e; m.rotation.y += t * 0.4; }), 0, 0.2, 0);
export const cone = (r, h, c) => { const m = mesh(new T.ConeGeometry(r, h, 48), c); m.geometry.translate(0, h / 2, 0); return m; };

// Shapes drawn from the site's own outlines.
const fromSvg = (d, k, depth, c, flip = 1) => { const p = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths[0]; const g = new T.ExtrudeGeometry(SVGLoader.createShapes(p), { depth: depth / k, bevelEnabled: true, bevelSize: 0.012 / k, bevelThickness: 0.012 / k, bevelSegments: 2, curveSegments: 8 }); g.scale(k, k * flip, k); if (flip < 0) { const i = g.index; if (i) { for (let q = 0; q < i.count; q += 3) { const a = i.getX(q); i.setX(q, i.getX(q + 2)); i.setX(q + 2, a); } } else for (const n of ['position', 'normal', 'uv']) { const A = g.attributes[n], s = A.itemSize; for (let q = 0; q < A.count; q += 3) for (let e = 0; e < s; e++) { const a = A.array[q * s + e]; A.array[q * s + e] = A.array[(q + 2) * s + e]; A.array[(q + 2) * s + e] = a; } } g.computeVertexNormals(); } g.computeBoundingBox(); return g; };
export const letter = (name, h = 1, c = C.ink, depth = 0.22) => { const l = lib.LETTERS.find((x) => x.name === name); const g = fromSvg(l.d, h / l.box[3], depth, c); const b = g.boundingBox; g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -depth / 2); return G(tick(mesh(g, c), (m, t, i) => { m.rotation.y += 0.42 * S(t * (1 + (i % 4) * 0.12)); })); };
export const india = (w = 2.4, c = C.paper, depth = 0.2) => { const g = fromSvg(lib.INDIA.path, w / lib.INDIA.w, depth, c, -1); g.rotateX(-pi / 2); g.computeBoundingBox(); const b = g.boundingBox; g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); return mesh(g, c); };
export const globe = (r = 1, sea = C.sky, land = C.paper) => { const cv = document.createElement('canvas'); const W = lib.map; cv.width = W; cv.height = W / 2; const g = cv.getContext('2d'); g.fillStyle = sea; g.fillRect(0, 0, W, W / 2); g.fillStyle = land; for (const off of [-360, 0, 360]) for (const q of lib.LAND.rings) { let x = off * 5, y = 0; g.beginPath(); for (let i = 0; i < q.length; i += 2) { x += q[i]; y += q[i + 1]; g.lineTo((x / 5 + 180) * (W / 360), (90 - y / 5) * (W / 360)); } g.fill(); } const map = new T.CanvasTexture(cv); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8; const m = new T.Mesh(new T.SphereGeometry(r, 72, 48), new T.MeshStandardMaterial({ map, roughness: 0.5 })); m.castShadow = m.receiveShadow = true; return at(G(spin(m, 0.32)), 0, r, 0); };
export { G, at, mesh };

// --- Camera and light ------------------------------------------------------------
// Frames whatever was built: centres it and steps back until it fills the picture.
export function aim(set, aspect, view = {}) {
  const cam = new T.PerspectiveCamera(view.fov ?? 24, aspect, 0.5, 90), dir = new T.Vector3(...(view.dir ?? [0.46, 0.44, 1])).normalize();
  set.updateMatrixWorld(true);
  const bb = new T.Box3().setFromObject(set), mid = bb.getCenter(new T.Vector3()); cam.position.copy(mid).addScaledVector(dir, 10); cam.lookAt(mid); cam.updateMatrixWorld();
  const pts = []; set.traverse((o) => { if (!o.isMesh || o.userData.skip) return; const b = new T.Box3().setFromBufferAttribute(o.geometry.attributes.position); for (let i = 0; i < 8; i++) pts.push(new T.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld)); });
  let dist = 10; const look = mid.clone(), right = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), up = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
  for (let k = 0; k < 14; k++) { cam.position.copy(look).addScaledVector(dir, dist); cam.lookAt(look); cam.updateMatrixWorld(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of pts) { const q = p.clone().project(cam); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); } const half = Math.tan((cam.fov * pi) / 360) * dist; look.addScaledVector(right, ((x0 + x1) / 2) * half * cam.aspect).addScaledVector(up, ((y0 + y1) / 2 - (view.lift ?? 0)) * half); dist *= Math.max((x1 - x0) / 2 / (view.fill ?? 0.88), (y1 - y0) / 2 / (view.fill ?? 0.88) / 0.85) ** 0.8; }
  cam.position.copy(look).addScaledVector(dir, dist); cam.lookAt(look);
  return { cam, look, dir, dist, mid };
}

let renderer;
export async function shoot(build, { floor, w, h, n = 56, view = {} }) {
  renderer ??= new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(w, h, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
  const s = new T.Scene(); s.background = new T.Color(floor);
  const f = new T.Mesh(new T.PlaneGeometry(80, 80), new T.MeshStandardMaterial({ color: floor, roughness: 0.95 })); f.rotation.x = -pi / 2; f.receiveShadow = true; s.add(f);
  const { root: set } = stageSet(build); s.add(set);
  const { cam, mid, dist } = aim(set, w / h, view);
  const R = dist * 0.42;
  const light = (i, size) => { const l = new T.DirectionalLight(0xffffff, i); l.castShadow = true; l.shadow.mapSize.set(size, size); Object.assign(l.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 60 }); l.shadow.bias = -0.0003; l.shadow.normalBias = 0.004; l.target.position.copy(mid); s.add(l, l.target); return l; };
  const key = light(2.5, 2048), sky = light(1, 1024); key.color.set('#fff6e8'); sky.color.set('#f2f6ff'); s.add(new T.AmbientLight(0xffffff, 0.5));
  const gl = renderer.getContext(), buf = new Uint8Array(w * h * 4), sum = new Float32Array(w * h * 3), hal = (i, b) => { let x = 0, q = 1 / b; for (; i; i = Math.floor(i / b), q /= b) x += (i % b) * q; return x; };
  for (let i = 1; i <= n; i++) {
    const a = hal(i, 2) * 2 * pi, r = Math.sqrt(hal(i, 3)); key.position.copy(mid).add(new T.Vector3(-9 + Math.cos(a) * r * 2.6, 15, 9 + Math.sin(a) * r * 2.6));
    const b = hal(i, 5) * 2 * pi, z = Math.sqrt(1 - hal(i, 7) * 0.96), q = Math.sqrt(1 - z * z); sky.position.copy(mid).add(new T.Vector3(Math.cos(b) * q, z, Math.sin(b) * q).multiplyScalar(20)); sky.intensity = 1.0 / Math.max(z, 0.25);
    cam.setViewOffset(w, h, hal(i, 2) - 0.5, hal(i, 3) - 0.5, w, h); renderer.render(s, cam);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, buf); for (let p = 0, o = 0; p < buf.length; p += 4, o += 3) { sum[o] += buf[p]; sum[o + 1] += buf[p + 1]; sum[o + 2] += buf[p + 2]; }
  }
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), im = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = ((h - 1 - y) * w + x) * 3, p = (y * w + x) * 4; for (let k = 0; k < 3; k++) im.data[p + k] = sum[o + k] / n + (Math.random() - 0.5) * 1.6; im.data[p + 3] = 255; }
  g.putImageData(im, 0, 0); s.traverse((o) => { o.geometry?.dispose(); if (o.material?.map) { o.material.map.dispose(); o.material.dispose(); } o.shadow?.dispose?.(); });
  return cv;
}
