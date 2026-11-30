# globalainews.in: Replit → Cloudflare migration (spillover notes)

Status as of 2026-11-29. Branch: `cloudflare-workers-migration`.

## What runs where now

| Piece | Before (Replit) | After (Cloudflare) |
|---|---|---|
| Pages | `site/` Astro build served by `site/server.mjs` | Same build in Workers static assets (`site/wrangler.jsonc`, Worker `global-ai-news`) |
| Redirects / 410 / apex→www / trailing slash / headers | `server.mjs` | `site/worker/index.mjs` (imports the same `site/redirects.mjs`) |
| Scheduled publishing (future `date:`) | `server.mjs` rebuilds itself every 5 min | `.github/workflows/deploy-cloudflare.yml` cron every 15 min, deploys only when an article is due |
| Content sync from GitHub `main` | `server.mjs` polls every 10 min (content only) | Same workflow, on every push to `main` touching `site/` (code changes deploy as well) |
| IndexNow ping for new URLs | `server.mjs` | `site/scripts/cf-deploy.mjs indexnow` after each deploy |
| `/api/*` (legacy Express + Postgres from the old React app) | Replit API service | **410 Gone**; nothing on the current site calls it, and robots.txt already disallows `/api/` |
| DNS | GoDaddy (ns57/ns58.domaincontrol.com) | Cloudflare zone `globalainews.in` (gerald/sneh.ns.cloudflare.com) |

workers.dev preview: https://global-ai-news.career-reality-cloudflare.workers.dev

## Verified before cutover

- All 63 sitemap/news-sitemap pages are byte-identical to live, apart from the
  Replit-injected analytics script `i.replit.com/script.js` (Replit-only; it
  cannot work off Replit). Canonical tags match; the AdSense tag
  (`ca-pub-3766621537317806`) is on every page; Clarity `x8gfztdtd7` is unchanged.
- `ads.txt`, `robots.txt`, `sitemap.xml`, `news-sitemap.xml`, `feed.xml` are byte-identical.
- All redirects in `redirects.mjs` return the same status and Location as live.
- Cache-Control is now `public` (Replit's proxy rewrote it to `private`), and
  there's a single HSTS header (Replit sent two).
- `/healthz` → 200 (Replit's proxy answered 404); `//x/` → 301 to `/x/` (Replit used 307).

## Open items

1. **Before the nameserver switch:** merge this branch into `main` of
   `unpairedelectron/globalainews` and add these repository secrets:
   `CLOUDFLARE_API_TOKEN` (Workers Scripts:Edit on the account and Workers
   Routes:Edit on the globalainews.in zone) and `CLOUDFLARE_ACCOUNT_ID`. Then
   run the workflow once (Actions → Deploy to Cloudflare → Run workflow).
   Without this, the Cloudflare site stays frozen at the last manual deploy.
   `samy123-cmd` has read-only access to that repo, so the owner has to push or
   merge, or add `samy123-cmd` as a collaborator.
2. GitHub cron proved unreliable (1 run in ~11 h on day one). Fixed 2026-11-30: the Worker's Cron Trigger (every 15 min) dispatches the workflow with only_if_due=true; needs the Worker secret GITHUB_DISPATCH_TOKEN. GitHub's schedule stays as an hourly backup. Previously: scheduled articles may go live slightly
   later than on Replit (≤5 min).
3. Pushes to `main` that change site code also deploy automatically (Replit
   only auto-synced content; code needed a Republish). The build gates
   (editorial lint and SEO checks) still block a bad deploy.
4. `site/scripts/check-build.mjs` still writes Pages-style `dist/_redirects` and
   `dist/_headers`. The workflow deletes them before `wrangler deploy` because
   wrangler rejects the absolute apex rule. Harmless; remove the generator if
   Pages/Netlify are never used.
5. `cloudflare/global-ai-news/` (Worker `global-ai-news-edge`, a proxy to
   `global-ai-media.replit.app`) is an unused older approach and was never
   deployed in this account. Delete it after the Replit shutdown.
6. **Before shutting down Replit:** export the Replit Postgres database (the
   legacy API had newsletter subscriptions). After shutdown, change the apex
   and `www` A records from the Replit IP 34.111.179.208 to `192.0.2.1`,
   proxied (the Worker routes serve all traffic), and delete the
   `replit-verify` TXT record and the GoDaddy `_domainconnect` CNAME.
7. AdSense: no action needed (same domain, same ads.txt). Check AdSense →
   Sites still shows "Ready" a day after cutover.
8. No MX records exist, so the domain receives no mail. The DMARC record is
   kept as is (it points `rua` reports at a GoDaddy mailbox).

## Cutover log (2026-11-29, UTC)

- 16:32 First GitHub Actions deploy succeeded (after the token was fixed from
  Workers AI to Workers Scripts Write).
- ~17:00 Nameservers changed at GoDaddy; .in registry showed Cloudflare at 17:02.
- 17:03 Zone active. **Incident:** the Universal SSL certificate was still
  `pending_validation`, so HTTPS on the proxied records failed with a TLS
  handshake error for about 5–10 minutes (plus resolver caching, TTL 300 s).
  Mitigation: apex/www A records switched to DNS-only (straight to Replit).
- 17:05 Edge certificate active (CN globalainews.in, SAN *.globalainews.in,
  expires 2027-02-27, auto-renews). Records re-proxied.
- Verified live: `/build-info.json` reports `cloudflare-workers`; all 63
  sitemap URLs return 200 with a self-canonical and the AdSense tag; `ads.txt`,
  `robots.txt`, Clarity `x8gfztdtd7`, apex→www, http→https, legacy redirects,
  410s and 404s are all correct.
- Lesson for future moves: when creating the zone, set the proxied records to
  DNS-only first and switch them to proxied only after the edge certificate is
  active (or order an Advanced certificate before the nameserver change).

Remaining: the Replit shutdown (open items 5 and 6 above) needs the user's go-ahead.
