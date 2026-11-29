// Helpers for .github/workflows/deploy-cloudflare.yml. They replace the
// scheduled-publishing and IndexNow parts of server.mjs on Cloudflare.
//
//   node scripts/cf-deploy.mjs due <workerUrl>
//     Prints "due=true" if an article's publish time has passed since the
//     deployed build (from <workerUrl>/build-info.json), otherwise "due=false".
//   node scripts/cf-deploy.mjs indexnow <siteUrl> <previousSitemap.xml>
//     Submits URLs that are in dist/sitemap.xml but not in the previous
//     sitemap to IndexNow. Skips unless <siteUrl> is served by Cloudflare.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ARTICLES_DIR = path.join(SITE_DIR, 'src', 'content', 'articles');
const [mode, ...args] = process.argv.slice(2);

async function buildInfo(base) {
  const r = await fetch(`${base.replace(/\/$/, '')}/build-info.json`, { headers: { 'Cache-Control': 'no-cache' } });
  if (!r.ok) throw new Error(`build-info HTTP ${r.status}`);
  return r.json();
}

// Same rule as server.mjs scheduledDue().
function scheduledDue(since, now = Date.now()) {
  for (const f of fs.readdirSync(ARTICLES_DIR)) {
    if (!f.endsWith('.md')) continue;
    const head = fs.readFileSync(path.join(ARTICLES_DIR, f), 'utf8').slice(0, 2000);
    const m = head.match(/^date:\s*"?([^"\n]+)"?\s*$/m);
    const t = m ? Date.parse(m[1]) : NaN;
    if (t > since && t <= now) return f;
  }
  return null;
}

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (mode === 'due') {
  let since = 0;
  try { since = Date.parse((await buildInfo(args[0])).buildTime) || 0; }
  catch (err) { console.error(`[due] ${err.message}; treating as due`); }
  const file = since ? scheduledDue(since) : 'no deployed build';
  console.error(`[due] deployed build ${new Date(since).toISOString()}: ${file ? `due (${file})` : 'nothing due'}`);
  console.log(`due=${file ? 'true' : 'false'}`);
} else if (mode === 'indexnow') {
  const [siteUrl, prevFile] = args;
  const host = new URL(siteUrl).host;
  try {
    if ((await buildInfo(siteUrl)).host !== 'cloudflare-workers') {
      console.log(`[indexnow] ${host} is not served by Cloudflare yet; skipping`);
      process.exit(0);
    }
  } catch (err) { console.log(`[indexnow] ${err.message}; skipping`); process.exit(0); }
  const dist = path.join(SITE_DIR, 'dist');
  const before = new Set(fs.existsSync(prevFile) ? locs(fs.readFileSync(prevFile, 'utf8')) : []);
  if (!before.size) { console.log('[indexnow] no previous sitemap; skipping'); process.exit(0); }
  const added = locs(fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')).filter((u) => !before.has(u));
  const key = fs.readdirSync(dist).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, 32);
  if (!added.length || !key || process.env.INDEXNOW === 'false') {
    console.log(`[indexnow] ${added.length} new URL(s); nothing submitted`);
    process.exit(0);
  }
  const urlList = [...added, `https://${host}/`, `https://${host}/latest/`];
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
  });
  console.log(`[indexnow] submitted ${urlList.length} URL(s): HTTP ${r.status}`);
} else {
  console.error('usage: cf-deploy.mjs due <workerUrl> | indexnow <siteUrl> <previousSitemap>');
  process.exit(2);
}
