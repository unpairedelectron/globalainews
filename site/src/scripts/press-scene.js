// The 3D header of the Latest page: a press prints our real newest headlines (data.titles), hangs the
// pages on a line and drops them on a pile with one sheet for every story published (data.total).
import { BoxGeometry, CylinderGeometry, Group, InstancedMesh, Mesh } from 'three';
import { startScene } from './scene-kit.js';

const VIEWS = [
  { pos: [4.4, 7.0, 26.8], at: [0.1, 1.8, 0] },
  { pos: [1.0, 3.6, 11.4], at: [0.1, 2.35, 0] },
  { pos: [-3.0, 4.6, 11.4], at: [-5.2, 1.75, 0] },
  { pos: [7.6, 5.4, 10.6], at: [5.6, 1.4, 0.2] },
];
export const start = (canvas, opts) => startScene(canvas, { ...opts, views: VIEWS, build });

function build({ scene, mat, box, slab, sign, dummy, data }) {
  slab(17, 6.6, 0, 0.3);
  const ink = {}, LINE = 4.15;
  // Press
  box(4.2, 0.4, 3.0, mat('dark'), -5.9, 0.2, 0, { edges: true });
  for (const z of [-1.25, 1.25]) { box(3.5, 2.9, 0.26, mat('body'), -5.9, 1.85, z, { edges: true }); }
  box(3.7, 0.3, 2.9, mat('dark'), -5.9, 3.42, 0, { edges: true });
  const roll = (x, y, r, m) => { const g = new Group(); g.position.set(x, y, 0); const c = new Mesh(new CylinderGeometry(r, r, 2.2, 40), mat(m)); c.rotation.x = Math.PI / 2; c.castShadow = c.receiveShadow = true; g.add(c); for (let k = 0; k < 4; k++) { const b = new Mesh(new BoxGeometry(r * 2.02, 0.05, 2.21), mat('dark')); b.rotation.z = (k * Math.PI) / 4; g.add(b); } const cap = new Mesh(new CylinderGeometry(r * 0.35, r * 0.35, 3.1, 24), mat('steel')); cap.rotation.x = Math.PI / 2; g.add(cap); scene.add(g); return g; };
  const rolls = [[roll(-6.8, 1.35, 0.6, 'red'), -1.6], [roll(-5.5, 1.35, 0.6, 'paper'), 1.6], [roll(-6.0, 2.35, 0.4, 'steel'), 1.9], [roll(-4.85, 2.45, 0.42, 'red'), -2.3]];
  // Wheels outside the frame, so the motion shows
  const wheel = (x, y, r) => { const g = new Group(); g.position.set(x, y, 1.48); const c = new Mesh(new CylinderGeometry(r, r, 0.14, 40), mat('red')); c.rotation.x = Math.PI / 2; c.castShadow = true; g.add(c); for (let k = 0; k < 3; k++) { const b = new Mesh(new BoxGeometry(r * 1.8, 0.1, 0.17), mat('paper')); b.rotation.z = (k * Math.PI) / 3; g.add(b); } scene.add(g); return g; };
  const wheels = [[wheel(-6.75, 1.35, 0.72), -1.6], [wheel(-5.25, 1.35, 0.72), 1.6], [wheel(-6.0, 2.35, 0.36), 2.4]];
  const name = sign(3.3, 0.46, -5.9, 2.99, 1.4, { px: 190, font: 'serif' });
  // Line
  box(11.6, 0.07, 0.07, mat('steel'), 1.0, LINE, 0, {}); for (const x of [-3.7, 7.2]) { box(0.16, LINE + 0.1, 0.16, mat('body'), x, LINE / 2, -0.3, { edges: true }); box(0.16, 0.16, 0.5, mat('body'), x, LINE, -0.12); }

  // Pages
  const PW = 2.05, PH = 2.72, SPAN = 2.36, COUNT = 4, titles = data.titles;
  const pages = Array.from({ length: COUNT }, (_, i) => {
    const g = new Group(); scene.add(g); box(PW, PH, 0.035, mat('paper'), 0, -PH / 2 - 0.14, 0, { parent: g, edges: true });
    for (const s of [-1, 1]) box(0.1, 0.3, 0.12, mat('red'), s * 0.7, -0.08, 0, { parent: g });
    const top = sign(1.8, 0.24, 0, -0.36, 0.025, { parent: g, font: 'serif', px: 230 }); box(1.8, 0.02, 0.01, mat('dark'), 0, -0.52, 0.022, { parent: g, cast: false });
    const text = sign(1.85, 1.2, 0, -1.15, 0.025, { parent: g, font: 'serif', px: 230, align: 'left' });
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) box(k === 5 && s > 0 ? 0.5 : 0.84, 0.045, 0.01, mat('grey'), s * 0.47 - (k === 5 && s > 0 ? 0.17 : 0), -1.95 - k * 0.13, 0.022, { parent: g, cast: false });
    return { g, top, text, u: i / COUNT, k: i };
  });
  // Pile, one sheet per story
  const total = Math.min(160, data.total), pile = new InstancedMesh(new BoxGeometry(2.0, 0.02, 1.7), mat('paper'), total); pile.castShadow = pile.receiveShadow = true; scene.add(pile);
  const edge = new InstancedMesh(new BoxGeometry(2.03, 0.009, 1.73), mat('grey'), total); scene.add(edge);
  for (let i = 0; i < total; i++) { dummy.position.set(6.35 + Math.sin(i * 1.7) * 0.03, 0.2 + i * 0.03, 0.35 + Math.cos(i * 2.3) * 0.03); dummy.rotation.y = Math.sin(i * 3.1) * 0.03; dummy.updateMatrix(); pile.setMatrixAt(i, dummy.matrix); dummy.position.y += 0.0145; dummy.updateMatrix(); edge.setMatrixAt(i, dummy.matrix); } dummy.rotation.y = 0;
  box(2.5, 0.18, 2.2, mat('body'), 6.35, 0.09, 0.35, { edges: true }); const tag = sign(2.4, 0.36, 6.35, 0.16, 1.85, { px: 200 }); tag.mesh.rotation.x = -Math.PI / 2; tag.mesh.position.set(6.35, 0.012, 1.85);
  const topY = 0.24 + total * 0.03;

  // Break a headline over up to five lines.
  const wrap = (s) => { const out = ['']; for (const w of s.split(' ')) { if ((out.at(-1) + ' ' + w).trim().length > 20) out.push(w); else out[out.length - 1] = (out.at(-1) + ' ' + w).trim(); } return out.length > 5 ? [...out.slice(0, 4), `${out[4]}…`] : out; };
  let n = COUNT;
  return {
    advance(dt) { for (const p of pages) { p.u += (dt * 0.42) / (SPAN * COUNT); if (p.u >= 1) { p.u -= 1; p.k = n++; } } },
    draw(dt, t) {
      for (const [g, v] of [...rolls, ...wheels]) g.rotation.z = t * v;
      for (const p of pages) {
        const x = -3.0 + p.u * SPAN * COUNT, off = Math.max(0, (p.u - 0.93) / 0.07), inn = Math.min(1, p.u / 0.05);
        // Out of the press, along the line, then flat on to the pile
        p.g.position.set(off ? 5.78 + off * 0.57 : x, LINE - off * off * (LINE - topY), 0); p.g.rotation.x = -off * (Math.PI / 2); p.g.rotation.z = off ? 0 : Math.sin(t * 1.1 + p.k) * 0.018; p.g.scale.set(Math.max(0.02, inn), 1, 1);
        if (off) p.g.position.z = 0.35 - off * 1.5;
        p.top.set([{ text: 'Global AI News', size: 0.17, weight: 700, color: ink.main }]);
        p.text.set(wrap(titles[p.k % titles.length]).map((text) => ({ text, size: 0.185, weight: 700, color: ink.main })));
      }
      name.set([{ text: 'Global AI News', size: 0.36, weight: 700, color: ink.main }]);
      tag.set([{ text: `${data.total} stories so far`, size: 0.26, color: ink.main }]);
    },
    theme(dark) {
      Object.assign(ink, { main: dark ? '#f1ece2' : '#202321' });
      return dark ? { floor: '#302a29', body: '#5b5350', dark: '#1d1a1a', red: '#c9584f', steel: '#a39d95', paper: '#4a4341', grey: '#8a8380' }
        : { floor: '#f6efe7', body: '#e2d6c9', dark: '#33302e', red: '#b3262d', steel: '#8d908c', paper: '#fffdf8', grey: '#bdb6aa' };
    },
  };
}
