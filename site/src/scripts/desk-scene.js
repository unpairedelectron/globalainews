// The 3D header of the Data Desk: capex guidance, H100 prices and a live countdown, all drawn from
// our trackers (data.capex, data.prices, data.shutdowns). Bar heights start at zero and are to scale.
import { startScene } from './scene-kit.js';

const VIEWS = [
  { pos: [4.4, 10.2, 25.6], at: [0.1, 1.15, 0.3] },
  { pos: [-3.6, 4.8, 11.6], at: [-5.35, 1.55, -0.2] },
  { pos: [1.6, 4.8, 12.6], at: [-0.1, 1.55, -0.2] },
  { pos: [7.2, 4.2, 10.8], at: [5.4, 1.6, -0.2] },
];
export const start = (canvas, opts) => startScene(canvas, { ...opts, views: VIEWS, build });

function build({ mat, box, slab, sign, data }) {
  slab(17.2, 8, 0, 0.3);
  const ink = {}, H = 3.1, bars = [];
  const chart = (cx, step, rows, main, max, label) => {
    box(rows.length * step + 0.5, 0.14, 2.9, mat('plinth'), cx, 0.07, 0.05, { edges: true });
    rows.forEach((r, i) => {
      const x = cx + (i - (rows.length - 1) / 2) * step, h = ((r.min ?? r.v) / max) * H;
      const parts = [box(step * 0.68, 1, 0.9, mat(main), x, 0, -0.55, { edges: true })];
      if (r.max > r.min) parts.push(box(step * 0.68, 1, 0.9, mat(`${main}2`), x, 0, -0.55, { edges: true }));
      const s = sign(step * 0.98, 0.72, x, 0.27, 0.98, { px: 230, floor: true });
      bars.push({ parts, h, top: r.max > r.min ? ((r.max - r.min) / max) * H : 0, grow: 1, chart: main, s, i, text: () => s.set([{ text: label(r), size: 0.27, color: ink.main }, { text: r.name, size: 0.2, weight: 500, color: ink.soft }]) });
    });
  };
  chart(-5.4, 1.12, data.capex, 'spend', 220, (r) => `$${r.max}bn`);
  chart(-0.1, 1.0, data.prices, 'price', Math.max(...data.prices.map((p) => p.v)), (r) => `₹${r.v}`);

  // Tear-off calendar
  const CX = 5.5;
  box(4.4, 0.14, 2.6, mat('plinth'), CX, 0.07, -0.1, { edges: true });
  box(3.5, 3.1, 0.3, mat('paper'), CX, 1.75, -0.5, { edges: true }); box(3.5, 0.62, 0.36, mat('head'), CX, 3.05, -0.5, { edges: true });
  for (const s of [-1, 1]) box(0.14, 0.42, 0.14, mat('ring'), CX + s * 0.95, 3.38, -0.32);
  const head = sign(3.3, 0.5, CX, 3.05, -0.31, { px: 190 }), num = sign(3.3, 1.3, CX, 2.0, -0.34, { px: 190, font: 'serif' }), foot = sign(3.3, 0.95, CX, 0.82, -0.34, { px: 190 });

  let wait = 9, picked = 0;
  return {
    step(n) { picked = n; wait = 0; for (const b of bars) if ((n === 1 && b.chart === 'spend') || (n === 2 && b.chart === 'price')) b.grow = 0; },
    advance(dt) { wait += dt; for (const b of bars) if (wait > 0.7 + b.i * 0.16 || !picked) b.grow = Math.min(1, b.grow + dt / 0.8); },
    draw() {
      for (const b of bars) {
        const e = 1 - (1 - b.grow) ** 3, h = Math.max(0.01, b.h * e); b.parts[0].scale.y = h; b.parts[0].position.y = 0.14 + h / 2;
        if (b.parts[1]) { const k = Math.max(0.01, b.top * e); b.parts[1].scale.y = k; b.parts[1].position.y = 0.14 + h + k / 2; }
        b.text();
      }
      const next = data.shutdowns.find((s) => Date.parse(`${s.date}T00:00:00Z`) > Date.now()); if (!next) return;
      const left = Math.floor((Date.parse(`${next.date}T00:00:00Z`) - Date.now()) / 1000), p = (n) => String(n).padStart(2, '0');
      head.set([{ text: new Date(`${next.date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), size: 0.3, color: ink.on }]);
      num.set([{ text: `${Math.floor(left / 86400)} days`, size: 0.72, weight: 700, color: ink.main }, { text: `${p(Math.floor(left / 3600) % 24)}:${p(Math.floor(left / 60) % 60)}:${p(left % 60)}`, size: 0.36, weight: 500, color: ink.soft }]);
      foot.set([{ text: next.what, size: 0.27, color: ink.main }, { text: next.what.includes(' and ') ? 'stop working' : 'stops working', size: 0.23, weight: 500, color: ink.soft }]);
    },
    theme(dark) {
      Object.assign(ink, dark ? { main: '#f1ece2', soft: '#c9c5bb', on: '#201010' } : { main: '#202321', soft: '#55524b', on: '#ffffff' });
      return dark ? { floor: '#312a29', plinth: '#473b39', spend: '#7fc4ab', spend2: '#456a5e', price: '#f0a25c', paper: '#453d3b', head: '#ea756a', ring: '#c9c4b9' }
        : { floor: '#f7f0e8', plinth: '#ead9d2', spend: '#1d6650', spend2: '#a9cbbe', price: '#c25a0a', paper: '#fffdf8', head: '#b3262d', ring: '#5d6461' };
    },
  };
}
