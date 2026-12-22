// The 3D header of the Policy page: a road with one gate per rule date (data.gates, oldest first).
// Whether a gate is open, the days left and how far the figures walk come from today's date.
import { ConeGeometry, CylinderGeometry, Group, Mesh, MeshLambertMaterial, SphereGeometry } from 'three';
import { startScene } from './scene-kit.js';

const GAP = 2.25, X = (i) => -6.9 + i * GAP;
const zoom = (i) => ({ pos: [X(i) + 2.6, 4.0, 10.6], at: [X(i) + 0.2, 1.05, 0.2] });
const VIEWS = [{ pos: [4.6, 10.4, 26.4], at: [0.15, 0.95, 0.4] }, zoom(3), zoom(4), zoom(5.4)];
export const start = (canvas, opts) => startScene(canvas, { ...opts, views: VIEWS, build });

function build({ scene, mat, box, slab, sign, data }) {
  slab(17.4, 8.6, 0, 0.5);
  const ink = {}, DAY = 864e5, days = (d) => Math.ceil((Date.parse(`${d}T00:00:00Z`) - Date.now()) / DAY);
  const gates = data.gates, next = gates.findIndex((g) => days(g.date) > 0), open = next < 0 ? gates.length : next;
  box(17.4, 0.05, 1.9, mat('road'), 0, 0.03, 0.3, { cast: false });
  for (let x = -8.2; x < 8.5; x += 0.9) box(0.45, 0.02, 0.07, mat('dash'), x, 0.065, 0.3, { cast: false });

  const date = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const made = gates.map((g, i) => {
    const x = X(i), key = g.place.toLowerCase();
    // The arch faces the reader; the walkers pass under its beam from left to right.
    box(0.34, 2.1, 0.34, mat(key), x, 1.05, -0.95, { edges: true }); box(0.34, 0.5, 0.34, mat(key), x, 0.25, 1.55, { edges: true });
    box(2.0, 1.12, 0.16, mat('paper'), x, 2.62, -0.95, { edges: true }); box(2.0, 0.16, 0.2, mat(key), x, 3.24, -0.95, { edges: true });
    const arm = new Group(); arm.position.set(x, 1.0, -0.72); scene.add(arm);
    for (let k = 0; k < 6; k++) box(0.1, 0.13, 0.38, mat(k % 2 ? 'paper' : 'bar'), 0, 0, 0.19 + k * 0.38, { parent: arm });
    const plate = sign(1.92, 1.04, x, 2.62, -0.86, { px: 210 });
    return { g, i, arm, plate, open: i < open };
  });

  // Figures walk along the road, pass every open gate and gather at the first closed one.
  const stop = X(open) - 0.55, shapes = [new CylinderGeometry(0.1, 0.22, 0.56, 20), new SphereGeometry(0.15, 18, 14), new ConeGeometry(0.15, 0.13, 20)];
  const tones = [new MeshLambertMaterial(), new MeshLambertMaterial(), new MeshLambertMaterial()];
  const people = Array.from({ length: 13 }, (_, i) => {
    const p = new Group(); [0.33, 0.74, 0.6].forEach((y, k) => { const m = new Mesh(shapes[k], tones[i % 3]); m.position.y = y; m.castShadow = true; p.add(m); }); scene.add(p);
    return { p, x: -8.4 + i * 0.86, z: 0.3 + (((i * 7) % 5) - 2) * 0.27, v: 0.42 + ((i * 3) % 4) * 0.05, wait: 0 };
  });
  const lane = open >= gates.length ? 9 : stop;
  const walk = (dt) => {
    const order = [...people].sort((a, b) => b.x - a.x);
    order.forEach((q, k) => {
      const end = lane - (k % 3) * 0.12 - Math.floor(k / 3) * 0.5;
      if (q.x < end) { q.x = Math.min(end, q.x + q.v * dt); q.go = true; } else { q.go = false; q.wait += dt; }
      if (k === 0 && q.wait > 7) { q.x = -8.5; q.wait = 0; }
    });
  };
  for (let i = 0; i < 500; i++) walk(0.05);
  let t = 0;
  return {
    advance(dt) { t += dt; walk(dt); },
    draw() {
      for (const q of people) {
        const fade = Math.min(1, Math.max(0.01, (q.x + 8.4) * 1.6)); q.p.scale.setScalar(fade); q.p.position.set(q.x, 0.05 + (q.go ? Math.abs(Math.sin(t * 7 + q.z * 9)) * 0.05 : 0), q.z); q.p.rotation.z = q.go ? -0.05 : 0;
      }
      for (const m of made) {
        m.arm.rotation.x = m.open ? -1.4 : 0; m.arm.scale.z = m.open ? 0.5 : 1; // short when raised, so it stays under the sign
        const d = days(m.g.date);
        m.plate.set([{ text: `${m.g.place}: ${m.g.name}`, size: 0.23, color: ink.main }, { text: date(m.g.date), size: 0.21, weight: 500, color: ink.soft }, { text: m.open ? 'In force' : `${d.toLocaleString('en-IN')} days left`, size: 0.24, color: m.open ? ink.go : ink.stop }]);
      }
    },
    theme(dark) {
      Object.assign(ink, dark ? { main: '#f1ece2', soft: '#c2bfb6', go: '#8fd6b8', stop: '#f3b27c' } : { main: '#202321', soft: '#5d5a53', go: '#1d6650', stop: '#a3480c' });
      [['#46566b', '#8fa9c9'], ['#b8804a', '#d9b566'], ['#7f8f88', '#a9b5ae']].forEach((c, i) => tones[i].color.set(c[+dark]));
      return dark ? { floor: '#262c38', road: '#1b2029', dash: '#8b93a3', paper: '#39404d', bar: '#e0685d', eu: '#5f7fc4', india: '#d08a4a', us: '#8b98a8' }
        : { floor: '#f2f2ee', road: '#4a505c', dash: '#d8d8d2', paper: '#fffdf8', bar: '#c2333a', eu: '#27478c', india: '#c25a0a', us: '#6c7886' };
    },
  };
}
