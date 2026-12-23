// Shared machinery for every 3D header: renderer, light, theme colours,
// camera moves between views, labels, dragging, pausing and performance fallbacks.
// A scene passes build(kit), which adds its objects and returns { advance(dt), draw(dt, t), theme(dark) }
// and, optionally, step(n) to react when the reader picks a view. `data` is the page's own numbers.
// A label may be given show(), which then decides alone when it is visible.
import {
  AmbientLight, BoxGeometry, BufferGeometry, CanvasTexture, CatmullRomCurve3, DirectionalLight, EdgesGeometry, HemisphereLight,
  LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, PCFShadowMap, PerspectiveCamera,
  PlaneGeometry, Scene, SRGBColorSpace, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';

const v = (a) => new Vector3(...a);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function startScene(canvas, { views: viewsIn, build, data = {}, labels = [], onCount = () => {}, still = false, anyGpu = false, fit = 1.24 }) {
  const views = typeof viewsIn === 'function' ? viewsIn() : viewsIn;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power',
    // Software rendering would block the page: throw instead, and the still image stays.
    failIfMajorPerformanceCaveat: !anyGpu });
  // Some browsers do not report software rendering as a caveat, so check the name too.
  const gl = renderer.getContext();
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  if (!anyGpu && /swiftshader|llvmpipe|software|basic render/i.test(gpu)) { renderer.dispose(); throw new Error('No GPU'); }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  const camera = new PerspectiveCamera(27, 1, 0.1, 80);

  // Named materials: a scene's theme() returns { name: colour } for light or dark.
  const mats = {};
  const mat = (name, opts = {}) => (mats[name] ??= new MeshLambertMaterial({ polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2, ...opts }));
  const line = new LineBasicMaterial(), tileLine = new LineBasicMaterial();
  const hemi = new HemisphereLight(0xffffff, 0xffffff, 1.5);
  const sun = new DirectionalLight(0xffffff, 2.1);
  sun.position.set(-6, 12, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow, { radius: 3, bias: -0.0006, normalBias: 0.02 });
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 10, bottom: -10, near: 1, far: 34 });
  scene.add(hemi, new AmbientLight(0xffffff, 0.55), sun);

  const box = (w, h, d, m, x, y, z, { edges = false, cast = true, parent = scene } = {}) => {
    const mesh = new Mesh(new BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast; mesh.receiveShadow = true;
    if (edges) mesh.add(new LineSegments(new EdgesGeometry(mesh.geometry), line));
    parent.add(mesh);
    return mesh;
  };
  const tube = (pts, r, m, parent = scene) => {
    const curve = new CatmullRomCurve3(pts.map(v), false, 'catmullrom', 0.08);
    const mesh = new Mesh(new TubeGeometry(curve, 72, r, 10), m);
    mesh.castShadow = true;
    parent.add(mesh);
    return curve;
  };
  // The tiled base every scene stands on, with a soft shadow so it sits on the page.
  const ground = (w, d, x, y, z) => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 8, 64, 64, 64);
    gr.addColorStop(0, 'rgba(0,0,0,.34)'); gr.addColorStop(0.6, 'rgba(0,0,0,.16)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const m = new Mesh(new BoxGeometry(w, 0.001, d), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false }));
    m.position.set(x, y, z); m.renderOrder = -1; scene.add(m);
  };
  const slab = (w, d, cx, cz) => {
    box(w, 0.3, d, mat('floor'), cx, -0.15, cz, { edges: true, cast: false });
    const pts = [], x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2;
    for (let x = Math.ceil(x0 + 0.3); x < x1; x++) pts.push(new Vector3(x, 0.004, z0), new Vector3(x, 0.004, z1));
    for (let z = Math.ceil(z0 + 0.3); z < z1; z++) pts.push(new Vector3(x0, 0.004, z), new Vector3(x1, 0.004, z));
    scene.add(new LineSegments(new BufferGeometry().setFromPoints(pts), tileLine));
    ground(w * 1.35, d * 1.43, cx + 0.3, -0.42, cz + 0.3);
  };
  // A flat sign facing the front. set(lines) redraws only when something changed.
  const signs = [];
  const sign = (w, h, x, y, z, { parent = scene, font = 'sans', align = 'center', px = 150, floor = false } = {}) => {
    const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px);
    const g = c.getContext('2d'), map = new CanvasTexture(c); map.colorSpace = SRGBColorSpace; map.anisotropy = 8;
    const mesh = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map, transparent: true }));
    mesh.position.set(x, y, z); parent.add(mesh);
    let key = '', lines = [];
    const paint = () => {
      g.clearRect(0, 0, c.width, c.height); g.textBaseline = 'middle'; g.textAlign = align;
      const total = lines.reduce((s, l) => s + l.size * 1.2, 0); let yy = c.height / 2 - (total * px) / 2;
      for (const l of lines) {
        let size = l.size * px; const face = font === 'serif' ? '"Source Serif 4", Georgia, serif' : 'Inter, Arial, sans-serif';
        g.font = `${l.weight ?? 600} ${size}px ${face}`;
        const fit = (c.width * 0.94) / g.measureText(l.text).width; if (fit < 1) { size *= fit; g.font = `${l.weight ?? 600} ${size}px ${face}`; }
        g.fillStyle = l.color; yy += l.size * 0.6 * px; g.fillText(l.text, align === 'left' ? c.width * 0.03 : c.width / 2, yy); yy += l.size * 0.6 * px;
      }
      map.needsUpdate = true;
    };
    signs.push(paint);
    // floor: lie almost flat, like a caption in front of an exhibit
    if (floor) mesh.rotation.x = -1.22;
    return { mesh, set(next) { const k = JSON.stringify(next); if (k !== key) { key = k; lines = next; paint(); } } };
  };

  const made = build({ data, labels, still, scene, camera, ground, mat, mats, box, tube, slab, sign, line, dummy: new Object3D(), onCount });
  document.fonts?.ready.then(() => { signs.forEach((p) => p()); wake(); });

  const theme = () => {
    const dark = getComputedStyle(document.documentElement).colorScheme === 'dark';
    // The model keeps its bright materials on the dark page too, like a lit exhibit in a dim room.
    for (const [n, c] of Object.entries(made.theme(false, dark))) mats[n]?.color.set(c);
    line.color.set('#3a4541'); tileLine.color.set('#ddd6c9'); hemi.groundColor.set('#d9d2c4');
    hemi.intensity = dark ? 1.35 : 1.6; sun.intensity = dark ? 1.75 : 1.9;
  };
  theme();

  // --- Camera --------------------------------------------------------------
  let maxRatio = 2, slow = 0;
  let W = 1, H = 1, step = 0, from = null, move = 1, yaw = 0, pitchBy = 0, yawTo = 0, pitchTo = 0;
  const up = new Vector3(0, 1, 0), pos = v(views[0].pos), look = v(views[0].at);
  const resize = () => {
    W = canvas.clientWidth || 1; H = canvas.clientHeight || 1;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, maxRatio)); renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
  };
  const place = (dt) => {
    if (move < 1) { move = still ? 1 : Math.min(1, move + dt / 1.7); const e = ease(move); pos.lerpVectors(from.pos, v(views[step].pos), e); look.lerpVectors(from.look, v(views[step].at), e); }
    const f = 1 - Math.exp(-dt * 8); yaw += (yawTo - yaw) * f; pitchBy += (pitchTo - pitchBy) * f;
    // Step back on narrow canvases so the model always fits across.
    const off = pos.clone().sub(look).multiplyScalar(Math.max(1, fit / camera.aspect));
    off.applyAxisAngle(up, yaw); off.y = Math.max(0.6, off.y + pitchBy * off.length());
    camera.position.copy(look).add(off); camera.lookAt(look);
  };
  const p3 = new Vector3();
  const drawLabels = () => {
    const placed = []; // on a narrow screen a label moves up a row rather than cover its neighbour
    for (const l of labels) {
      const on = l.show ? l.show(step) : l.steps.includes(step) && move > 0.85; l.el.classList.toggle('on', on); if (!on) continue;
      p3.set(...l.at).project(camera);
      const half = l.el.offsetWidth / 2 + 4;
      const x = Math.min(W - half, Math.max(half, (p3.x * 0.5 + 0.5) * W));
      const h = l.el.offsetHeight; let y = Math.max(h, (-p3.y * 0.5 + 0.5) * H);
      const clash = (at) => placed.find((q) => Math.abs(q.x - x) < q.half + half - 4 && Math.abs(q.y - at) < h + 3);
      const clear = (at, dir) => { for (let hit; (hit = clash(at));) at = hit.y + dir * (h + 3); return at; };
      const up = clear(y, -1); y = up >= h ? up : clear(y, 1);
      placed.push({ x, y, half });
      l.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
    }
  };

  // --- Loop ----------------------------------------------------------------
  let raf = 0, last = 0, t = 3, seen = true, paused = still;
  const advance = (dt) => { t += dt; made.advance(dt, t); };
  const frame = (dt) => { place(dt); made.draw(dt, t); drawLabels(); renderer.render(scene, camera); };
  const tick = (now) => {
    raf = 0; const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now; // frame times can lag behind wake()
    if (!paused) advance(dt);
    // Thirty slow frames in a row: draw at a lower resolution.
    slow = dt > 0.034 ? slow + 1 : 0;
    if (slow > 30 && maxRatio > 1) { maxRatio = 1; slow = 0; resize(); }
    frame(dt); queue();
  };
  const moving = () => !paused || move < 1 || Math.abs(yawTo - yaw) + Math.abs(pitchTo - pitchBy) > 0.002;
  const queue = () => { if (!raf && seen && !document.hidden && moving()) raf = requestAnimationFrame(tick); };
  function wake() { last = performance.now(); if (!raf && seen && !document.hidden) raf = requestAnimationFrame(tick); }

  new ResizeObserver(() => { resize(); if (!raf) frame(0); }).observe(canvas);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', wake);
  new MutationObserver(() => { theme(); wake(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { theme(); wake(); });

  // Drag sideways to turn the model; vertical swipes still scroll the page.
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: yawTo, pitch: pitchTo }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { if (!drag) return; yawTo = Math.max(-0.9, Math.min(0.7, drag.yaw - (e.clientX - drag.x) * 0.005)); if (e.pointerType === 'mouse') pitchTo = Math.max(-0.28, Math.min(0.35, drag.pitch + (e.clientY - drag.y) * 0.002)); wake(); });
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { drag = null; });

  made.step?.(0);
  resize(); frame(0); wake();
  return {
    go(n) { made.step?.(n); from = { pos: pos.clone(), look: look.clone() }; step = n; move = 0; yawTo = 0; pitchTo = 0; wake(); },
    pause(p) { paused = p; wake(); },
    // Used by scripts/make-stage-stills.mjs to draw the still images frame by frame.
    render(dt) { cancelAnimationFrame(raf); raf = 0; seen = false; advance(dt); frame(dt); },
  };
}
