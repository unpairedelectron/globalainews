// Single-hop redirect resolution. Every legacy URL the Worker would see must
// 301 once to the final https URL, and that URL must not redirect again.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker, { handle } from '../worker/index.mjs';
import { applyRedirects, redirects, staticHostRedirectLines } from '../redirects.mjs';

const WWW = 'https://www.globalainews.in';
const FINAL = `${WWW}/article/small-models-serious-workflows/`;

function assetPath(urlPath) {
  return urlPath.endsWith('/') ? `${urlPath}index.html` : urlPath;
}

function mockEnv(paths) {
  const files = new Set(paths);
  return {
    ASSETS: {
      async fetch(request) {
        const path = new URL(request.url).pathname;
        if (files.has(path)) {
          return new Response('ok', { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
        }
        return new Response('missing', { status: 404 });
      },
    },
    BUILD_TIME: '2026-12-10T00:00:00Z',
  };
}

const files = new Set(['/404.html', '/index.html', '/latest/index.html', '/favicon-32.png', '/feed.xml']);
for (const to of Object.values(redirects)) files.add(assetPath(applyRedirects(to)));
for (const page of ['/latest/', '/privacy/', '/glossary/', '/about-us/', '/india/', '/business/', '/contact-us/']) {
  files.add(assetPath(page));
}
const env = mockEnv(files);

async function oneHop(url, { expectStatus = 200 } = {}) {
  const first = await handle(new Request(url), env);
  assert.equal(first.status, 301, `${url} status`);
  const loc = first.headers.get('location');
  assert.equal(typeof loc, 'string', url);
  assert.ok(loc.startsWith('https://'), `${url} -> ${loc}`);
  assert.equal(first.headers.get('cache-control'), 'public, max-age=3600', url);
  assert.equal(first.headers.get('x-content-type-options'), 'nosniff', url);
  const second = await handle(new Request(loc), env);
  assert.ok(second.status !== 301 && second.status !== 302 && second.status !== 307 && second.status !== 308, `${url} -> ${loc} -> ${second.headers.get('location')}`);
  assert.equal(second.status, expectStatus, `${url} -> ${loc}`);
  return loc;
}

test('alias, host, scheme and slash rules resolve in one 301', async () => {
  for (const from of Object.keys(redirects)) {
    const variants = [
      `https://globalainews.in${from}`,
      `https://www.globalainews.in${from}`,
      `http://globalainews.in${from}`,
      `http://www.globalainews.in${from}`,
    ];
    if (from.endsWith('/') && from.length > 1) {
      variants.push(`https://globalainews.in${from.slice(0, -1)}`);
      variants.push(`http://www.globalainews.in${from.slice(0, -1)}?x=1`);
    }
    if (from.startsWith('/article/')) {
      variants.push(`https://globalainews.in/amp${from}`);
      variants.push(`https://www.globalainews.in/amp${from.slice(0, -1)}`);
    }
    for (const url of variants) {
      const loc = await oneHop(url);
      const got = new URL(loc);
      const source = new URL(url);
      assert.equal(got.origin, WWW, url);
      assert.equal(got.pathname, applyRedirects(source.pathname), url);
      assert.equal(applyRedirects(got.pathname), got.pathname, url);
      assert.equal(got.search, source.search, url);
    }
  }
});

test('the small-models apex chain, favicon and bare /article/ land in one hop', async () => {
  const cases = [
    ['https://globalainews.in/article/small-models/', FINAL],
    ['http://globalainews.in/article/small-models/', FINAL],
    ['https://globalainews.in/article/small-models', FINAL],
    ['https://globalainews.in/article//small-models/', FINAL],
    ['https://www.globalainews.in/amp/article/small-models/', FINAL],
    ['http://globalainews.in/amp/article/small-models', FINAL],
    ['https://www.globalainews.in/favicon.ico', `${WWW}/favicon-32.png`],
    ['http://globalainews.in/favicon.ico', `${WWW}/favicon-32.png`],
    ['https://www.globalainews.in/article/', `${WWW}/latest/`],
    ['https://globalainews.in/article', `${WWW}/latest/`],
    ['https://globalainews.in/latest', `${WWW}/latest/`],
    ['http://www.globalainews.in/privacy', `${WWW}/privacy/`],
    ['https://www.globalainews.in/latest//', `${WWW}/latest/`],
    ['https://globalainews.in/brief/?utm=1', `${WWW}/latest/?utm=1`],
  ];
  for (const [url, expected] of cases) assert.equal(await oneHop(url), expected, url);
});

test('punctuation picked up by a pasted link is dropped, only when a real page is left', async () => {
  for (const junk of [')', ').', '**', ',', '%22', '%20', '%E2%80%9D', '%3E', ')/']) {
    assert.equal(await oneHop(`https://www.globalainews.in/glossary/${junk}`), 'https://www.globalainews.in/glossary/', junk);
  }
  assert.equal(await oneHop('https://www.globalainews.in/glossary)'), 'https://www.globalainews.in/glossary/');
  for (const path of ['/no-such-page/)', '/)', '/no-such-page)']) {
    assert.equal((await handle(new Request(`https://www.globalainews.in${path}`), env)).status, 404, path);
  }
});

test('canonical urls are not redirected', async () => {
  for (const url of [
    `${WWW}/`,
    `${WWW}/latest/`,
    `${WWW}/favicon-32.png`,
    `${WWW}/feed.xml`,
    FINAL,
    `${WWW}/latest/?utm=1`,
  ]) {
    const res = await handle(new Request(url), env);
    assert.equal(res.status, 200, url);
    assert.equal(res.headers.get('location'), null, url);
  }
});

test('unknown extensionless paths 404 instead of redirecting to a slashed 404', async () => {
  const res = await handle(new Request(`${WWW}/not-a-real-page`), env);
  assert.equal(res.status, 404);
  assert.equal(res.headers.get('location'), null);
});

test('removed urls and the retired API answer 410 without a redirect', async () => {
  const gone = [
    `${WWW}/article/aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee/`,
    'https://globalainews.in/article/aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee/extra',
    'https://globalainews.in/amp/article/aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee/',
    'http://globalainews.in/api/v1/posts',
    `${WWW}/api`,
  ];
  for (const url of gone) {
    const res = await handle(new Request(url), env);
    assert.equal(res.status, 410, url);
    assert.equal(res.headers.get('location'), null, url);
  }
});

test('workers.dev keeps its own host and stays out of the index', async () => {
  const host = 'global-ai-news.example.workers.dev';
  const res = await worker.fetch(new Request(`https://${host}/article/small-models/?x=1`), env);
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('location'), `https://${host}/article/small-models-serious-workflows/?x=1`);
  assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
  const second = await handle(new Request(res.headers.get('location')), env);
  assert.equal(second.status, 200);
});

test('healthz is served on the apex host', async () => {
  const res = await handle(new Request('https://globalainews.in/healthz'), env);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), 'ok');
});

test('local hosts are not sent to www', async () => {
  const { resolveRequest } = await import('../redirects.mjs');
  const alias = await resolveRequest({
    protocol: 'http:',
    hostname: 'localhost',
    host: 'localhost:3000',
    pathname: '/article/small-models/',
    search: '?x=1',
  });
  assert.deepEqual(alias, {
    type: 'redirect',
    location: 'http://localhost:3000/article/small-models-serious-workflows/?x=1',
    pathname: '/article/small-models-serious-workflows/',
  });
  const page = await resolveRequest({
    protocol: 'http:',
    hostname: '127.0.0.1',
    host: '127.0.0.1:3000',
    pathname: '/latest/',
    search: '',
  });
  assert.equal(page.type, 'serve');
});

test('Pages _redirects rules point at the final URL', () => {
  const lines = staticHostRedirectLines();
  const wildcardAt = lines.findIndex((line) => line.includes('*'));
  assert.ok(wildcardAt > 0);
  assert.ok(lines.slice(0, wildcardAt).every((line) => !line.includes('*')));
  assert.ok(lines.at(-1).startsWith('http://www.globalainews.in/*'));

  function first(pathname) {
    for (const line of lines) {
      const [from, to] = line.split(' ');
      if (from.endsWith('*')) {
        const prefix = from.slice(0, -1);
        if (pathname.startsWith(prefix)) return to.replace(':splat', pathname.slice(prefix.length));
      } else if (from === pathname) return to;
    }
    return null;
  }

  const cases = {
    '/favicon.ico': `${WWW}/favicon-32.png`,
    '/article/': `${WWW}/latest/`,
    '/article': `${WWW}/latest/`,
    '/article/small-models/': FINAL,
    '/article/small-models': FINAL,
    '/amp/article/small-models/': FINAL,
    '/amp/article/small-models': FINAL,
    '/amp/article/': `${WWW}/latest/`,
    '/brief/': `${WWW}/latest/`,
    '/rss.xml': `${WWW}/feed.xml`,
    '/amp/article/what-is-an-ai-agent/': `${WWW}/article/what-is-an-ai-agent/`,
  };
  for (const [pathname, dest] of Object.entries(cases)) assert.equal(first(pathname), dest, pathname);

  for (const line of lines) {
    const dest = line.split(' ')[1];
    if (dest.includes(':splat')) continue;
    const path = new URL(dest).pathname;
    assert.equal(applyRedirects(path), path, line);
    assert.ok(dest.startsWith(`${WWW}/`) || dest === `${WWW}/`, line);
  }
});
