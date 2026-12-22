// TEMPORARY (added 22 Dec 2026; delete once Search Console no longer lists these).
// Old URLs Google still remembers from the pre-rebuild site. Each now answers 410
// or 301, but Google last fetched them before that. A sitemap asks it to look
// again. Submit it by hand in Search Console; it is deliberately not in
// robots.txt or the main sitemap.
import { absolute } from '../lib/articles';

const REMOVED: [path: string, changed: string][] = [
  ['/article/ca81c201-4a2e-4e7c-9da9-5607f8b66ce7/top-10-ai-tools-transform-your-content', '2026-11-17'],
  ['/chatgpt-vs-claude-vs-gemini-2026', '2026-11-17'],
  ['/generative-ai-adoption-statistics', '2026-11-17'],
  ['/ai-industry-statistics-2026', '2026-11-17'],
  ['/midjourney-vs-dalle-vs-stable-diffusion-2026', '2026-11-17'],
  ['/article/7abb77b1-a67a-4330-9a06-3f4c46225ac7', '2026-11-17'],
  ['/article/7abb77b1-a67a-4330-9a06-3f4c46225ac7/vinesh-phogat-ignites-olympic-dream-ending-retirement-emotional-return', '2026-11-17'],
  ['/article/ad236454-5155-41b4-9fad-4d36870cd7fb', '2026-11-17'],
  ['/article/ad236454-5155-41b4-9fad-4d36870cd7fb/ukrainian-president-meet-u-s-envoys-berlin-continue-peace-talks', '2026-11-17'],
  ['/article/f9eae41a-4ad3-4785-accb-ff22cbc790f5', '2026-11-17'],
  ['/article/f9eae41a-4ad3-4785-accb-ff22cbc790f5/welcome-our-age-impunity---icc-prosecuting-atrocities-rare-feat-simon-tisdall', '2026-11-17'],
  ['/article/da96741a-2fa8-4fbc-a4b6-328da3c59b53', '2026-11-17'],
  ['/article/da96741a-2fa8-4fbc-a4b6-328da3c59b53/bondi-beach-attack-fresh-details-reveal-sajid-akram-s-roots-hyderabad-migrated', '2026-11-17'],
  ['/article/8d485100-e2e1-4381-8cb7-6bed6a08e412', '2026-11-17'],
  ['/article/8d485100-e2e1-4381-8cb7-6bed6a08e412/los-angeles-year-s-eve-attack-plot-foiled-fbi-flags-far-left-pro-palestinian', '2026-11-17'],
  ['/article/b2f7112c-7d1d-48c6-aa35-28653a988c18', '2026-11-17'],
  ['/article/b2f7112c-7d1d-48c6-aa35-28653a988c18/ex-nascar-driver-biffle-family-3-others-killed', '2026-11-17'],
  ['/article/9571c36c-2e3e-48e3-a539-777fc96de80a', '2026-11-17'],
  ['/article/9571c36c-2e3e-48e3-a539-777fc96de80a/selena-gomez-benny-blanco-reveal-whimsical-christmas', '2026-11-17'],
  ['/reports/indiaai-vs-commercial-cloud/', '2026-12-12'],
];

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${REMOVED.map(([p, d]) => `  <url><loc>${absolute(p)}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
