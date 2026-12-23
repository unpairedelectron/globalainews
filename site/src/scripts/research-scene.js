// The 3D header of the Research page: a Galton board. Every ball makes ROWS real random choices, left
// or right; the bars are the count in each bin and the dark markers are what probability predicts.
import { Color, CylinderGeometry, InstancedMesh, MeshLambertMaterial, SphereGeometry, BoxGeometry, Mesh } from 'three';
import { startScene } from './scene-kit.js';

const ROWS = 10, BINS = ROWS + 1, P = 0.62, TOP = 7.3, DROP = 0.4, BIN = 2.5;
const VIEWS = [
  { pos: [5.2, 7.4, 23.8], at: [0, 4.0, 0] },
  { pos: [2.4, 7.4, 9.8], at: [0, 5.4, 0] },
  { pos: [3.0, 3.2, 11.2], at: [0, 1.7, 0.2] },
  { pos: [-6.4, 6.2, 22.2], at: [0, 3.95, 0] },
];
export const start = (canvas, opts) => startScene(canvas, { ...opts, views: VIEWS, build });
const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };
export const EXPECTED = Array.from({ length: BINS }, (_, k) => choose(ROWS, k) / 2 ** ROWS);

function build({ scene, mat, box, slab, sign, dummy, onCount }) {
  slab(12.4, 6.2, 0, 0.5);
  const ink = {}, X = (k) => (k - ROWS / 2) * P, pegY = (r) => TOP - 0.6 - r * DROP;
  box(8.6, 7.9, 0.22, mat('board'), 0, 4.15, -0.42, { edges: true }); box(9.0, 0.3, 1.5, mat('frame'), 0, 0.15, 0, { edges: true });
  for (const s of [-1, 1]) box(0.26, 8.1, 0.9, mat('frame'), s * 4.36, 4.2, 0, { edges: true });
  for (let k = 0; k <= BINS; k++) box(0.05, BIN, 0.62, mat('rail'), X(k - 0.5), 0.3 + BIN / 2, 0, { cast: false });
  const pegs = new InstancedMesh(new CylinderGeometry(0.055, 0.055, 0.6, 12), mat('peg'), (ROWS * (ROWS + 1)) / 2); pegs.castShadow = true; pegs.frustumCulled = false; scene.add(pegs);
  let n = 0; for (let r = 0; r < ROWS; r++) for (let k = 0; k <= r; k++) { dummy.position.set((k - r / 2) * P, pegY(r), -0.02); dummy.rotation.x = Math.PI / 2; dummy.updateMatrix(); pegs.setMatrixAt(n++, dummy.matrix); } dummy.rotation.x = 0;
  const hopper = new Mesh(new CylinderGeometry(0.55, 0.16, 0.5, 4, 1), mat('frame')); hopper.rotation.y = Math.PI / 4; hopper.position.set(0, TOP + 0.25, 0); hopper.castShadow = true; scene.add(hopper);
  const piles = new InstancedMesh(new BoxGeometry(P * 0.8, 1, 0.5), new MeshLambertMaterial(), BINS); piles.castShadow = piles.receiveShadow = true; piles.frustumCulled = false; scene.add(piles);
  const marks = new InstancedMesh(new BoxGeometry(P * 0.92, 0.06, 0.66), mat('mark'), BINS); marks.frustumCulled = false; scene.add(marks);
  const M = 26, balls = new InstancedMesh(new SphereGeometry(0.135, 20, 14), mat('ball'), M); balls.castShadow = true; balls.frustumCulled = false; scene.add(balls);
  const board = sign(3.0, 0.5, 0, 8.5, 0.1, { px: 200 });

  const bins = new Float32Array(BINS), shown = new Float32Array(BINS); let total = 0, spawn = 0;
  const live = Array.from({ length: M }, () => ({ on: false }));
  const drop = () => { const b = live.find((q) => !q.on); if (!b) return; let x = 0; b.path = Array.from({ length: ROWS }, () => (x += Math.random() < 0.5 ? -0.5 : 0.5)); Object.assign(b, { on: true, t: 0 }); };
  const HOP = 0.19;
  const land = (b) => { b.on = false; bins[b.path.at(-1) + ROWS / 2]++; total++; onCount({ n: total }); };
  const advance = (dt) => { spawn -= dt; if (spawn <= 0) { drop(); spawn = 0.16; } for (const b of live) if (b.on) { b.t += dt; if (b.t > (ROWS + 1) * HOP + 0.42) land(b); } };
  for (let i = 0; i < 1500; i++) advance(0.05);
  const scale = () => (BIN * 0.86) / Math.max(12, total * EXPECTED[ROWS / 2] * 1.12), low = new Color(), high = new Color(), c = new Color();
  return {
    advance,
    draw(dt) {
      const f = 1 - Math.exp(-dt * 7), s = scale();
      for (let k = 0; k < BINS; k++) {
        shown[k] += (bins[k] * s - shown[k]) * (shown[k] ? f : 1); const h = Math.max(0.02, shown[k]);
        dummy.position.set(X(k), 0.3 + h / 2, 0); dummy.scale.set(1, h, 1); dummy.updateMatrix(); piles.setMatrixAt(k, dummy.matrix); piles.setColorAt(k, c.copy(low).lerp(high, Math.min(1, h / BIN)));
        dummy.scale.setScalar(1); dummy.position.set(X(k), 0.3 + total * EXPECTED[k] * s, 0); dummy.updateMatrix(); marks.setMatrixAt(k, dummy.matrix);
      }
      live.forEach((b, i) => {
        let x = 0, y = 0, on = b.on;
        if (on) {
          const r = Math.floor(b.t / HOP), u = (b.t % HOP) / HOP, xs = [0, 0, ...b.path];
          if (r <= ROWS) { x = (xs[r] + (xs[r + 1] - xs[r]) * u) * P; const y0 = r === 0 ? TOP + 0.3 : pegY(r - 1) + 0.19; const y1 = pegY(Math.min(r, ROWS)) + 0.19; y = y0 + (y1 - y0) * u * u + Math.sin(u * Math.PI) * (r ? 0.07 : 0); }
          else { x = b.path.at(-1) * P; const u2 = (b.t - (ROWS + 1) * HOP) / 0.42, y0 = pegY(ROWS) + 0.19; y = y0 + (0.42 + shown[b.path.at(-1) + ROWS / 2] - y0) * u2 * u2; }
        }
        dummy.position.set(x, y, 0.02); dummy.scale.setScalar(on ? 1 : 0); dummy.updateMatrix(); balls.setMatrixAt(i, dummy.matrix);
      });
      dummy.scale.setScalar(1);
      for (const m of [piles, marks, balls]) m.instanceMatrix.needsUpdate = true; piles.instanceColor.needsUpdate = true;
      board.set([{ text: `${total.toLocaleString('en-IN')} balls`, size: 0.36, color: ink.main }]);
    },
    theme(dark, page) {
      Object.assign(ink, { main: page ? '#f1ece2' : '#202321' });
      low.set(dark ? '#6b7345' : '#c9d19a'); high.set(dark ? '#b9c47a' : '#6d7a22');
      return dark ? { floor: '#2b2e24', board: '#3a3f30', frame: '#6b5a40', rail: '#8b9170', peg: '#d8d2c7', mark: '#fff6df', ball: '#f0a25c' }
        : { floor: '#f4f2e6', board: '#fffdf6', frame: '#b08d5c', rail: '#b9bf98', peg: '#4d5240', mark: '#202321', ball: '#d9652b' };
    },
  };
}
