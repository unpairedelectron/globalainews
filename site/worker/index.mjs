// Cloudflare Worker for www.globalainews.in. Serves the static Astro build in
// ./dist (Workers static assets) and reproduces server.mjs request handling:
// - apex -> www canonical host redirect (301)
// - 301 redirects for every old URL (redirects.mjs, shared with server.mjs)
// - 410 Gone for removed URLs and the retired /api/* backend
// - trailing-slash normalisation (301), real 404 status
// - cache and security headers identical to server.mjs
// - /healthz and /build-info.json
// Scheduled publishing and content sync are done by GitHub Actions
// (.github/workflows/deploy-cloudflare.yml), which rebuilds and redeploys.
import { redirects, prefixRedirects, gonePatterns } from '../redirects.mjs';

const CANONICAL_HOST = 'www.globalainews.in';
const APEX_HOST = 'globalainews.in';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

function ext(pathname) {
  const last = pathname.slice(pathname.lastIndexOf('/') + 1);
  const dot = last.lastIndexOf('.');
  return dot > 0 ? last.slice(dot).toLowerCase() : '';
}

function cacheControl(file) {
  if (file === '/sw.js') return 'no-cache';
  if (file.startsWith('/_astro/')) return 'public, max-age=31536000, immutable';
  if (/\.(woff2|webp|avif|png|jpe?g|svg|ico)$/i.test(file)) return 'public, max-age=2592000';
  if (/\.xml$/i.test(file)) return 'public, max-age=900';
  return 'public, max-age=300, must-revalidate';
}

function redirect(location, code = 301) {
  return new Response(null, {
    status: code,
    headers: { Location: location, 'Cache-Control': 'public, max-age=3600', ...SECURITY_HEADERS },
  });
}

// Fetch one exact file from the asset store (html_handling is "none").
async function asset(env, request, file) {
  const url = new URL(request.url);
  url.pathname = file;
  url.search = '';
  const res = await env.ASSETS.fetch(new Request(url, request));
  return res.status === 200 || res.status === 304 ? res : null;
}

// server.mjs resolveFile(): a file, or a directory's index.html.
async function resolve(env, request, pathname) {
  if (pathname.endsWith('/')) {
    const file = `${pathname}index.html`;
    const res = await asset(env, request, file);
    return res && { res, file };
  }
  let res = await asset(env, request, pathname);
  if (res) return { res, file: pathname };
  const file = `${pathname}/index.html`;
  res = await asset(env, request, file);
  return res && { res, file };
}

function finish(res, file, status) {
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
  const type = TYPES[ext(file)];
  if (type) headers.set('Content-Type', type);
  headers.set('Cache-Control', status === 200 || status === 304 ? cacheControl(file) : 'no-store');
  if (status !== 200 && status !== 304) { headers.delete('ETag'); headers.delete('Last-Modified'); }
  return new Response(res.body, { status, headers });
}

async function notFound(env, request, status) {
  const res = await env.ASSETS.fetch(new Request(new URL('/404.html', request.url), { headers: request.headers }));
  // Never answer 304 for an error page.
  const body = res.status === 200 ? res : await env.ASSETS.fetch(new URL('/404.html', request.url));
  return finish(body, '/404.html', status);
}

// Cron Trigger (wrangler.jsonc "triggers"): GitHub's own schedule fires too
// rarely for scheduled publishing, so every 15 minutes the Worker asks GitHub
// to run the deploy workflow in "only if due" mode. The workflow decides
// whether an article is due; usually it exits without deploying.
const DISPATCH_URL =
  'https://api.github.com/repos/unpairedelectron/globalainews/actions/workflows/deploy-cloudflare.yml/dispatches';

async function dispatchDeploy(env) {
  if (!env.GITHUB_DISPATCH_TOKEN) {
    console.log('[cron] GITHUB_DISPATCH_TOKEN not set; skipping');
    return;
  }
  const res = await fetch(DISPATCH_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.GITHUB_DISPATCH_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'global-ai-news-worker-cron',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ ref: 'main', inputs: { only_if_due: 'true' } }),
  });
  if (res.status === 204) console.log('[cron] deploy workflow dispatched (only if due)');
  else console.error(`[cron] dispatch failed: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
}

export default {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(dispatchDeploy(env));
  },

  async fetch(request, env) {
    const res = await handle(request, env);
    // The *.workers.dev address serves the same site; keep it out of search indexes.
    if (!new URL(request.url).hostname.endsWith('.workers.dev')) return res;
    const out = new Response(res.body, res);
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return out;
  },
};

async function handle(request, env) {
  {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    const url = new URL(request.url);

    if (url.pathname === '/healthz') {
      return new Response('ok', { headers: { 'Content-Type': 'text/plain' } });
    }
    if (url.pathname === '/build-info.json') {
      return new Response(JSON.stringify({
        buildTime: env.BUILD_TIME || new Date(0).toISOString(),
        contentSync: { sha: env.GIT_SHA || null, result: 'deployed by GitHub Actions' },
        host: 'cloudflare-workers',
      }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
    }

    // Canonical host (apex -> www). Cloudflare enforces HTTPS.
    if (url.hostname === APEX_HOST) {
      return redirect(`https://${CANONICAL_HOST}${url.pathname}${url.search}`);
    }

    const pathname = url.pathname.replace(/\/{2,}/g, '/');
    // Repeated slashes: the Replit proxy redirected these; do the same with a 301.
    if (pathname !== url.pathname) return redirect(pathname + url.search);
    const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`;

    const target = redirects[pathname] || redirects[withSlash];
    if (target) return redirect(target + url.search);
    for (const [from, to] of prefixRedirects) {
      if (pathname.startsWith(from)) {
        const rest = pathname.slice(from.length).replace(/\/?$/, '/');
        return redirect(to + rest);
      }
    }

    // Removed pages and the retired Replit API backend: 410 Gone.
    if (pathname === '/api' || pathname.startsWith('/api/') || gonePatterns.some((re) => re.test(pathname))) {
      return notFound(env, request, 410);
    }

    if (!pathname.endsWith('/') && !ext(pathname)) {
      if (await asset(env, request, `${withSlash}index.html`)) return redirect(withSlash + url.search);
    }

    const hit = await resolve(env, request, pathname);
    if (hit) return finish(hit.res, hit.file, hit.res.status);
    return notFound(env, request, 404);
  }
}
