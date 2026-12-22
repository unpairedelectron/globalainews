// The 3D header of the AI Models page: a real, very small language model writing as you watch.
// Three words go in on the left, become numbers, pass through two layers, and come out as odds
// for the next word. Every bar is a live value from src/data/tiny-model.json (made by
// scripts/train-tiny-model.py); nothing here is scripted. The model is feed-forward, not a transformer.
import { BoxGeometry, BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, InstancedMesh, LineBasicMaterial, LineSegments, MeshLambertMaterial, SphereGeometry } from 'three';
import M from '../data/tiny-model.json';
import { startScene } from './scene-kit.js';

const VIEWS = [
  { pos: [6.0, 14.8, 24.4], at: [0.0, 0.4, 0.95] },
  { pos: [-3.6, 6.2, 9.6], at: [-5.05, 0.5, 0.15] },
  { pos: [2.2, 6.9, 10.4], at: [0.1, 0.45, 0.1] },
  { pos: [7.0, 4.4, 10.2], at: [5.15, 1.05, 0.2] },
];
export const start = (canvas, opts) => startScene(canvas, { ...opts, views: VIEWS, build });

const mul = (x, W, b) => b.map((bj, j) => x.reduce((s, xi, i) => s + xi * W[i][j], bj));
export function forward(ctx) {
  const e = ctx.flatMap((w) => M.E[w]);
  const h1 = mul(e, M.W1, M.b1).map(Math.tanh), h2 = mul(h1, M.W2, M.b2).map(Math.tanh);
  const z = mul(h2, M.W3, M.b3), top = Math.max(...z), q = z.map((s) => Math.exp(s - top)), sum = q.reduce((a, b) => a + b, 0);
  return { e, h1, h2, p: q.map((s) => s / sum) };
}

function build({ scene, mat, box, slab, sign, dummy, onCount }) {
  slab(16.4, 8.6, 0, 0.9);
  const ink = { main: '#202321', soft: '#6b675f', sec: '#7a2f5c' };

  // Boards and the position of every value on them.
  const board = (x, w, d) => { box(w, 0.2, d, mat('board'), x, 0.1, -0.2, { edges: true }); box(w - 0.24, 0.05, d - 0.24, mat('inlay'), x, 0.215, -0.2, { cast: false }); };
  board(-5.35, 4.6, 3.9); board(-1.45, 2.5, 3.9); board(1.6, 2.5, 3.9); board(5.35, 4.3, 3.9);
  const BASE = 0.24;
  const at = {
    e: Array.from({ length: 24 }, (_, i) => [-5.35 + (i % 8) * 0.3, -1.45 + Math.floor(i / 8) * 1.25]),
    h1: Array.from({ length: 24 }, (_, i) => [-2.23 + (i % 4) * 0.52, -1.75 + Math.floor(i / 4) * 0.62]),
    h2: Array.from({ length: 24 }, (_, i) => [0.82 + (i % 4) * 0.52, -1.75 + Math.floor(i / 4) * 0.62]),
  };
  const spots = [...at.e.map((p) => [...p, 0.2]), ...at.h1.map((p) => [...p, 0.36]), ...at.h2.map((p) => [...p, 0.36])];
  const bars = new InstancedMesh(new BoxGeometry(1, 1, 1), new MeshLambertMaterial(), spots.length);
  bars.castShadow = bars.receiveShadow = true; bars.frustumCulled = false; scene.add(bars);

  const tablets = [0, 1, 2].map((i) => {
    const z = -1.45 + i * 1.25; box(1.62, 0.74, 0.14, mat('paper'), -6.6, 0.61, z, { edges: true });
    return sign(1.56, 0.66, -6.6, 0.61, z + 0.075, { font: 'serif' });
  });
  // The five likeliest next words.
  const odds = [0, 1, 2, 3, 4].map((i) => {
    const x = 3.72 + i * 0.815;
    box(0.72, 0.78, 0.12, mat('paper'), x, 0.63, 1.12, { edges: true });
    const bar = box(0.5, 1, 0.5, new MeshLambertMaterial(), x, 1, -0.35, { edges: true });
    return { bar, sign: sign(0.7, 0.74, x, 0.63, 1.185, { font: 'serif', px: 220 }), h: 0 };
  });
  // What it has written so far.
  box(8.6, 0.95, 0.16, mat('paper'), -2.3, 0.55, 3.9, { edges: true }); box(9, 0.1, 0.7, mat('board'), -2.3, 0.05, 3.9, { edges: true });
  const line = sign(8.3, 0.85, -2.3, 0.55, 3.985, { font: 'serif', align: 'left', px: 130 });

  // The strongest links between one layer and the next, redrawn for every word.
  const LINKS = 46, SEG = 10, groups = 3, verts = groups * LINKS * SEG * 2;
  const geo = new BufferGeometry();
  const posA = new BufferAttribute(new Float32Array(verts * 3), 3).setUsage(DynamicDrawUsage), colA = new BufferAttribute(new Float32Array(verts * 3), 3).setUsage(DynamicDrawUsage);
  geo.setAttribute('position', posA); geo.setAttribute('color', colA);
  const links = new LineSegments(geo, new LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.6 })); links.frustumCulled = false; scene.add(links);
  const dots = new InstancedMesh(new SphereGeometry(0.06, 10, 8), mat('pulse'), groups * LINKS); dots.frustumCulled = false; scene.add(dots);
  const paths = [];
  const arc = (l, s, out) => { out[0] = l.a[0] + (l.b[0] - l.a[0]) * s; out[1] = l.ya + (l.yb - l.ya) * s + Math.sin(Math.PI * s) * l.lift; out[2] = l.a[1] + (l.b[1] - l.a[1]) * s; return out; };

  const pos = new Color(), neg = new Color(), base = new Color(), hot = new Color(), c = new Color();
  let ctx = [0, 0, 0], words = [], out = null, top = [], pick = 0, clock = 0, count = 0;
  const shown = new Float32Array(spots.length), goal = new Float32Array(spots.length);
  const height = (x) => 0.06 + Math.min(1.1, Math.abs(x)) * 0.62;
  const CYCLE = 4.2;

  const think = () => {
    out = forward(ctx);
    [...out.e.map((x) => x / 2.2), ...out.h1, ...out.h2].forEach((x, i) => { goal[i] = x; });
    const order = out.p.map((p, i) => [p, i]).sort((a, b) => b[0] - a[0]);
    top = order.slice(0, 5);
    // Draw the next word from the five likeliest, in proportion to their odds.
    let r = Math.random() * top.reduce((s, [p]) => s + p, 0); pick = 0;
    while (pick < 4 && (r -= top[pick][0]) > 0) pick++;
    paths.length = 0;
    const strongest = (from, W, A, B, lift) => {
      const all = []; from.forEach((x, i) => W[i].forEach((w, j) => all.push([Math.abs(x * w), i, j, x * w])));
      all.sort((p, q) => q[0] - p[0]).slice(0, LINKS).forEach(([, i, j, s]) => paths.push({ a: A[i], b: B(j), s, lift, ya: 0.35, yb: 0.35, off: Math.random() * 0.4 }));
    };
    strongest(out.e, M.W1, at.e, (j) => at.h1[j], 0.95); strongest(out.h1, M.W2, at.h1, (j) => at.h2[j], 0.95);
    const W3 = M.W3.map((row) => top.map(([, w]) => row[w]));
    strongest(out.h2, W3, at.h2, (j) => [odds[j].bar.position.x, -0.35], 1.3);
  };
  const say = () => {
    tablets.forEach((s, i) => s.set([{ text: ctx[i] ? M.vocab[ctx[i]] : '·', size: 0.42, color: ink.main }]));
    line.set([{ text: words.length ? words.join(' ') + ' …' : '…', size: 0.52, color: ink.main }]);
  };
  const setOdds = (known) => odds.forEach((o, i) => {
    const [p, w] = top[i]; const name = w ? M.vocab[w] : '(end)';
    o.sign.set(known ? [{ text: name, size: 0.23, color: ink.main }, { text: p < 0.005 ? '<1%' : `${Math.round(p * 100)}%`, size: 0.2, color: clock > 1.9 && i === pick ? ink.sec : ink.soft }] : []);
  });
  think(); say();
  for (const w of ['the', 'small', 'bird']) { ctx = [...ctx.slice(1), M.vocab.indexOf(w)]; words.push(w); }
  think(); clock = 1.8;

  const v3 = [0, 0, 0];
  return {
    advance(dt) {
      clock += dt;
      if (clock < CYCLE) return;
      clock -= CYCLE;
      const w = top[pick][1];
      if (w && words.length < 12) { words.push(M.vocab[w]); ctx = [...ctx.slice(1), w]; count++; onCount({ n: count }); }
      else { words = []; ctx = [0, 0, 0]; }
      think();
    },
    draw(dt) {
      const f = 1 - Math.exp(-dt * 9);
      // The signal reaches each stage in turn: words, first layer, second layer, odds.
      const lit = [clock > 0.05, clock > 0.5, clock > 0.95, clock > 1.35];
      spots.forEach(([x, z, w], i) => {
        const stage = i < 24 ? 0 : i < 48 ? 1 : 2, g = lit[stage] ? goal[i] : shown[i] * 0.985;
        shown[i] += (g - shown[i]) * f; const h = height(shown[i]);
        dummy.position.set(x, BASE + h / 2, z); dummy.scale.set(w, h, w); dummy.updateMatrix(); bars.setMatrixAt(i, dummy.matrix);
        const near = Math.max(0, 1 - Math.abs(clock - [0.15, 0.6, 1.05][stage]) * 3.5);
        bars.setColorAt(i, c.copy(base).lerp(shown[i] > 0 ? pos : neg, 0.25 + 0.75 * Math.min(1, Math.abs(shown[i]))).lerp(hot, near * 0.6));
      });
      dummy.scale.setScalar(1); bars.instanceMatrix.needsUpdate = true; bars.instanceColor.needsUpdate = true;
      odds.forEach((o, i) => {
        o.h += ((lit[3] ? top[i][0] : 0) - o.h) * f; const h = 0.05 + o.h * 2.3;
        o.bar.scale.y = h; o.bar.position.y = BASE + h / 2; o.bar.material.color.copy(base).lerp(pos, 0.45);
        if (clock > 1.9 && i === pick) o.bar.material.color.copy(hot);
      });
      setOdds(lit[3]); say();
      let n = 0;
      paths.forEach((l, i) => {
        const g = Math.floor(i / LINKS), t0 = [0.1, 0.55, 1.0][g], s = (clock - t0 - l.off * 0.35) / 0.5;
        const glow = Math.max(0.12, Math.min(1, 1.6 - Math.abs(s - 0.5) * 0.9)) * (s > 0 ? 1 : 0.15);
        c.copy(base).lerp(l.s > 0 ? pos : neg, glow);
        for (let k = 0; k < SEG; k++) for (const q of [k, k + 1]) { arc(l, q / SEG, v3); posA.setXYZ(n, ...v3); colA.setXYZ(n++, c.r, c.g, c.b); }
        const on = s > 0 && s < 1; arc(l, Math.min(1, Math.max(0, s)), v3);
        dummy.position.set(...v3); dummy.scale.setScalar(on ? 1 : 0); dummy.updateMatrix(); dots.setMatrixAt(i, dummy.matrix);
      });
      dummy.scale.setScalar(1); posA.needsUpdate = colA.needsUpdate = true; dots.instanceMatrix.needsUpdate = true;
    },
    theme(dark) {
      Object.assign(ink, dark ? { main: '#f1ece2', soft: '#c2bfb6', sec: '#f3b27c' } : { main: '#202321', soft: '#5d5a53', sec: '#a34c12' });
      pos.set(dark ? '#d59abf' : '#7a2f5c'); neg.set(dark ? '#8fa9c9' : '#4b6a8f'); base.set(dark ? '#4a4048' : '#ddccd5'); hot.set(dark ? '#f3b27c' : '#e08a45');
      return dark
        ? { floor: '#302b31', board: '#6b3b58', inlay: '#221d22', paper: '#3d363c', pulse: '#f3b27c' }
        : { floor: '#f5efe8', board: '#7a2f5c', inlay: '#efe6e8', paper: '#fffdf8', pulse: '#e08a45' };
    },
  };
}
