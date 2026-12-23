// The 3D header of the India page: the map (boundary as depicted by the Government of India, see
// src/data/india-map.ts) beside GPU counts, the price of a GPU hour, and token counts, all to scale.
import { BoxGeometry, Color, CylinderGeometry, ExtrudeGeometry, InstancedMesh, LineSegments, EdgesGeometry, Mesh, MeshLambertMaterial, RingGeometry, MeshBasicMaterial, Shape, SphereGeometry } from 'three';
import { startScene } from './scene-kit.js';

const VIEWS = [
  { pos: [4.4, 14.4, 25.2], at: [0.2, 0.2, 0.35] },
  { pos: [5.9, 7.0, 6.6], at: [5.0, 0.7, -2.7] },
  { pos: [6.0, 5.0, 10.4], at: [4.7, 0.75, 1.0] },
  { pos: [5.0, 7.4, 13.8], at: [4.75, 0.1, 3.1] },
];
export const start = (canvas, opts) => startScene(canvas, { ...opts, views: VIEWS, build });

function build({ scene, mat, box, slab, sign, line, dummy, data }) {
  slab(17, 10.6, 0, 0.3);
  const ink = {}, K = 0.0268, X0 = -8.0, Z0 = -4.6;

  // Map
  const shapes = data.path.split('M').filter(Boolean).map((r) => {
    const pts = r.replace('Z', '').split('L').map((p) => p.trim().split(/[ ,]+/).map(Number)); const s = new Shape();
    pts.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x * K, -y * K)); return s;
  });
  const geo = new ExtrudeGeometry(shapes, { depth: 0.34, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
  const country = new Mesh(geo, mat('land')); country.position.set(X0, 0, Z0); country.castShadow = country.receiveShadow = true; scene.add(country);
  country.add(new LineSegments(new EdgesGeometry(geo, 40), line));
  const rings = data.cities.map((c) => {
    const x = X0 + c.x * K, z = Z0 + c.y * K, h = 0.35 + c.n * 0.34;
    const stem = new Mesh(new CylinderGeometry(0.045, 0.045, h, 10), mat('stem')); stem.position.set(x, 0.34 + h / 2, z); stem.castShadow = true;
    const head = new Mesh(new SphereGeometry(0.19, 22, 16), mat('pin')); head.position.set(x, 0.34 + h, z); head.castShadow = true;
    const ring = new Mesh(new RingGeometry(0.9, 1, 40), new MeshBasicMaterial({ transparent: true, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.355, z);
    scene.add(stem, head, ring); return ring;
  });

  // GPUs: one block is 1,000. They are set down one at a time.
  const S = 0.3, stacks = data.gpus.map((g, i) => ({ x: 2.6 + i * 2.35, n: Math.round(g.n / 1000), g }));
  const total = stacks.reduce((s, k) => s + k.n, 0), cubes = new InstancedMesh(new BoxGeometry(S * 0.92, S * 0.92, S * 0.92), new MeshLambertMaterial(), total);
  cubes.castShadow = cubes.receiveShadow = true; cubes.frustumCulled = false; scene.add(cubes);
  stacks.forEach((k) => {
    box(1.75, 0.08, 1.35, mat('pad'), k.x, 0.04, -3.1, { edges: true });
    k.sign = sign(2.1, 0.66, k.x, 0.2, -1.98, { px: 190, floor: true });
  });
  // Prices: one coin is Rs 50.
  const coins = data.prices.map((p, i) => {
    const x = 3.4 + i * 2.5; box(1.3, 0.08, 1.3, mat('pad'), x, 0.04, 0.55, { edges: true });
    const n = Math.max(1, Math.round(p / 50)), pile = Array.from({ length: n }, (_, j) => { const c = new Mesh(new CylinderGeometry(0.42, 0.42, 0.092, 36), mat(j % 2 ? 'coin' : 'coin2')); c.position.set(x + Math.sin(j * 2.4) * 0.035, 0.13 + j * 0.098, 0.55); c.castShadow = c.receiveShadow = true; scene.add(c); return c; });
    return { pile, p, sign: sign(1.5, 0.42, x, 0.14, 1.48, { px: 200, floor: true }) };
  });
  // Tokens: one tile each, read from left to right.
  const T = 0.128, tiles = new InstancedMesh(new BoxGeometry(T * 0.8, 0.16, 0.42), new MeshLambertMaterial(), data.tokens.reduce((s, r) => s + r[1], 0));
  tiles.castShadow = true; tiles.frustumCulled = false; scene.add(tiles);
  box(7, 0.06, 2.2, mat('pad'), 4.75, 0.03, 3.7, { edges: true });
  const names = data.tokens.map(([, ], i) => { const s = sign(1.6, 0.44, 2.18, 0.075, 2.98 + i * 0.66, { px: 200 }); s.mesh.rotation.x = -Math.PI / 2; return s; });

  const near = new Color(), far = new Color(), c = new Color(); let t = 20, picked = 0;
  return {
    step(n) { picked = n; if (n) t = 0; },
    advance(dt) { t += dt; },
    draw(dt, clock) {
      rings.forEach((r, i) => { const p = (clock * 0.45 + i * 0.21) % 1; r.scale.setScalar(0.12 + p * 0.5); r.material.opacity = (1 - p) * 0.75; });
      let i = 0;
      const drop = (delay) => { const s = Math.min(1, Math.max(0, (t - delay) / 0.45)); return s * s * (3 - 2 * s); };
      stacks.forEach((k) => {
        for (let j = 0; j < k.n; j++, i++) {
          const s = picked === 1 ? drop(0.7 + j * 0.05) : 1, layer = Math.floor(j / 15), q = j % 15;
          dummy.position.set(k.x + ((q % 5) - 2) * S, 0.08 + S / 2 + layer * S + (1 - s) * 2.2, -3.1 + (Math.floor(q / 5) - 1) * S); dummy.scale.setScalar(Math.max(0.001, s)); dummy.updateMatrix(); cubes.setMatrixAt(i, dummy.matrix);
          cubes.setColorAt(i, c.copy(far).lerp(near, 0.55 + 0.45 * ((layer + q) % 2)));
        }
        k.sign.set([{ text: `${k.g.n.toLocaleString('en-IN')}${k.g.plus ? '+' : ''}`, size: 0.3, color: ink.main }, { text: k.g.name, size: 0.2, weight: 500, color: ink.soft }]);
      });
      cubes.instanceMatrix.needsUpdate = cubes.instanceColor.needsUpdate = true;
      coins.forEach((p) => { p.pile.forEach((m, j) => { const s = picked === 2 ? drop(0.6 + j * 0.1) : 1; m.visible = s > 0 && !(picked === 1 && t > 0.8 && j > 3); // out of the way of the GPU view
        m.position.y = 0.13 + j * 0.098 + (1 - s) * 1.5; }); p.sign.set([{ text: `₹${p.p}`, size: 0.36, color: ink.main }]); });
      let k = 0; const read = picked === 3 ? (t - 0.8) * 9 : (clock * 9) % 60;
      data.tokens.forEach(([name, n], r) => {
        for (let j = 0; j < n; j++, k++) { const on = Math.max(0, 1 - Math.abs(read - j) * 0.6); dummy.position.set(3.15 + j * T, 0.14 + on * 0.14, 2.98 + r * 0.66); dummy.scale.setScalar(1); dummy.updateMatrix(); tiles.setMatrixAt(k, dummy.matrix); tiles.setColorAt(k, c.copy(far).lerp(near, picked === 3 ? (read >= j ? 0.9 : 0.15) : 0.45 + on * 0.55)); }
        names[r].set([{ text: `${name} ${n}`, size: 0.27, color: ink.main }]);
      });
      tiles.instanceMatrix.needsUpdate = tiles.instanceColor.needsUpdate = true;
    },
    theme(dark) {
      Object.assign(ink, dark ? { main: '#f1ece2', soft: '#c2bfb6' } : { main: '#202321', soft: '#5d5a53' });
      near.set(dark ? '#f0a25c' : '#c25a0a'); far.set(dark ? '#5a4636' : '#f0d3ba'); rings.forEach((r) => r.material.color.set(dark ? '#f0a25c' : '#b04a00'));
      return dark ? { floor: '#332d27', land: '#6b5340', pad: '#463b32', stem: '#d8d2c7', pin: '#f0a25c', coin: '#d9b566', coin2: '#c39c49' }
        : { floor: '#f8f1e6', land: '#e2a56c', pad: '#eedfcd', stem: '#3a4541', pin: '#b04a00', coin: '#e0b95e', coin2: '#cda143' };
    },
  };
}
