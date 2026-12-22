// Light-theme section colours, read from the design tokens in src/styles/global.css.
import fs from 'node:fs';
const css = fs.readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
export const SECTION_COLORS = Object.fromEntries([...css.slice(0, css.indexOf('/* Dark theme')).matchAll(/--sec-([a-z]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
