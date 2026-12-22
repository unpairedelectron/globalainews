// The 3D header of the Guides page: three sorting methods race on the same shuffled bars. Each one
// takes a single real step per tick (a comparison or a move), and both are counted.
import { BoxGeometry, Color, InstancedMesh, MeshLambertMaterial } from 'three';
import { startScene } from './scene-kit.js';

const N = 26;
const VIEWS = [
  { pos: [4.2, 14.2, 23.6], at: [0.1, 0.35, 0.35] },
  { pos: [-3.0, 8.4, 11.6], at: [-3.3, 0.3, 0.5] },
  { pos: [6.6, 8.2, 12.0], at: [4.7, 0.5, 0.4] },
  { pos: [3.0, 11.4, 17.6], at: [2.0, 0.3, 0.4] },
];
export const start = (canvas, opts) => startScene(canvas, { ...opts, views: VIEWS, build });

// Each method works on `a` in place and yields after every comparison ('c') or move ('m').
export const METHODS = {
  Selection: function* (a) {
    for (let i = 0; i < a.length - 1; i++) { let k = i; for (let j = i + 1; j < a.length; j++) { yield ['c', j, k]; if (a[j] < a[k]) k = j; } if (k !== i) { [a[i], a[k]] = [a[k], a[i]]; yield ['m', i, k]; yield ['m', k, i]; } }
  },
  Insertion: function* (a) {
    for (let i = 1; i < a.length; i++) { const v = a[i]; let j = i; while (j > 0) { yield ['c', j - 1, j]; if (a[j - 1] <= v) break; a[j] = a[j - 1]; a[j - 1] = v; yield ['m', j, j - 1]; j--; } }
  },
  Merge: function* (a) {
    for (let w = 1; w < a.length; w *= 2) for (let lo = 0; lo + w < a.length; lo += 2 * w) {
      const L = a.slice(lo, lo + w), R = a.slice(lo + w, lo + 2 * w); let i = 0, j = 0, k = lo;
      while (i < L.length || j < R.length) { if (i < L.length && j < R.length) yield ['c', lo + i, lo + w + j]; const left = j >= R.length || (i < L.length && L[i] <= R[j]); a[k] = left ? L[i++] : R[j++]; yield ['m', k, k]; k++; }
    }
  },
};

function build({ scene, mat, box, slab, sign, dummy, onCount }) {
  slab(17, 9.8, 0, 0.35);
  const ink = {}, W = 0.42, X0 = -7.75, Z = [-2.75, 0.25, 3.25];
  const lanes = Object.keys(METHODS).map((name, k) => {
    box(N * W + 0.4, 0.12, 1.5, mat('lane'), X0 + ((N - 1) * W) / 2, 0.06, Z[k], { edges: true });
    box(3.7, 1.36, 0.16, mat('paper'), 6.0, 0.86, Z[k], { edges: true }); box(3.9, 0.14, 0.7, mat('lane'), 6.0, 0.07, Z[k], { edges: true });
    const bars = new InstancedMesh(new BoxGeometry(W * 0.78, 1, 0.95), new MeshLambertMaterial(), N); bars.castShadow = bars.receiveShadow = true; bars.frustumCulled = false; scene.add(bars);
    return { name, k, bars, shown: new Float32Array(N), sign: sign(3.55, 1.28, 6.0, 0.86, Z[k] + 0.085, { px: 180, align: 'left' }) };
  });
  let rounds = 0, acc = 0, rest = 0;
  const shuffle = () => { const a = Array.from({ length: N }, (_, i) => i + 1); for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const deal = () => { const s = shuffle(); for (const l of lanes) { l.a = [...s]; l.run = METHODS[l.name](l.a); l.c = l.m = 0; l.done = false; l.hot = []; } rest = 0; };
  deal(); lanes.forEach((l) => l.shown.set(l.a));
  const tick = () => {
    for (const l of lanes) { if (l.done) continue; const s = l.run.next(); if (s.done) { l.done = true; l.hot = []; continue; } l[s.value[0]]++; l.hot = [s.value[1], s.value[2]]; l.kind = s.value[0]; }
    if (lanes.every((l) => l.done) && !rest) { rest = 3.2; onCount({ n: ++rounds }); }
  };
  for (let i = 0; i < 90; i++) tick();
  const low = new Color(), high = new Color(), cmp = new Color(), mov = new Color(), c = new Color();
  return {
    advance(dt) { if (rest) { rest -= dt; if (rest <= 0) deal(); return; } acc += dt; while (acc > 0.05) { acc -= 0.05; tick(); } },
    draw(dt) {
      const f = 1 - Math.exp(-dt * 16);
      for (const l of lanes) {
        for (let i = 0; i < N; i++) {
          l.shown[i] += (l.a[i] - l.shown[i]) * f; const h = 0.1 + l.shown[i] * 0.05; dummy.position.set(X0 + i * W, 0.12 + h / 2, Z[l.k]); dummy.scale.set(1, h, 1); dummy.updateMatrix(); l.bars.setMatrixAt(i, dummy.matrix);
          l.bars.setColorAt(i, l.hot.includes(i) ? (l.kind === 'm' ? mov : cmp) : c.copy(low).lerp(high, l.shown[i] / N));
        }
        l.bars.instanceMatrix.needsUpdate = l.bars.instanceColor.needsUpdate = true;
        l.sign.set([{ text: `${l.name} sort${l.done ? ': done' : ''}`, size: 0.33, color: l.done ? ink.go : ink.main }, { text: `${l.c} checks`, size: 0.3, weight: 500, color: ink.soft }, { text: `${l.m} moves`, size: 0.3, weight: 500, color: ink.soft }]);
      }
      dummy.scale.setScalar(1);
    },
    theme(dark) {
      Object.assign(ink, dark ? { main: '#f1ece2', soft: '#cfcbc1', go: '#8fd6b8' } : { main: '#202321', soft: '#4d4b46', go: '#1d6650' });
      low.set(dark ? '#4b5665' : '#d3dbe4'); high.set(dark ? '#a9b8cc' : '#46566b'); cmp.set(dark ? '#f3c97c' : '#e0a02e'); mov.set(dark ? '#f08a6a' : '#cf4b2a');
      return dark ? { floor: '#2a2e34', lane: '#3b434e', paper: '#3d434b' } : { floor: '#f3f1eb', lane: '#cdd5dd', paper: '#fffdf8' };
    },
  };
}
