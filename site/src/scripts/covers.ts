// Turns the still 3D pictures on a page into live scenes (covers/live.js) once the page has settled.
// The still stays for readers who prefer less motion or save data, and on devices without a graphics chip.
const media = location.hash === '#media'; // used by our own screenshots, which draw in software
const boxes = [...document.querySelectorAll<HTMLElement>('[data-cover]')];
const KEY = 'motion';
const stored = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
let off = stored() === 'off' || (stored() !== 'on' && matchMedia('(prefers-reduced-motion: reduce)').matches);
let player: { pause(p: boolean): void } | undefined;

// Ask for a real graphics chip before downloading any 3D code.
const capable = () => {
  if (media) return true;
  if ((navigator as any).connection?.saveData) return false;
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return !/swiftshader|llvmpipe|software|basic render/i.test(name);
};
const label = () => document.querySelectorAll<HTMLElement>('[data-motion]').forEach((b) => { b.hidden = false; b.textContent = off ? 'Play' : 'Pause'; b.setAttribute('aria-label', off ? 'Play the animated pictures' : 'Pause the animated pictures'); });
let loading: Promise<void> | undefined;
const load = () => (loading ??= import('./covers/live.js').then(async ({ play }) => { player = await play(boxes, { media }); player!.pause(off); if (media) (window as any).covers = player; })
  .catch((e) => { console.warn('Animated pictures unavailable, showing stills:', e); }));

const begin = () => {
  if (!boxes.length || !capable()) return;
  label();
  addEventListener('click', (e) => {
    const b = (e.target as Element).closest?.('[data-motion]'); if (!b) return;
    e.preventDefault(); off = !off; try { localStorage.setItem(KEY, off ? 'off' : 'on'); } catch { /* private window */ }
    label(); if (player) player.pause(off); else if (!off) load();
  });
  if (!off) load();
};
const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(begin, { timeout: 2000 }) : setTimeout(begin, 300));
const settled = () => setTimeout(idle, 500);
if (document.readyState === 'complete') settled(); else addEventListener('load', settled, { once: true });
export {};
