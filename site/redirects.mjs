// Permanent (301) redirects from URLs the old site exposed. Used by
// astro.config.mjs, the Node server (server.mjs), the Cloudflare Worker
// and the generated Cloudflare Pages _redirects file, so all three hosts
// behave the same.
//
// resolveRequest() folds scheme, host, trailing-slash and alias rules into
// one absolute Location. A legacy URL must not chain through intermediate hops.

export const CANONICAL_HOST = 'www.globalainews.in';
export const APEX_HOST = 'globalainews.in';

export const redirects = {
  // Browsers request /favicon.ico even though the site ships an SVG and a PNG.
  '/favicon.ico': '/favicon-32.png',

  // The bare article index was never a page. Send it to the latest index.
  '/article/': '/latest/',

  // Short aliases the old site accepted.
  '/article/antibiotic/': '/article/ai-models-antibiotic-discovery/',
  '/article/small-models/': '/article/small-models-serious-workflows/',
  '/article/watermarking/': '/article/quiet-race-watermark-everything-ai-makes/',
  '/article/founders/': '/article/reliability-is-the-new-ai-moat/',
  '/article/india-stack/': '/article/india-ai-compute-access-2026/',
  '/article/infrastructure/': '/infrastructure/',

  // Stories withdrawn or merged during the 2026 rebuild.
  '/article/indias-public-ai-stack/': '/article/india-ai-compute-access-2026/',
  '/article/public-compute-needs-public-metrics/': '/article/india-ai-compute-access-2026/',
  '/article/founders-first-million-model-calls/': '/article/reliability-is-the-new-ai-moat/',
  '/article/new-geography-of-compute/': '/infrastructure/',
  '/research/india-ai-compute-2026/': '/article/india-ai-compute-access-2026/',

  // Merged by the 12 Dec 2026 content audit.
  '/wire/bis-remote-access-rule-published/': '/article/us-remote-compute-export-controls-india/',
  '/article/bis-remote-access-rule-published/': '/article/us-remote-compute-export-controls-india/',
  '/reports/indiaai-vs-commercial-cloud/': '/trackers/gpu-prices/',
  '/article/indiaai-vs-commercial-cloud/': '/trackers/gpu-prices/',

  // Old section and utility routes.
  '/brief/': '/latest/',
  '/archive/': '/latest/',
  '/signals/': '/latest/',
  '/essays/': '/latest/',
  '/topics/': '/latest/',
  '/data/': '/latest/',
  '/ask/': '/latest/',
  '/search/': '/latest/',
  '/topic/ai/': '/latest/',
  '/topic/india/': '/india/',
  '/industry/': '/business/',
  '/about/': '/about-us/',
  '/contact/': '/contact-us/',
  '/code-of-ethics/': '/editorial-policy/',
  '/privacy-policy/': '/privacy/',
  '/terms-of-use/': '/terms/',
  '/insights/': '/',
  '/sign-in/': '/',
  '/sign-up/': '/',
  '/admin/release/': '/',
  '/rss.xml': '/feed.xml',
  '/rss/': '/feed.xml',

  // Old root-level guides still listed in Search Console.
  '/chatgpt-vs-claude-vs-gemini-2026/': '/reports/ai-assistants-compared/',
  '/midjourney-vs-dalle-vs-stable-diffusion-2026/': '/reports/ai-image-tools-compared/',
  '/generative-ai-adoption-statistics/': '/trackers/',
  '/ai-industry-statistics-2026/': '/trackers/',
};

// URLs from the old site whose content was removed for good (the auto-generated
// /article/<uuid>/<slug> news pages). They answer 410 Gone so Google drops them
// quickly instead of re-crawling them as low-quality pages.
export const gonePatterns = [
  /^\/article\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(\/|$)/i,
];

// Prefix rules: /amp/article/<slug>/ -> /article/<slug>/
// resolveRequest() then applies exact aliases, so an AMP alias does not
// stop on the intermediate /article/<slug>/ URL.
export const prefixRedirects = [['/amp/article/', '/article/']];

const MAX_REDIRECTS = 12;

export function normalizePath(pathname) {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  path = path.replace(/\/{2,}/g, '/');
  return path || '/';
}

export function hasExtension(pathname) {
  const last = pathname.slice(pathname.lastIndexOf('/') + 1);
  const dot = last.lastIndexOf('.');
  return dot > 0;
}

function lookupRedirect(path) {
  if (Object.prototype.hasOwnProperty.call(redirects, path)) return redirects[path];
  const slashed = path.endsWith('/') ? path : `${path}/`;
  if (slashed !== path && Object.prototype.hasOwnProperty.call(redirects, slashed)) return redirects[slashed];
  if (path.endsWith('/') && path.length > 1) {
    const stripped = path.slice(0, -1);
    if (Object.prototype.hasOwnProperty.call(redirects, stripped)) return redirects[stripped];
  }
  return undefined;
}

// Follow exact and prefix rules until the path is stable.
export function applyRedirects(pathname) {
  let path = normalizePath(pathname);
  for (let i = 0; i < MAX_REDIRECTS; i++) {
    const exact = lookupRedirect(path);
    if (exact) {
      const next = normalizePath(exact);
      if (next === path) return path;
      path = next;
      continue;
    }
    let prefixed = false;
    for (const [from, to] of prefixRedirects) {
      const slashed = path.endsWith('/') ? path : `${path}/`;
      const basis = path.startsWith(from) ? path : (slashed.startsWith(from) ? slashed : null);
      if (!basis) continue;
      const rest = basis.slice(from.length).replace(/\/?$/, '/');
      const next = normalizePath(`${to}${rest}`);
      if (next === path) return path;
      path = next;
      prefixed = true;
      break;
    }
    if (!prefixed) return path;
  }
  return path;
}

export function isGonePath(pathname) {
  const path = normalizePath(pathname);
  return gonePatterns.some((re) => re.test(path));
}

function publicOrigin(hostname, canonicalHost, apexHost) {
  if (hostname === apexHost || hostname === canonicalHost) return `https://${canonicalHost}`;
  if (typeof hostname === 'string' && hostname.endsWith('.workers.dev')) return `https://${hostname}`;
  return null;
}

const TRAILING_JUNK = /(?:[)\]}.,;:!*'_~]|%(?:20|22|27|29|2A|3E|5D|7D|60|E2%80%9[0-9A-F]|E2%80%A6))+\/?$/i;

// Decide the single response for a request: redirect to the final canonical
// URL, 410, or serve the path. `pageExists` receives a trailing-slash path
// and reports whether that page's index.html is in the build. It is how
// extensionless URLs gain a trailing slash without a second hop, and without
// redirecting unknown paths to a slashed 404.
export async function resolveRequest(input, opts = {}) {
  const canonicalHost = opts.canonicalHost || CANONICAL_HOST;
  const apexHost = opts.apexHost || APEX_HOST;
  const search = input.search || '';
  let path = applyRedirects(input.pathname);

  if (isGonePath(path) || isGonePath(input.pathname)) return { type: 'gone', pathname: path };

  if (!path.endsWith('/') && !hasExtension(path) && opts.pageExists) {
    const slashed = `${path}/`;
    if (await opts.pageExists(slashed)) {
      path = applyRedirects(slashed);
      if (isGonePath(path)) return { type: 'gone', pathname: path };
    }
  }

  // Links pasted into chats and posts pick up the punctuation after them: "/article/x/)" or "/article/x/**".
  // Only when nothing exists at the address, and only if the cleaned address is a real page.
  if (opts.pageExists && TRAILING_JUNK.test(path) && !(await opts.pageExists(path.endsWith('/') ? path : `${path}/`))) {
    const clean = `${path.replace(TRAILING_JUNK, '').replace(/\/+$/, '')}/`;
    if (clean !== '/' && (await opts.pageExists(clean))) path = applyRedirects(clean);
  }

  const origin = publicOrigin(input.hostname, canonicalHost, apexHost)
    ?? `${input.protocol === 'https:' ? 'https' : 'http'}://${input.host || input.hostname}`;
  const location = `${origin}${path}${search}`;
  const current = `${input.protocol === 'https:' ? 'https' : 'http'}://${input.host || input.hostname}${input.pathname}${search}`;
  if (location !== current) return { type: 'redirect', location, pathname: path };
  return { type: 'serve', pathname: path };
}

// Cloudflare Pages / Netlify _redirects. Exact aliases are listed before
// splats, and every destination is the final https://www URL, so host,
// scheme and path rules do not chain. The apex and http catch-alls only
// match URLs that are already at their final path.
export function staticHostRedirectLines() {
  const lines = [];
  const seen = new Set();
  const add = (from, to, code = '301!') => {
    const line = `${from} ${to} ${code}`;
    if (seen.has(line)) return;
    seen.add(line);
    lines.push(line);
  };
  const absolute = (pathname) => `https://${CANONICAL_HOST}${applyRedirects(pathname)}`;

  for (const from of Object.keys(redirects)) {
    const target = absolute(from);
    const sources = [from];
    if (from.endsWith('/') && from.length > 1) sources.push(from.slice(0, -1));
    if (from.startsWith('/article/')) {
      const amp = `/amp${from}`;
      sources.push(amp);
      if (amp.endsWith('/') && amp.length > 1) sources.push(amp.slice(0, -1));
    }
    for (const source of sources) add(source, target);
  }

  for (const [from, to] of prefixRedirects) {
    add(`${from}*`, `https://${CANONICAL_HOST}${to}:splat`);
  }

  add(`http://${APEX_HOST}/*`, `https://${CANONICAL_HOST}/:splat`);
  add(`https://${APEX_HOST}/*`, `https://${CANONICAL_HOST}/:splat`);
  add(`http://${CANONICAL_HOST}/*`, `https://${CANONICAL_HOST}/:splat`);
  return lines;
}
