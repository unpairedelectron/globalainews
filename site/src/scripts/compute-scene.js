// The 3D data hall on the Chips & Infrastructure page. A simplified model, not a real site:
// power comes in on the left, racks work, one GPU is enlarged at the front, heat leaves on the right.
// The enlarged chip is not an animation loop: it multiplies two N x N matrices, one slice at a time,
// and each cell's height is that cell's running total. onCount reports the multiplications done.
import {
  BoxGeometry, BufferGeometry, Color, CylinderGeometry, DoubleSide, Group, InstancedMesh, LineBasicMaterial, LineSegments,
  Mesh, MeshBasicMaterial, MeshLambertMaterial, SphereGeometry, Vector3,
} from 'three';
import { startScene } from './scene-kit.js';

const N = 12;
const VIEWS = [
  { pos: [11.4, 11.4, 22.6], at: [-0.1, 0.75, 0.8] },
  { pos: [0.35, 3.55, 5.5], at: [-2.2, 1.35, 0.95] },
  { pos: [6.7, 5.2, 10.9], at: [3.1, 0.3, 3.75] },
  { pos: [12.2, 6.8, 8.6], at: [4.3, 1.15, -1.2] },
];

export const start = (canvas, opts) => startScene(canvas, { ...opts, views: VIEWS, build });

function build({ scene, mat, mats, box, tube, slab, dummy, onCount }) {
  const cellLow = new Color(), cellHigh = new Color(), cellFlash = new Color();
  slab(15.6, 11.2, 0, 0.6);

  // Two rows of racks; the third in the front row has a server pulled out.
  const RW = 0.92, RH = 2.35, RD = 1.05, OPEN = 2, U = 9;
  const racks = [];
  for (const z of [-2.7, 0]) for (let i = 0; i < 8; i++) racks.push([-4.35 + i * 1.0, z, i]);
  const trays = new InstancedMesh(new BoxGeometry(RW - 0.14, 0.19, 0.05), mat('tray'), racks.length * U);
  const lights = new InstancedMesh(new BoxGeometry(0.075, 0.05, 0.03), new MeshBasicMaterial(), racks.length * U * 3);
  const lightAt = [];
  racks.forEach(([x, z, i], r) => {
    box(RW, RH, RD, mat('rack'), x, RH / 2, z, { edges: true });
    box(RW - 0.1, RH - 0.14, 0.02, mat('recess'), x, RH / 2, z + RD / 2, { cast: false });
    for (let u = 0; u < U; u++) {
      const y = 0.22 + u * 0.24, gone = z === 0 && i === OPEN && u === 5;
      dummy.position.set(x, y, z + RD / 2 + 0.02); dummy.scale.setScalar(gone ? 0 : 1); dummy.updateMatrix();
      trays.setMatrixAt(r * U + u, dummy.matrix);
      for (let k = 0; k < 3; k++) {
        dummy.position.set(x + 0.1 + k * 0.11, y, z + RD / 2 + 0.05); dummy.updateMatrix();
        lights.setMatrixAt((r * U + u) * 3 + k, dummy.matrix);
        lightAt.push(Math.random() * 6.28);
      }
    }
  });
  dummy.scale.setScalar(1);
  scene.add(trays, lights);

  // The open server: eight GPUs on a board.
  const [ox] = racks[8 + OPEN], oy = 0.22 + 5 * 0.24;
  const server = new Group();
  server.position.set(ox, oy, 1.12);
  scene.add(server);
  box(0.84, 0.05, 1.3, mat('board'), 0, -0.05, 0, { parent: server, edges: true });
  box(0.84, 0.17, 0.03, mat('tray'), 0, 0.01, 0.65, { parent: server });
  const gpus = [];
  for (let i = 0; i < 8; i++) {
    const x = i % 2 ? 0.2 : -0.2, z = -0.4 + Math.floor(i / 2) * 0.28;
    box(0.3, 0.05, 0.22, mat('hbm'), x, 0.0, z, { parent: server });
    const m = new MeshLambertMaterial();
    gpus.push(m);
    box(0.15, 0.05, 0.15, m, x, 0.04, z, { parent: server });
  }
  const pick = server.position.clone().add(new Vector3(0.2, 0.08, 0.44));

  // One GPU, enlarged, joined to the real one by a pale magnifier cone.
  const CX = 3.35, CZ = 4.0, S = 3.3;
  box(S, 0.22, S, mat('board'), CX, 0.11, CZ, { edges: true });
  box(S - 0.36, 0.07, S - 0.36, mat('interposer'), CX, 0.25, CZ, { cast: false });
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) for (let l = 0; l < 4; l++) {
    box(0.46, 0.085, 0.76, mat(l % 2 ? 'hbm' : 'hbm2'), CX + side * 1.17, 0.335 + l * 0.095, CZ + (i - 1) * 0.9, { edges: l === 3 });
  }
  const DIE = 1.64, TOP = 0.36;
  box(DIE + 0.1, 0.08, DIE + 0.1, mat('recess'), CX, 0.32, CZ, { cast: false });
  const pitch = DIE / N;
  const cells = new InstancedMesh(new BoxGeometry(pitch * 0.82, 1, pitch * 0.82), new MeshLambertMaterial(), N * N);
  cells.castShadow = cells.receiveShadow = true;
  cells.frustumCulled = false;
  scene.add(cells);
  const h = S / 2, a = 0.12;
  const near = [[-a, -a], [a, -a], [a, a], [-a, a]].map(([x, z]) => pick.clone().add(new Vector3(x, 0, z)));
  const far = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, z]) => new Vector3(CX + x, 0.22, CZ + z));
  const cone = new BufferGeometry().setFromPoints([0, 1, 2, 3].flatMap((i) => { const j = (i + 1) % 4; return [near[i], near[j], far[j], near[i], far[j], far[i]]; }));
  const coneMat = new MeshBasicMaterial({ transparent: true, opacity: 0.07, side: DoubleSide, depthWrite: false });
  scene.add(new Mesh(cone, coneMat));
  const coneLine = new LineBasicMaterial({ transparent: true, opacity: 0.45 });
  scene.add(new LineSegments(new BufferGeometry().setFromPoints([0, 1, 2, 3].flatMap((i) => [near[i], far[i]])), coneLine));

  // Power in: a pylon, a transformer, and cable trays above the racks.
  const px = -6.7, pz = 3.9;
  const legs = [], T = 3.7, w = 0.62;
  const at = (sx, sz, t) => new Vector3(px + sx * w * (1 - t * 0.8), t * T, pz + sz * w * (1 - t * 0.8));
  for (const [sx, sz, nx, nz] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) {
    legs.push(at(sx, sz, 0), at(sx, sz, 1));
    for (let k = 0; k < 5; k++) { const t0 = k / 5, t1 = (k + 1) / 5; legs.push(at(sx, sz, t0), at(nx, nz, t1), at(nx, nz, t0), at(sx, sz, t1), at(sx, sz, t1), at(nx, nz, t1)); }
  }
  const strut = new CylinderGeometry(0.022, 0.022, 1, 5);
  const struts = new InstancedMesh(strut, mat('steel'), legs.length / 2 + 2);
  const up = new Vector3(0, 1, 0);
  const setStrut = (i, p, q) => { const d = q.clone().sub(p); dummy.position.copy(p).addScaledVector(d, 0.5); dummy.quaternion.setFromUnitVectors(up, d.clone().normalize()); dummy.scale.set(1.2, d.length(), 1.2); dummy.updateMatrix(); struts.setMatrixAt(i, dummy.matrix); };
  for (let i = 0; i < legs.length; i += 2) setStrut(i / 2, legs[i], legs[i + 1]);
  setStrut(legs.length / 2, new Vector3(px, T, pz - 0.95), new Vector3(px, T, pz + 0.95));
  setStrut(legs.length / 2 + 1, new Vector3(px, T * 0.8, pz - 0.75), new Vector3(px, T * 0.8, pz + 0.75));
  dummy.quaternion.identity(); dummy.scale.setScalar(1);
  struts.castShadow = true;
  scene.add(struts);
  box(1.15, 1.05, 1.0, mat('rack'), -6.5, 0.53, 0.6, { edges: true });
  for (let i = 0; i < 6; i++) box(0.06, 0.8, 1.12, mat('steel'), -6.92 + i * 0.17, 0.5, 0.6);
  for (const z of [0.3, 0.6, 0.9]) { const c = new Mesh(new CylinderGeometry(0.06, 0.08, 0.32, 10), mat('hbm')); c.position.set(-6.5, 1.2, z); c.castShadow = true; scene.add(c); }
  const power = [
    tube([[px, T, pz - 0.9], [-6.75, 2.35, 2.0], [-6.5, 1.36, 0.6]], 0.024, mat('cable')),
    tube([[-6.5, 1.36, 0.6], [-5.9, 2.75, 0.2], [-4.9, 2.86, 0], [-1, 2.86, 0], [3.1, 2.86, 0]], 0.05, mat('cable')),
    tube([[-6.5, 1.36, 0.6], [-6.0, 2.75, -1.6], [-4.9, 2.86, -2.7], [-1, 2.86, -2.7], [3.1, 2.86, -2.7]], 0.05, mat('cable')),
  ];
  for (const [x, z] of racks) box(0.04, 0.52, 0.04, mat('steel'), x, 2.6, z, { cast: false });

  // Heat out: warm water to two coolers, cool water back.
  const fans = [];
  for (const z of [-3.4, -1.1]) {
    box(1.75, 1.5, 1.9, mat('rack'), 6.3, 0.75, z, { edges: true });
    for (let i = 0; i < 7; i++) box(0.03, 1.15, 0.07, mat('steel'), 5.41, 0.72, z - 0.75 + i * 0.25, { cast: false });
    const rim = new Mesh(new CylinderGeometry(0.72, 0.72, 0.14, 40, 1, true), mats.rim ??= new MeshLambertMaterial({ side: DoubleSide }));
    rim.position.set(6.3, 1.57, z); rim.castShadow = true; scene.add(rim);
    const disc = new Mesh(new CylinderGeometry(0.7, 0.7, 0.02, 40), mat('recess')); disc.position.set(6.3, 1.51, z); scene.add(disc);
    const fan = new Group(); fan.position.set(6.3, 1.59, z);
    for (let i = 0; i < 5; i++) { const arm = new Group(); arm.rotation.y = (i / 5) * Math.PI * 2; const b = box(0.55, 0.02, 0.2, mat('blade'), 0.36, 0, 0, { parent: arm, cast: false }); b.rotation.x = 0.45; fan.add(arm); }
    const hub = new Mesh(new CylinderGeometry(0.11, 0.11, 0.08, 18), mat('steel')); fan.add(hub);
    scene.add(fan); fans.push(fan);
  }
  const warm = [
    tube([[-4.4, 0.14, 1.02], [0, 0.14, 1.02], [4.2, 0.14, 1.02], [4.75, 0.3, 0.4], [4.85, 0.62, -0.85], [5.5, 0.62, -0.9]], 0.085, mat('warm')),
    tube([[-4.4, 0.14, -1.68], [0, 0.14, -1.68], [3.9, 0.14, -1.68], [4.5, 0.4, -2.6], [4.9, 0.62, -3.2], [5.5, 0.62, -3.2]], 0.085, mat('warm')),
  ];
  const cool = [
    tube([[5.5, 0.3, -1.45], [4.4, 0.13, -1.1], [4.1, 0.13, 0.75], [0, 0.13, 0.8], [-4.4, 0.13, 0.8]].map((p) => p), 0.07, mat('cool')),
    tube([[5.5, 0.3, -3.75], [4.6, 0.13, -3.6], [4.1, 0.13, -1.95], [0, 0.13, -1.9], [-4.4, 0.13, -1.9]], 0.07, mat('cool')),
  ];

  // Pulses travelling along cables and pipes.
  const flows = [
    { curves: power, name: 'pulse', n: 7, r: 0.085, speed: 0.13 },
    { curves: warm, name: 'warmDot', n: 9, r: 0.13, speed: 0.07 },
    { curves: cool, name: 'coolDot', n: 9, r: 0.11, speed: 0.07 },
  ].map((f) => {
    const mesh = new InstancedMesh(new SphereGeometry(f.r, 14, 10), mat(f.name), f.curves.length * f.n);
    mesh.frustumCulled = false; scene.add(mesh);
    return { ...f, mesh };
  });
  // Warm air above the coolers.
  const airMat = new MeshBasicMaterial({ transparent: true, opacity: 0.3, depthWrite: false });
  const air = new InstancedMesh(new SphereGeometry(0.1, 12, 8), airMat, 28);
  air.frustumCulled = false;
  scene.add(air);
  const airSeed = Array.from({ length: 28 }, (_, i) => [i % 2 ? -3.4 : -1.1, Math.random() * 6.28, 0.1 + Math.random() * 0.5, Math.random()]);

  // Data on its way from memory to the die.
  const data = new InstancedMesh(new BoxGeometry(0.1, 0.06, 0.1), mat('pulse'), 30);
  data.frustumCulled = false; scene.add(data);

  // --- The arithmetic -----------------------------------------------------
  const rnd = () => Array.from({ length: N * N }, () => Math.random() * 2 - 1);
  let A = rnd(), B = rnd(), C = new Float32Array(N * N), k = 0, wait = 0, done = 0;
  const shown = new Float32Array(N * N), flash = new Float32Array(N * N);
  const slice = () => {
    if (k === N) { if (wait++ < 5) return; A = Array.from(C, (x) => Math.tanh(x)); B = rnd(); C = new Float32Array(N * N); k = 0; wait = 0; }
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { C[i * N + j] += A[i * N + k] * B[k * N + j]; }
    for (let i = 0; i < N; i++) flash[i * N + k] = 1;
    k++; done += N * N; onCount({ n: done });
  };
  const col = new Color();
  const drawCells = (dt) => {
    const f = 1 - Math.exp(-dt * 7);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const n = i * N + j, goal = Math.min(1, Math.abs(C[n]) / 3);
      shown[n] += (goal - shown[n]) * f; flash[n] *= Math.exp(-dt * 5);
      const y = 0.05 + shown[n] * 0.62;
      dummy.position.set(CX - DIE / 2 + (j + 0.5) * pitch, TOP + y / 2, CZ - DIE / 2 + (i + 0.5) * pitch);
      dummy.scale.set(1, y, 1); dummy.updateMatrix(); cells.setMatrixAt(n, dummy.matrix);
      cells.setColorAt(n, col.copy(cellLow).lerp(cellHigh, shown[n]).lerp(cellFlash, flash[n] * 0.75));
    }
    dummy.scale.setScalar(1);
    cells.instanceMatrix.needsUpdate = true; cells.instanceColor.needsUpdate = true;
  };

  const ledOn = new Color(), ledOff = new Color(), ledWarm = new Color();
  const drawFlow = (t) => {
    for (const f of flows) {
      let i = 0;
      for (const c of f.curves) for (let n = 0; n < f.n; n++) { c.getPointAt((n / f.n + t * f.speed) % 1, dummy.position); dummy.updateMatrix(); f.mesh.setMatrixAt(i++, dummy.matrix); }
      f.mesh.instanceMatrix.needsUpdate = true;
    }
    airSeed.forEach(([z, ang, r, off], i) => {
      const p = (off + t * 0.16) % 1;
      dummy.position.set(6.3 + Math.cos(ang + p * 1.4) * r, 1.7 + p * 1.9, z + Math.sin(ang + p * 1.4) * r);
      dummy.scale.setScalar(Math.sin(p * Math.PI) * 1.5 + 0.001); dummy.updateMatrix(); air.setMatrixAt(i, dummy.matrix);
    });
    air.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 30; i++) {
      const side = i % 2 ? 1 : -1, p = ((i * 0.137) % 1 + t * 0.5) % 1;
      dummy.position.set(CX + side * (0.94 - p * 0.13), 0.42, CZ - 1.2 + ((i * 0.31) % 2.4)); dummy.scale.setScalar(Math.sin(p * Math.PI) + 0.001); dummy.updateMatrix(); data.setMatrixAt(i, dummy.matrix);
    }
    dummy.scale.setScalar(1); data.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < lightAt.length; i++) lights.setColorAt(i, Math.sin(t * (1.6 + (i % 7) * 0.45) + lightAt[i]) > 0.1 ? (i % 23 === 0 ? ledWarm : ledOn) : ledOff);
    lights.instanceColor.needsUpdate = true;
    gpus.forEach((m, i) => m.color.copy(cellLow).lerp(cellHigh, 0.35 + 0.65 * Math.abs(Math.sin(t * 1.3 + i * 1.1))));
  };

  let acc = 0;
  for (let i = 0; i < 9; i++) slice();
  shown.set(Array.from(C, (x) => Math.min(1, Math.abs(x) / 3)));
  return {
    advance(dt) { acc += dt; while (acc > 0.16) { acc -= 0.16; slice(); } },
    draw(dt, t) { drawCells(dt); drawFlow(t); fans.forEach((f) => { f.rotation.y = t * 5; }); },
    theme(dark) {
      const set = dark
        ? { floor: '#2c3a37', rack: '#5a6b66', recess: '#151b1c', tray: '#33433f', board: '#24574a', interposer: '#1b2b27', hbm: '#a9b5ae', hbm2: '#7f8f88', steel: '#8a9691', cable: '#6d7a75', rim: '#75847e', blade: '#c5ccc6', warm: '#c0713a', cool: '#5f7fc0', pulse: '#f1ece2', warmDot: '#f3b27c', coolDot: '#b4c6ef' }
        : { floor: '#f3eee4', rack: '#fbf8f1', recess: '#2b3330', tray: '#4a5a54', board: '#1d6650', interposer: '#d8d2c7', hbm: '#3b4642', hbm2: '#6b7772', steel: '#8d948f', cable: '#3a4541', rim: '#e6e0d4', blade: '#5d6964', warm: '#c96a2b', cool: '#4a6bb0', pulse: '#1d6650', warmDot: '#f0a063', coolDot: '#93aee6' };
          coneMat.color.set(dark ? '#7fc4ab' : '#1d6650'); coneLine.color.set(dark ? '#7fc4ab' : '#1d6650');
      airMat.color.set(dark ? '#f0a25c' : '#d9803f');
      cellLow.set(dark ? '#35584d' : '#bfd6cc'); cellHigh.set(dark ? '#9be0c6' : '#1d6650'); cellFlash.set(dark ? '#f3b27c' : '#e08a45');
      ledOn.set('#8fd6b8'); ledOff.set(dark ? '#22302c' : '#34423d'); ledWarm.set('#f0a25c');
      return set;
    },
  };
}
