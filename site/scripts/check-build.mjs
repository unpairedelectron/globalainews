// Post-build: writes Cloudflare Pages _redirects/_headers and runs SEO checks
// on every generated page. Fails the build on errors.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyRedirects, redirects, resolveRequest, staticHostRedirectLines } from '../redirects.mjs';

const SITE_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.resolve(SITE_DIR, process.env.ASTRO_OUT_DIR || 'dist');
const SITE = 'https://www.globalainews.in';

// ---- Cloudflare Pages / Netlify config
// Exact rules point at the final https://www URL and are listed before the
// apex/http splats, so Pages does not chain host and path redirects.
const lines = staticHostRedirectLines();
fs.writeFileSync(path.join(ROOT, '_redirects'), lines.join('\n') + '\n');
fs.writeFileSync(path.join(ROOT, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/_astro/*
  Cache-Control: public, max-age=31536000, immutable
/images/*
  Cache-Control: public, max-age=2592000
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/sw.js
  Cache-Control: no-cache
`);

// ---- SEO checks
const errors = [];
const warnings = [];
const files = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith('.html')) files.push(p);
  }
})(ROOT);

const titles = new Map();
const descs = new Map();
let pages = 0;
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = '/' + path.relative(ROOT, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  if (html.includes('http-equiv="refresh"')) continue; // redirect stub
  pages++;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? '';
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (!title) errors.push(`${rel}: missing <title>`);
  else if (title.length > 70 && !noindex) warnings.push(`${rel}: title ${title.length} chars`);
  if (!desc) errors.push(`${rel}: missing meta description`);
  else if ((desc.length < 70 || desc.length > 200) && !noindex) warnings.push(`${rel}: description ${desc.length} chars`);
  if (!canonical) errors.push(`${rel}: missing canonical`);
  if (h1 !== 1) errors.push(`${rel}: ${h1} <h1> elements`);
  if (!noindex) {
    if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)}`);
    titles.set(title, rel);
    if (descs.has(desc)) errors.push(`${rel}: duplicate description with ${descs.get(desc)}`);
    descs.set(desc, rel);
  }
  // Internal links and assets must resolve.
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const url = m[1];
    if (url.startsWith('//')) continue;
    const target = path.join(ROOT, decodeURIComponent(url));
    const ok = fs.existsSync(target) && (fs.statSync(target).isFile() || fs.existsSync(path.join(target, 'index.html')));
    if (!ok) errors.push(`${rel}: broken link ${url}`);
    else if (!path.extname(url) && !url.endsWith('/')) warnings.push(`${rel}: link without trailing slash ${url}`);
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(m[0])) errors.push(`${rel}: <img> without alt: ${m[0].slice(0, 80)}`);
  }
}

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const p = m[1].replace(SITE, '');
  if (!fs.existsSync(path.join(ROOT, p, 'index.html'))) errors.push(`sitemap: ${p} does not exist`);
}

function builtFile(urlPath) {
  const rel = urlPath.replace(/^\/+/, '');
  if (urlPath.endsWith('/')) return path.join(ROOT, rel, 'index.html');
  return path.join(ROOT, rel);
}

if (!fs.existsSync(path.join(ROOT, 'favicon-32.png'))) errors.push('dist/favicon-32.png is missing');
for (const [from, to] of Object.entries(redirects)) {
  const finalPath = applyRedirects(to);
  const file = builtFile(finalPath);
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) errors.push(`redirect ${from} -> ${finalPath} is not in the build (${path.relative(ROOT, file)})`);
}

// Sample the composed resolver against this build. Each legacy URL must 301
// once to a URL that itself would be served.
const FINAL_SMALL = 'https://www.globalainews.in/article/small-models-serious-workflows/';
const redirectSamples = [
  ['https://globalainews.in/article/small-models/', FINAL_SMALL],
  ['https://globalainews.in/article/small-models', FINAL_SMALL],
  ['http://globalainews.in/article/small-models/', FINAL_SMALL],
  ['https://globalainews.in/article//small-models/', FINAL_SMALL],
  ['https://www.globalainews.in/amp/article/small-models/', FINAL_SMALL],
  ['https://globalainews.in/amp/article/small-models', FINAL_SMALL],
  ['https://www.globalainews.in/favicon.ico', 'https://www.globalainews.in/favicon-32.png'],
  ['https://globalainews.in/favicon.ico', 'https://www.globalainews.in/favicon-32.png'],
  ['https://www.globalainews.in/article/', 'https://www.globalainews.in/latest/'],
  ['https://www.globalainews.in/article', 'https://www.globalainews.in/latest/'],
  ['https://globalainews.in/article/', 'https://www.globalainews.in/latest/'],
  ['https://globalainews.in/latest', 'https://www.globalainews.in/latest/'],
  ['http://www.globalainews.in/brief/', 'https://www.globalainews.in/latest/'],
];
function pageExists(slashPath) {
  const file = path.join(ROOT, slashPath.replace(/^\/+/, ''), 'index.html');
  return fs.existsSync(file);
}
for (const [from, expected] of redirectSamples) {
  const url = new URL(from);
  const decision = await resolveRequest({
    protocol: url.protocol,
    hostname: url.hostname,
    host: url.host,
    pathname: url.pathname,
    search: url.search,
  }, { pageExists });
  if (decision.type !== 'redirect' || decision.location !== expected) {
    errors.push(`redirect sample ${from}: expected ${expected}, got ${decision.type} ${decision.location || ''}`);
    continue;
  }
  const next = new URL(decision.location);
  const second = await resolveRequest({
    protocol: next.protocol,
    hostname: next.hostname,
    host: next.host,
    pathname: next.pathname,
    search: next.search,
  }, { pageExists });
  if (second.type === 'redirect') errors.push(`redirect sample ${from} still redirects to ${second.location}`);
}
const canonicalArticle = new URL(FINAL_SMALL);
const canonicalDecision = await resolveRequest({
  protocol: canonicalArticle.protocol,
  hostname: canonicalArticle.hostname,
  host: canonicalArticle.host,
  pathname: canonicalArticle.pathname,
  search: '',
}, { pageExists });
if (canonicalDecision.type !== 'serve') errors.push(`canonical article redirected: ${canonicalDecision.location || canonicalDecision.type}`);

console.log(`\nChecked ${pages} pages.`);
for (const w of warnings) console.log(`  warn  ${w}`);
for (const e of errors) console.log(`  ERROR ${e}`);
if (errors.length) { console.error(`\n${errors.length} error(s).`); process.exit(1); }
// Build timestamp: the server uses it to know when scheduled articles need a rebuild.
fs.writeFileSync(path.join(ROOT, '.build-time'), new Date().toISOString());
console.log('SEO checks passed.');
