// The 3D header of the Business page: three exhibits. The grid holds 100 code requests, redrawn one
// at a time at random; each has data.share (0.4) odds of having been started by an agent, GitHub's
// figure for September 2026. The vote columns are drawn to scale. The office is an illustration.
import { BoxGeometry, Color, ConeGeometry, CylinderGeometry, Group, InstancedMesh, Mesh, MeshLambertMaterial, SphereGeometry } from 'three';
import { startScene } from './scene-kit.js';

const VIEWS = [
  { pos: [4.8, 11.0, 25.6], at: [0.1, 1.15, 0.3] },
  { pos: [-3.6, 7.6, 9.2], at: [-5.15, 0.2, 0.35] },
  { pos: [2.6, 5.0, 11.6], at: [0.25, 1.65, 0] },
  { pos: [7.6, 4.6, 10.8], at: [5.2, 1.6, -0.3] },
];
export const start = (canvas, opts) => startScene(canvas, { ...opts, views: VIEWS, build });

function build({ scene, mat, box, slab, sign, dummy, data, onCount }) {
  slab(16.8, 8.8, 0, 0.3);
  const ink = {}, N = 10, P = 0.44;
  // Code requests
  box(4.9, 0.12, 4.9, mat('board'), -5.2, 0.06, 0.3, { edges: true });
  const cells = new InstancedMesh(new BoxGeometry(P * 0.84, 0.3, P * 0.84), new MeshLambertMaterial(), N * N); cells.castShadow = cells.receiveShadow = true; cells.frustumCulled = false; scene.add(cells);
  const state = Array.from({ length: N * N }, () => ({ a: Math.random() < data.share, age: 9 }));
  const tally = { n: 0, a: 0 }; let cur = 0, acc = 0;
  const key = sign(4.4, 0.5, -5.2, 0.14, 3.02, { px: 190 }); key.mesh.rotation.x = -Math.PI / 2;

  // Votes, to scale: one share against all the others
  const H = 6.2, a = (H * data.vote) / 100, b = H - a;
  box(4.2, 0.12, 2.6, mat('board'), 0.25, 0.06, 0, { edges: true });
  box(1.35, a, 1.35, mat('one'), -0.75, 0.12 + a / 2, 0, { edges: true });
  const slices = 26; for (let i = 0; i < slices; i++) box(1.35, (b / slices) * 0.86, 1.35, mat(i % 2 ? 'many' : 'many2'), 1.3, 0.12 + (i + 0.5) * (b / slices), 0, { cast: i % 3 === 0 });
  const votes = [sign(1.3, 0.7, -0.75, 1.7, 0.69, { px: 210 }), sign(1.9, 0.4, 1.35, 0.22, 1.02, { px: 200, floor: true }), sign(1.9, 0.4, -0.75, 0.22, 1.02, { px: 200, floor: true })];

  // Office: three open floors
  const OX = 5.4, FH = 1.18;
  box(4.4, 0.12, 3.0, mat('board'), OX, 0.06, -0.3, { edges: true });
  const shapes = [new CylinderGeometry(0.09, 0.2, 0.46, 18), new SphereGeometry(0.135, 16, 12), new ConeGeometry(0.135, 0.12, 18)], tones = [0, 1, 2].map(() => new MeshLambertMaterial());
  const person = (i, x, y, z) => { const p = new Group(); [0.23, 0.6, 0.48].forEach((h, k) => { const m = new Mesh(shapes[k], tones[i % 3]); m.position.y = h; m.castShadow = true; p.add(m); }); p.position.set(x, y, z); scene.add(p); return p; };
  const walkers = [], sitters = [];
  for (let f = 0; f < 3; f++) {
    const y = 0.12 + f * FH; box(3.9, 0.09, 2.4, mat('floor2'), OX, y + 0.045, -0.4, { edges: true }); box(3.9, FH, 0.07, mat('wall'), OX, y + FH / 2, -1.57, { edges: true });
    for (const s of [-1, 1]) box(0.09, FH, 0.09, mat('frame'), OX + s * 1.9, y + FH / 2, 0.75);
    box(0.07, FH, 2.4, mat('wall'), OX + 1.92, y + FH / 2, -0.4, { edges: true });
    for (let d = 0; d < 3; d++) {
      const x = OX - 1.25 + d * 1.2; box(0.75, 0.06, 0.42, mat('desk'), x, y + 0.42, -0.75, { edges: true }); for (const s of [-1, 1]) box(0.05, 0.36, 0.38, mat('frame'), x + s * 0.33, y + 0.24, -0.75);
      box(0.36, 0.25, 0.03, mat('screen'), x, y + 0.6, -0.62);
      if ((f * 3 + d) % 4 !== 1) sitters.push(person(f + d, x, y + 0.09, -1.15));
    }
    walkers.push({ p: person(f + 1, OX, y + 0.09, 0.25), o: f * 2.1 });
  }
  box(4.1, 0.1, 2.6, mat('frame'), OX, 0.17 + 3 * FH, -0.4, { edges: true });

  const agent = new Color(), human = new Color(), flash = new Color(), c = new Color();
  return {
    advance(dt) {
      acc += dt;
      while (acc > 0.13) { acc -= 0.13; const s = state[cur]; s.a = Math.random() < data.share; s.age = 0; cur = (cur + 1) % (N * N); tally.n++; if (s.a) tally.a++; onCount({ ...tally }); }
      for (const s of state) s.age += dt;
    },
    draw(dt, t) {
      state.forEach((s, i) => {
        const pop = Math.exp(-s.age * 3.2), h = s.a ? 1.55 : 0.8; dummy.position.set(-5.2 + ((i % N) - 4.5) * P, 0.12 + 0.15 * h + pop * 0.55, 0.05 + (Math.floor(i / N) - 4.5) * P); dummy.scale.set(1, h, 1); dummy.updateMatrix(); cells.setMatrixAt(i, dummy.matrix);
        cells.setColorAt(i, c.copy(s.a ? agent : human).lerp(flash, pop * 0.6));
      });
      dummy.scale.setScalar(1); cells.instanceMatrix.needsUpdate = cells.instanceColor.needsUpdate = true;
      const now = state.filter((s) => s.a).length;
      key.set([{ text: `Now showing: ${now} of 100 started by an agent`, size: 0.21, color: ink.main }]);
      votes[0].set([{ text: '1', size: 0.36, color: ink.on }, { text: 'share', size: 0.22, color: ink.on }]); votes[1].set([{ text: 'All other shares', size: 0.22, color: ink.main }]); votes[2].set([{ text: 'Class F', size: 0.22, color: ink.main }]);
      walkers.forEach(({ p, o }) => { p.position.x = 5.4 + Math.sin(t * 0.42 + o) * 1.45; p.rotation.z = -Math.cos(t * 0.42 + o) * 0.06; });
      sitters.forEach((p, i) => { p.rotation.x = 0.06 + Math.sin(t * 1.3 + i * 2) * 0.03; });
    },
    theme(dark) {
      Object.assign(ink, dark ? { main: '#f1ece2', on: '#201a0e' } : { main: '#202321', on: '#ffffff' });
      agent.set(dark ? '#d9b566' : '#9a6b08'); human.set(dark ? '#6b6352' : '#efe4c9'); flash.set(dark ? '#fff0c4' : '#e8a93a');
      [['#46566b', '#8fa9c9'], ['#8a5a44', '#d59a7a'], ['#55601a', '#b9c47a']].forEach((q, i) => tones[i].color.set(q[+dark]));
      return dark ? { floor: '#302d25', board: '#4a4230', one: '#d9b566', many: '#77705f', many2: '#8a826f', floor2: '#5a5444', wall: '#3f3b31', frame: '#a8a08c', desk: '#8a6f4a', screen: '#151b1c' }
        : { floor: '#f7f1e4', board: '#e4d6b4', one: '#7a5300', many: '#e9dcc0', many2: '#cdbb92', floor2: '#f3ead6', wall: '#fffdf8', frame: '#6d675a', desk: '#c49a62', screen: '#2b3330' };
    },
  };
}
