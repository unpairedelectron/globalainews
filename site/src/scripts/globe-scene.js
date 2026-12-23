// The home page globe. Pins mark places our stories are about: the taller the pin, the more stories.
// Day and night are where they are on Earth right now (from the clock, to within a few degrees).
// Coastlines only, no borders. data.places: [{ name, lat, lon, n }], in the order of the page's buttons.
import { CanvasTexture, Color, CylinderGeometry, Group, Mesh, MeshLambertMaterial, ShaderMaterial, SphereGeometry, SRGBColorSpace, TorusGeometry, Vector3 } from 'three';
import land from '../data/land.json';
import { startScene } from './scene-kit.js';

const R = 4.25, RAD = Math.PI / 180;
const HOME = { pos: [0, 2.2, 24], at: [0, -0.85, 0] };
export const start = (canvas, opts) => startScene(canvas, { ...opts, fit: 0.92, views: () => opts.data.places.map(() => HOME), build });

const at = (lat, lon, r) => new Vector3(r * Math.cos(lat * RAD) * Math.cos(lon * RAD), r * Math.sin(lat * RAD), -r * Math.cos(lat * RAD) * Math.sin(lon * RAD));
function sunNow() {
  const d = new Date(), day = (d - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5;
  return at(-23.44 * Math.cos(((day + 10) / 365.25) * 2 * Math.PI), -15 * (d.getUTCHours() + d.getUTCMinutes() / 60 - 12), 1);
}

function build({ scene, mat, ground, data, labels }) {
  const places = data.places;
  // The map is drawn once per theme onto a canvas and wrapped round the ball.
  const W = 2048, H = 1024, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), map = new CanvasTexture(cv); map.colorSpace = SRGBColorSpace; map.anisotropy = 8;
  const paint = (sea, soil, ink, grid) => {
    g.fillStyle = sea; g.fillRect(0, 0, W, H);
    g.strokeStyle = grid; g.lineWidth = 1.5; g.beginPath();
    for (let x = 0; x <= 24; x++) { g.moveTo((x * W) / 24, 0); g.lineTo((x * W) / 24, H); }
    for (let y = 1; y < 12; y++) { g.moveTo(0, (y * H) / 12); g.lineTo(W, (y * H) / 12); }
    g.stroke(); g.beginPath();
    for (const off of [-360, 0, 360]) for (const r of land.rings) { let x = off * 5, y = 0; for (let i = 0; i < r.length; i += 2) { x += r[i]; y += r[i + 1]; g[i ? 'lineTo' : 'moveTo'](((x / 5 + 180) / 360) * W, ((90 - y / 5) / 180) * H); } g.closePath(); }
    g.fillStyle = soil; g.fill(); g.strokeStyle = ink; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(); map.needsUpdate = true;
  };
  const tilt = new Group(), ball = new Group(); tilt.add(ball); scene.add(tilt);
  const globe = new Mesh(new SphereGeometry(R, 96, 64), new MeshLambertMaterial({ map })); globe.receiveShadow = true; ball.add(globe);
  const night = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { sun: { value: sunNow() }, shade: { value: new Color() }, amount: { value: 0.4 } },
    vertexShader: 'varying vec3 n; void main(){ n = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform vec3 sun; uniform vec3 shade; uniform float amount; varying vec3 n; void main(){ gl_FragColor = vec4(shade, amount * (1. - smoothstep(-.12, .1, dot(normalize(n), sun)))); }' });
  ball.add(new Mesh(new SphereGeometry(R + 0.012, 96, 64), night));

  // Stand: ring, stem and foot, as on a desk globe
  const ring = new Mesh(new TorusGeometry(R + 0.34, 0.075, 12, 120), mat('brass')); ring.rotation.y = -0.45; scene.add(ring);
  const part = (a, b, h, y, m) => { const p = new Mesh(new CylinderGeometry(a, b, h, 48), mat(m)); p.position.y = y; p.castShadow = p.receiveShadow = true; scene.add(p); };
  part(0.13, 0.13, 0.62, -4.9, 'brass'); part(1.0, 1.75, 0.34, -5.3, 'foot'); part(1.85, 1.95, 0.16, -5.55, 'brass');
  ground(9.5, 6, 0.6, -5.66, 0.4);

  const pins = places.map((p) => {
    const h = 0.28 + Math.min(p.n, 20) * 0.055, dir = at(p.lat, p.lon, 1), pin = new Group();
    pin.position.copy(dir).multiplyScalar(R); pin.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir);
    const stem = new Mesh(new CylinderGeometry(0.035, 0.035, h, 8), mat('stem')); stem.position.y = h / 2;
    const m = new MeshLambertMaterial(), head = new Mesh(new SphereGeometry(0.15, 20, 16), m); head.position.y = h; head.castShadow = true;
    pin.add(stem, head); ball.add(pin);
    return { m, head, dir, h, size: 1 };
  });

  let chosen = 0, sway = 0;
  const aim = (p) => ({ y: (-90 - p.lon) * RAD, x: p.lat * 0.62 * RAD });
  const now = aim(places[0]); let goal = { ...now };
  const w = new Vector3(), up = [];
  // Labels: the chosen place always, and any other pin on this side with room around it.
  labels.forEach((l, i) => { l.show = () => up[i]; });
  const hot = new Color(), calm = new Color();
  return {
    step(n) { chosen = n; goal = aim(places[n]); goal.y += Math.round((now.y - goal.y) / (2 * Math.PI)) * 2 * Math.PI; night.uniforms.sun.value = sunNow(); },
    advance(dt) { sway += dt; },
    draw(dt) {
      const f = 1 - Math.exp(-dt * 2.6); now.x += (goal.x - now.x) * f; now.y += (goal.y - now.y) * f;
      ball.rotation.y = now.y + Math.sin(sway * 0.22) * 0.16; tilt.rotation.x = now.x; tilt.updateMatrixWorld(true);
      const taken = [];
      [chosen, ...pins.keys()].forEach((i, k) => {
        if (k && i === chosen) return;
        const p = pins[i]; p.size += ((i === chosen ? 1.65 : 1) - p.size) * f; p.head.scale.setScalar(p.size); p.m.color.copy(i === chosen ? hot : calm);
        w.copy(p.dir).multiplyScalar(R + p.h + 0.24 * p.size).applyMatrix4(ball.matrixWorld);
        up[i] = w.z > (k ? 1.4 : 0.2) && taken.every((q) => Math.abs(q.x - w.x) > 1.9 || Math.abs(q.y - w.y) > 0.75);
        if (up[i]) taken.push(w.clone());
        if (labels[i]) labels[i].at = w.toArray();
      });
    },
    theme(dark) {
      if (dark) paint('#437f99', '#efe2c4', '#2a454f', '#5490a9'); else paint('#7db3cc', '#fcf5e3', '#4a6875', '#92c1d6');
      night.uniforms.shade.value.set(dark ? '#07141f' : '#1f3b57'); night.uniforms.amount.value = dark ? 0.46 : 0.36;
      hot.set(dark ? '#ff8177' : '#b3262d'); calm.set(dark ? '#e9c58a' : '#2f4a5e');
      return dark ? { brass: '#b3925a', foot: '#4a3b33', stem: '#c9c4b9' } : { brass: '#b88f4a', foot: '#6b4a38', stem: '#3a4541' };
    },
  };
}
