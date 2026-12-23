// The 3D pictures drawn by scripts/make-covers.mjs. A story without one uses its section's picture.
import COVERS from '../data/covers.json';
import type { Article } from './articles';
const all = COVERS as Record<string, string>;
export interface Cover { key: string; src: string; small: string; og: string; bg: string; dark: boolean }

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export function cover(key: string): Cover {
  const bg = all[key];
  if (!bg) throw new Error(`No picture for "${key}": run node scripts/make-covers.mjs`);
  // Ivory or ink text, whichever reads better on this colour.
  const l = lum(bg), dark = 1.0 / (l + 0.05) > (l + 0.05) / 0.063;
  return { key, src: `/images/covers/${key}.webp`, small: `/images/covers/${key}-600.webp`, og: `/images/covers/${key}-og.jpg`, bg, dark };
}
export const storyCover = (a: Article) => cover(a.id in all ? a.id : `section-${a.data.category}`);
