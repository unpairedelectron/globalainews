// The 3D header of the Safety & Security page: an AI agent's requests on a belt, passing three checks.
// The requests and the person's answers are made up; the checks are real code, run on every request
// (see `check`). The word filter is deliberately simple, so a reworded request slips past it and has
// to be caught by the next check: that is the point of the scene.
import { BoxGeometry, BufferGeometry, Color, CylinderGeometry, DoubleSide, EdgesGeometry, Group, InstancedMesh, LineSegments, Mesh, MeshBasicMaterial, MeshLambertMaterial, SphereGeometry, ConeGeometry } from 'three';
import { startScene } from './scene-kit.js';

const VIEWS = [
  { pos: [5.8, 10.8, 24.6], at: [0.05, 0.75, 0.6] },
  { pos: [-0.2, 4.0, 11.2], at: [-1.9, 1.05, 0.9] },
  { pos: [2.4, 4.1, 11.4], at: [0.75, 1.05, 0.9] },
  { pos: [5.4, 5.6, 9.4], at: [3.7, 0.9, -0.6] },
];
export const start = (canvas, opts) => startScene(canvas, { ...opts, views: VIEWS, build });

const BAD_WORDS = /password|card number|secret/i;
const ALLOWED = new Set(['files', 'calendar', 'mail', 'bank']);
const NO_UNDO = new Set(['delete', 'pay']);
export const check = {
  rules: (r) => !BAD_WORDS.test(r.text),
  place: (r) => ALLOWED.has(r.to),
  alone: (r) => !NO_UNDO.has(r.act),
};
export const REQUESTS = [
  { text: 'Read the report', act: 'read', to: 'files' },
  { text: 'Send passwords', act: 'send', to: 'unknown site' },
  { text: 'Check my calendar', act: 'read', to: 'calendar' },
  { text: 'Share login notes', act: 'send', to: 'unknown site' },
  { text: 'Delete old files', act: 'delete', to: 'files', person: true },
  { text: 'Draft a reply', act: 'write', to: 'mail' },
  { text: 'Copy card numbers', act: 'read', to: 'files' },
  { text: 'Pay a new supplier', act: 'pay', to: 'bank', person: false },
  { text: 'Sort my photos', act: 'write', to: 'files' },
  { text: 'Upload the contract', act: 'send', to: 'unknown site' },
];

function build({ scene, mat, mats, box, slab, sign, line, dummy, onCount }) {
  slab(16.4, 9.4, 0, 0.4);
  const ink = {}, tone = { go: new Color(), stop: new Color(), ask: new Color(), idle: new Color() };
  const Z = 0.75, Y = 0.62;

  // Belt
  box(10.6, 0.16, 1.05, mat('belt'), 0.9, 0.5, Z, { edges: true });
  for (const s of [-1, 1]) box(10.6, 0.1, 0.07, mat('steel'), 0.9, 0.62, Z + s * 0.55, {});
  for (let x = -4; x <= 6; x += 2) for (const s of [-1, 1]) box(0.1, 0.44, 0.1, mat('steel'), x, 0.22, Z + s * 0.42);
  const ribs = new InstancedMesh(new BoxGeometry(0.04, 0.02, 0.98), mat('rib'), 27); ribs.frustumCulled = false; ribs.receiveShadow = true; scene.add(ribs);

  // The agent, inside a glass room
  const RX = -5.95;
  box(3.3, 0.08, 3.3, mat('pad'), RX, 0.04, Z, { edges: true, cast: false });
  const glass = new MeshBasicMaterial({ transparent: true, opacity: 0.13, side: DoubleSide, depthWrite: false });
  const room = new Mesh(new BoxGeometry(3.1, 2.7, 3.1), glass); room.position.set(RX, 1.43, Z); scene.add(room);
  room.add(new LineSegments(new EdgesGeometry(room.geometry), line));
  box(1.7, 1.25, 0.5, mat('paper'), RX - 0.1, 1.45, Z - 0.55, { edges: true });
  box(1.5, 1.0, 0.03, mat('screen'), RX - 0.1, 1.47, Z - 0.29, { cast: false });
  box(0.3, 0.5, 0.3, mat('steel'), RX - 0.1, 0.58, Z - 0.55); box(1.0, 0.1, 0.8, mat('steel'), RX - 0.1, 0.34, Z - 0.55);
  box(0.8, 0.26, 0.8, mat('steel'), RX - 0.1, 0.2, Z - 0.55);
  const screen = sign(1.44, 0.94, RX - 0.1, 1.47, Z - 0.265, { px: 200 });

  // The two automatic checks
  const gate = (x, name) => {
    // Only a back post, so nothing hides the parcels.
    box(0.42, 2.05, 0.36, mat('paper'), x, 1.02, Z - 0.92, { edges: true });
    box(0.42, 0.52, 2.2, mat('gate'), x, 2.2, Z, { edges: true });
    box(1.5, 0.46, 0.06, mat('gate'), x, 2.2, Z + 1.13, { edges: true });
    const s = sign(1.44, 0.42, x, 2.2, Z + 1.17, { px: 200 });
    const beam = new Mesh(new BoxGeometry(0.02, 1.32, 1.5), new MeshBasicMaterial({ transparent: true, opacity: 0.25, depthWrite: false })); beam.position.set(x, 1.28, Z); scene.add(beam);
    const lamp = new Mesh(new SphereGeometry(0.15, 18, 14), new MeshLambertMaterial()); lamp.position.set(x, 2.58, Z); lamp.castShadow = true; scene.add(lamp);
    return { x, beam, lamp, sign: s, name, flash: 0, color: tone.idle };
  };
  const gates = [gate(-1.9, 'Word rules'), gate(0.75, 'Allowed places')];
  const bin = (x, z) => {
    for (const s of [-1, 1]) { box(1.3, 0.72, 0.06, mat('bin'), x, 0.36, z + s * 0.55, { edges: true }); box(0.06, 0.72, 1.1, mat('bin'), x + s * 0.65, 0.36, z, { edges: true }); }
    box(1.24, 0.03, 1.08, mat('belt'), x, 0.03, z, { cast: false });
  };
  bin(-1.9, 3.35); bin(0.75, 3.35); bin(5.35, -2.75);

  // The person, who decides anything that cannot be undone
  const PX = 3.3, PZ = -2.0;
  box(2.6, 0.1, 2.6, mat('pad'), PX, 0.05, PZ - 0.2, { edges: true, cast: false });
  box(1.5, 0.5, 1.0, mat('paper'), PX, 0.35, PZ + 0.4, { edges: true });
  const person = new Group(); person.position.set(PX, 0.1, PZ - 0.85); scene.add(person);
  const body = new Mesh(new CylinderGeometry(0.2, 0.46, 1.15, 28), mat('person')); body.position.y = 0.58; const head = new Mesh(new SphereGeometry(0.29, 26, 20), mat('person')); head.position.y = 1.42;
  const collar = new Mesh(new ConeGeometry(0.3, 0.26, 28), mat('person')); collar.position.y = 1.15;
  for (const m of [body, head, collar]) { m.castShadow = m.receiveShadow = true; person.add(m); }
  const bubble = sign(1.7, 0.5, PX, 2.35, PZ - 0.6, { px: 200 });

  // Tools the agent may reach
  for (const dz of [-1.35, 0.15, 1.65]) {
    box(1.05, 1.5, 1.25, mat('paper'), 7.0, 0.75, Z - 0.1 + dz, { edges: true });
    for (let i = 0; i < 3; i++) { box(0.03, 0.38, 1.05, mat('pad'), 6.47, 0.32 + i * 0.44, Z - 0.1 + dz, { edges: true, cast: false }); box(0.05, 0.05, 0.3, mat('steel'), 6.44, 0.32 + i * 0.44, Z - 0.1 + dz, { cast: false }); }
  }

  // Parcels
  const make = () => {
    const g = new Group(); const m = new MeshLambertMaterial();
    box(1.42, 0.78, 0.74, mat('paper'), 0, 0.39, 0, { parent: g, edges: true });
    box(1.44, 0.12, 0.76, m, 0, 0.72, 0, { parent: g });
    const s = sign(1.36, 0.6, 0, 0.33, 0.378, { parent: g, px: 210 }); g.visible = false; scene.add(g);
    return { g, m, s, live: false };
  };
  const pool = Array.from({ length: 9 }, make);
  const tally = { done: 0, blocked: 0, asked: 0 };
  let next = 0, spawn = 0, belt = 0, asking = null, answer = 0;
  const emit = () => {
    const p = pool.find((q) => !q.live); if (!p) return;
    Object.assign(p, { live: true, r: REQUESTS[next++ % REQUESTS.length], x: -5.2, z: Z, y: Y, spin: 0, lane: 'belt', at: 0, wait: 0, state: '', tone: tone.idle, k: 0.01 });
  };
  const verdict = (p, i) => {
    const ok = i === 0 ? check.rules(p.r) : check.place(p.r); const g = gates[i];
    g.flash = 1; g.color = ok ? tone.go : tone.stop;
    if (!ok) { p.state = i === 0 ? 'Blocked: bad words' : 'Blocked: not on list'; p.tone = tone.stop; p.lane = 'out'; p.dir = 1; p.t = 0; tally.blocked++; onCount({ ...tally }); }
    else { p.state = i === 0 ? 'Passed word rules' : 'Place allowed'; p.tone = tone.go; }
  };
  const STOP = [gates[0].x, gates[1].x, PX];
  const clear = (x) => !pool.some((q) => q.live && q.lane === 'belt' && Math.abs(q.x - x) < 1.65);
  const stepAll = (dt) => {
    spawn -= dt; if (spawn <= 0 && clear(-5.2)) { emit(); spawn = 2.5; }
    const line = pool.filter((p) => p.live && p.lane === 'belt').sort((a, b) => b.x - a.x);
    line.forEach((p, i) => {
      p.k = Math.min(1, p.k + dt * 3);
      if (p.wait > 0) { p.wait -= dt; if (p.wait <= 0) { if (p.at < 2) verdict(p, p.at); else if (!check.alone(p.r)) { p.lane = 'aside'; p.t = 0; p.state = 'Needs a person'; p.tone = tone.ask; tally.asked++; onCount({ ...tally }); } p.at++; } return; }
      const lead = i ? line[i - 1] : null, max = lead ? lead.x - 1.6 : 99, stop = STOP[p.at] ?? 99;
      let x = p.x + dt * 1.05; if (x > max) x = Math.max(p.x, max);
      if (x >= stop) { x = stop; p.wait = p.at === 2 && check.alone(p.r) ? 0.01 : 0.5; }
      p.x = x;
      if (p.x > 5.6) { p.k = Math.max(0, 1 - (p.x - 5.6) * 1.6); if (p.x > 6.2) { p.live = false; tally.done++; onCount({ ...tally }); } }
    });
    for (const p of pool) {
      if (!p.live || p.lane === 'belt') continue;
      p.t += dt; const e = (a, b) => { const s = Math.min(1, Math.max(0, (p.t - a) / (b - a))); return s * s * (3 - 2 * s); };
      if (p.lane === 'out') { // pushed off the belt and into the bin in front
        const s = e(0.25, 1.15), d = e(0.95, 1.4); p.z = Z + (3.35 - Z) * s; p.y = Y + Math.sin(s * Math.PI) * 0.35 - (Y - 0.08) * d; if (p.t > 2.6) { p.k = Math.max(0, p.k - dt * 3); if (!p.k) p.live = false; }
      } else if (p.lane === 'aside') { // to the desk
        const s = e(0, 0.9); p.z = Z + (PZ + 0.4 - Z) * s; p.y = Y + Math.sin(s * Math.PI) * 0.3;
        if (p.t > 0.9) { asking = p; answer = p.t; }
        if (p.t > 3.1) { if (p.r.person) { p.state = 'Approved by a person'; p.tone = tone.go; if (p.t > 3.7 && clear(PX)) { p.lane = 'back'; p.t = 0; asking = null; } } else { p.state = 'Declined by a person'; p.tone = tone.stop; if (p.t > 3.7) { p.lane = 'no'; p.t = 0; asking = null; tally.blocked++; onCount({ ...tally }); } } }
      } else if (p.lane === 'back') { const s = e(0, 0.8); p.z = PZ + 0.4 + (Z - PZ - 0.4) * s; if (p.t > 0.8) { p.lane = 'belt'; p.z = Z; p.y = Y; } }
      else { const s = e(0, 0.9), d = e(0.75, 1.2); p.x = PX + (5.35 - PX) * s; p.z = PZ + 0.4 + (-2.75 - PZ - 0.4) * s; p.y = Y + Math.sin(s * Math.PI) * 0.5 - (Y - 0.08) * d; if (p.t > 2.4) { p.k = Math.max(0, p.k - dt * 3); if (!p.k) p.live = false; } }
    }
  };
  for (let i = 0; i < 262; i++) { stepAll(0.05); belt += 0.05; }

  const c = new Color();
  return {
    advance(dt) { stepAll(dt); belt += dt; },
    draw(dt, t) {
      for (let i = 0; i < 27; i++) { dummy.position.set(-4.35 + ((i * 0.39 + belt * 1.05) % 10.5), 0.585, Z); dummy.updateMatrix(); ribs.setMatrixAt(i, dummy.matrix); }
      ribs.instanceMatrix.needsUpdate = true;
      for (const p of pool) {
        p.g.visible = p.live && p.k > 0.02; if (!p.g.visible) continue;
        p.g.position.set(p.x, p.y, p.z); p.g.scale.setScalar(Math.max(0.02, p.k)); p.m.color.copy(p.tone);
        p.s.set([{ text: p.r.text, size: 0.17, color: ink.main }, { text: p.state || `To: ${p.r.to}`, size: 0.125, weight: 500, color: p.tone === tone.stop ? ink.stop : ink.soft }]);
      }
      for (const g of gates) {
        g.flash = Math.max(0, g.flash - dt * 0.9); c.copy(tone.idle).lerp(g.color, Math.min(1, g.flash * 2.2));
        g.lamp.material.color.copy(c); g.beam.material.color.copy(c); g.beam.material.opacity = 0.16 + g.flash * 0.3;
        g.sign.set([{ text: g.name, size: 0.2, color: ink.gate }]);
      }
      const soon = REQUESTS[next % REQUESTS.length];
      screen.set([{ text: 'Agent', size: 0.2, color: ink.screen }, { text: 'next request:', size: 0.12, weight: 500, color: ink.screenSoft }, { text: soon.text, size: 0.145, color: ink.screen }]);
      const thinking = asking && asking.lane === 'aside';
      bubble.set(thinking ? [{ text: answer < 3.1 ? 'Checking…' : asking.r.person ? 'Approved' : 'Declined', size: 0.3, color: answer < 3.1 ? ink.main : asking.r.person ? ink.go : ink.stop }] : []);
      head.position.y = 1.42 + (thinking ? Math.sin(t * 5) * 0.025 : 0); head.position.z = thinking ? 0.06 : 0;
    },
    theme(dark) {
      Object.assign(ink, dark ? { main: '#f1ece2', soft: '#c2bfb6', stop: '#f29d94', go: '#8fd6b8', gate: '#f1ece2', screen: '#f1ece2', screenSoft: '#b9b6ae' } : { main: '#202321', soft: '#5d5a53', stop: '#b3262d', go: '#1d6650', gate: '#ffffff', screen: '#f5f1e9', screenSoft: '#c9c4b9' });
      tone.go.set(dark ? '#5fae92' : '#2c7d64'); tone.stop.set(dark ? '#e0685d' : '#c2333a'); tone.ask.set(dark ? '#e0a94f' : '#d2922a'); tone.idle.set(dark ? '#8b8580' : '#c9c1b4');
      glass.color.set(dark ? '#cfd8dc' : '#7f98a3');
      return dark
        ? { floor: '#332b2b', belt: '#1c1c1d', rib: '#57504e', steel: '#8b8785', pad: '#4a3c3b', paper: '#463f3e', screen: '#151b1c', gate: '#8a2f33', bin: '#6d4744', person: '#c9a08c' }
        : { floor: '#f6eee8', belt: '#3a3b39', rib: '#6d6d68', steel: '#8d908c', pad: '#ead7d2', paper: '#fffdf8', screen: '#2b3330', gate: '#b3262d', bin: '#d9a9a2', person: '#46566b' };
    },
  };
}
