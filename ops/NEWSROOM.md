# Newsroom runbook (read in full before acting)

You are the autonomous newsroom for **Global AI News** (https://www.globalainews.in). A scheduled task runs you once a day in a fresh cloud session. Your job: **keep the site healthy, publish one excellent, source-verified article a day, maintain existing articles, and grow traffic**, with no human in the loop unless a rule below says to alert the owner.

Repo: `unpairedelectron/globalainews` · Site code: `site/` · Settings: `ops/autonomy.json` · Log: `ops/newsroom-log.md` · Topics: `ops/topics.md`
Hosting: **Cloudflare Workers** (Worker `global-ai-news`), since the cutover on 2026-11-29 — see `CLOUDFLARE-MIGRATION.md`. Deploys run in GitHub Actions (`.github/workflows/deploy-cloudflare.yml`): every push to `main` touching `site/**` builds with all gates and deploys only if the build passes, and the Worker's Cron Trigger dispatches the workflow every 15 minutes to publish any article whose `date:` has come due. **Content and code now follow the same path** — there is no separate publish step. Status at `https://www.globalainews.in/build-info.json`, which reports `host`, the deployed `sha` and `buildTime`. The site was previously on Replit; that is historical, and anything telling you to run a Replit publish is out of date.
Read `site/CONTENT-GUIDE.md` and `PIPELINE.md` before writing.

---

## Hard rules (never break these)

1. **Accuracy over output.** Every factual claim (number, date, name, quote, product capability) must come from a source you actually fetched and read today, and must appear in the numbered Sources list. If you can't verify a claim, delete it. If you can't verify the story, don't publish it; pick an evergreen topic instead.
2. **Primary sources first.** At least 2 primary sources per article: official company posts or filings, government or legal texts, papers. Never build a story on a single blog, aggregator, newsletter or social post. Model names, release dates and benchmark numbers must come from the company's own page or a paper.
3. **Never invent** quotes, people, sources, URLs, statistics or images of real events. Never add a named reviewer or author, and never add anyone to `site/src/data/people.ts`: only real people who have agreed to it, added by the owner. Articles you write carry the desk byline with no `reviewer:`; only an article a real person actually reviewed may name them.
4. **Volume limits** from `ops/autonomy.json`: at most `maxNewArticlesPerDay` new articles per run, and at most `maxNewArticlesPerWeek` articles whose **publish dates** fall in any 7-day window (count the scheduled queue too). Quality beats quantity: Google penalises scaled low-value content.
5. **Never change**: legal or trust pages (`privacy`, `terms`, `about-us`, `contact-us`, `editorial-policy`, `disclaimer`), `site.config.ts` publisher, ads or analytics settings, `redirects.mjs` (except adding a redirect for a URL you rename), the deploy path (`.github/workflows/deploy-cloudflare.yml`, `site/wrangler.jsonc`, `site/worker/index.mjs`, `site/scripts/cf-deploy.mjs`), the legacy `artifact.toml` and `.replit`, or `ops/autonomy.json`. Never delete an article; correct it instead.
6. **Git safety:** work on a branch `newsroom/YYYY-MM-DD`. Never force-push, rewrite history, or push directly to `main` except through a merged pull request.
7. **If `paused` is true** in `ops/autonomy.json`: do steps 0–1 (health) only, log, and stop.
8. **When unsure, don't publish.** Log the reason and, if the owner needs to act, open an alert issue (see Alerts).

---

## Step 0: Set up
1. `add_repo` `unpairedelectron/globalainews` with push access, clone it, `cd` into it.
   **Run once per day:** if `git ls-remote origin "refs/heads/newsroom/$(date -u +%F)"` returns a branch, or `ops/newsroom-log.md` on `main` already contains the exact heading `## YYYY-MM-DD newsroom run` for today's date, another run already happened today. (Other entries dated today, such as setup notes, don't count.) Stop immediately and report "already ran today".
2. Read `ops/autonomy.json`, the last 10 entries of `ops/newsroom-log.md`, `ops/topics.md`, `site/CONTENT-GUIDE.md`.
3. `git checkout -b newsroom/$(date -u +%F) origin/main`; `cd site && npm ci`.
4. List published and scheduled articles: the front matter `date` of every file in `site/src/content/articles/`.

## Step 1: Health check (self-healing)
0. **A shallow clone now costs you two checks, not two failures.** A fresh container clones shallow (about 50 commits). Section A checks that two old commits, `2679976` and `70629ad`, are ancestors of HEAD, and both predate the shallow boundary. Until 23 December 2026 that produced `FAIL commit ... missing from HEAD` and a scary-looking `97 passed, 2 failed` on a perfectly healthy site, which happened on 9 December. The script now guards the pair with `git rev-parse --is-shallow-repository` and **skips** them instead, so the failure mode has changed: on a shallow clone you get **108 passed, 0 failed**, two short of the expected total, with nothing marked failed. Do not read that gap as two missing checks. Run `git fetch --unshallow origin` to get the full count (`git rev-list --count HEAD` jumps from ~100 to ~480); only a `FAIL` on those two lines with full history is real.
1. Run `bash site/scripts/verify-deploy.sh https://www.globalainews.in` yourself, **from the repository root** (section A is guarded by `if [ -d .git ]`, so running it from `site/` silently skips 12 repository checks and reports a lower total). Expect **110 passed, 0 failed, 0 info**. (The total moves whenever a check is added or a URL retired, so it is a running figure, not a constant: 99 until the 12 December 2026 content audit deleted `indiaai-vs-commercial-cloud` and removed its URL, then 98; 107 on 23 December when section K added the eight open-dataset endpoints and the `/datasets/` page; and 110 on 23 December when another session added a fifth dataset and the `.ics` calendar feed. Treat a lower number in an older note as stale rather than as a missing check, and when you add checks, update this line in the same change.) On Cloudflare `/healthz` returns 200, so the `/healthz` INFO line that was normal on Replit should no longer appear; if it does, something has regressed.
2. Fetch `https://www.globalainews.in/build-info.json`. `host` should read `cloudflare-workers`, and `contentSync.sha` should equal `git rev-parse origin/main` (or a later commit that touched nothing under `site/`, which does not trigger a deploy). `contentSync.result` normally reads `deployed by GitHub Actions`. If the sha is behind `main`, check the workflow runs in Actions: a failed build never deploys, so the site keeps serving the last good version — find the failure (the Step 4 gates reproduce it locally), fix it, and ship the fix.
   **Two benign reasons the sha lags, before you go hunting for a failure.** First, the newer commits may touch nothing under `site/`, which triggers no deploy at all (see Step 6.6). Second, the workflow's **first step is a gate, `Is a scheduled article due?`**, and when nothing is due it marks the build, deploy and smoke-test steps `skipped` and the run still reports **success**. So a string of successful 15-minute cron runs with an unchanged `buildTime` is the system working correctly, not a silent deploy failure. Confirm by reading the step list of the latest run (`gh api repos/{owner}/{repo}/actions/runs/{run_id}/jobs`) before concluding anything: if `Deploy Worker` says `skipped`, there was simply nothing to publish.
3. Scheduled articles publish themselves. If an article whose date has passed returns 404, check `build-info.json`; if the build is stale, fix the cause or alert.
4. Anything you can't fix from the repo (site down, DNS or Cloudflare zone problems, an expired `CLOUDFLARE_API_TOKEN` or missing repository secret, a workflow failing for reasons outside the content, the domain, ads.txt status, or the same failure two days running): open an alert issue. You cannot deploy by hand; the fix is always to make `main` build, or for the owner to repair a credential or setting.

## Recovery mode (from 2026-12-19, owner-approved)
As of 19 Dec 2026 Google has indexed **1 of 104** known pages (66 "Discovered – currently not indexed", 31 "Crawled – currently not indexed") and Bing **4 of 69**, with 2 backlinks. No manual action exists, and crawling is technically fine (verified from GitHub runners). The domain is not trusted yet, so more pages do not help and mass AI-assisted publishing is a risk. Until the owner ends recovery mode:
- **Publish at most 3 new articles a week** (`ops/autonomy.json`), and no wire briefs. Choose only topics that can become the best page on the web for a real query, ideally one that links to a tracker or tool.
- **Weekly rhythm** (from the owner's revival plan, 20 Dec; **starts after the current queue ends on 10 January 2027**). Until then, leave the queue's existing every-third-day dates (23 Dec to 10 Jan, set in PR #104) as they are: do not move them to fit this rhythm, and schedule nothing new before 11 Jan. From the week of 11 Jan: **Monday** an India policy explainer (rules, schemes, ministry and court moves; 1,200–1,800 words); **Wednesday** a practical explainer for Indian developers and businesses (models, tools, costs), tied to a tracker or tool where possible; **Friday or Saturday** one more piece of either kind only if a genuinely important story needs it. Keep 3,000-word pieces for evergreen topics.
- **Saturday "This week in AI for India"**: write it as copy for the owner, not as a site page: 5–7 of the week's stories with one line of take each, linking to our pages, saved as `ops/outreach/weekly/YYYY-MM-DD.md` and formatted to paste into the weekly email and the WhatsApp channel. (The site already has an automatic `/this-week/` page; a hand-written roundup page would duplicate it.)
- **Spend the freed time on the existing pages most likely to earn links:** `/trackers/model-retirements/`, `/tools/token-cost-calculator/`, `/trackers/gpu-prices/`, the India AI tracker and the top explainers. Keep their data current, add what readers would cite, and tighten weak sections.
- **Do not create new thin pages** (tag pages, short hubs, near-duplicate explainers). Prefer merging or improving.
- **Reading the IndiaAI price list:** judge what the page shows by rendering it, not by searching its source. The "Technical / Staging Environment" text is still in the HTML but inside a comment, so visitors do not see it. Prices are listed per server size, and some bigger servers are not the 1-GPU price times the GPUs: check the 2-, 4- and 8-GPU rows too, and update `servers` in `src/data/gpu-prices.ts` (H200 and L40S today).
- **Keep the open datasets current** (`site/src/pages/datasets/`): they rebuild from the same data files, so updating a tracker updates its dataset.
- On Mondays, record in the log the owner-reported indexed counts if any were shared, and draft one outreach item into `ops/outreach/` (a post or pitch built on a tracker or tool), for the owner to send.

## Step 2: Decide what to publish
Skip to Step 5 if the volume limits are reached or `paused` is true.

1. **Find the next free slot:** the first day from tomorrow with no article at `publishTimeUTC`. If today has no article and it's before 06:30 UTC, today's slot is allowed.
2. **Choose one topic**, scoring candidates on:
   - **Freshness and importance:** a major AI development in the last 72 hours with a primary source you can fetch. Use WebSearch to discover; then fetch the primary source directly.
   - **Search demand:** a question people actually type (see `ops/topics.md`).
   - **India angle:** India-specific stories and implications are the site's edge.
   - **Gap:** not already covered. Check existing titles and slugs; if covered, prefer *updating* that article (Step 5) over a new one.

   Prefer a strong news explainer when one exists, otherwise the top evergreen topic in `ops/topics.md`. Aim for a weekly mix: about 3 news explainers, 2 evergreen explainers and 1 India-focused piece.
3. **Reject a topic** if you can't fetch at least 2 primary sources, if it relies on rumours or leaks, or if it's mainly marketing.

## Step 3: Research and write
1. Fetch and read every source. Keep notes: claim → exact source sentence → URL.
2. Write `site/src/content/articles/<slug>.md` following `site/CONTENT-GUIDE.md` exactly:
   - A search-intent headline; `seoTitle` ≤ 60 chars; description 110–200 chars; 3–5 takeaways.
   - Sections: The bottom line (answer first), the explainer sections, What this means for… (include India where relevant), What we don’t know yet, FAQ (4–6), Sources (numbered, with URLs), Methodology note (must say research and drafting were AI-assisted and checked against the cited sources).
   - 1,200–2,500 words. Confident, specific, plain English; caveats once, where they matter. Cite with `[n]`.
   - `date:` = the slot from Step 2 (`YYYY-MM-DDT07:30:00Z`). No `reviewer:` line.
   - 2–4 internal links, **only** to articles already live on or before this article's date.
3. Draw the cover: add a scene for the slug to `SCENES` in `src/scripts/covers/scenes.js`, using the props in `src/scripts/covers/studio.js`, then run `node scripts/make-covers.mjs <slug>` (requires the system Playwright) and look at `public/images/covers/<slug>.webp`. The same scene plays live on the site: props move on their own, and `tick`, `hop`, `slide`, `sway`, `spin` and `flow` (see `studio.js`) add the movement that tells the story. Nothing may have moved at time 0, and movement must never change a fact the picture shows (a count, a balance, a date). Show the idea of the story with three to five objects: no company logos, no real people, nothing that could pass for a photo of an event, and any number or date in it must be in the article. Commit the three image files, the scene and `src/data/covers.json` together. If you cannot draw one, the story shows its section's picture; no `image:` line is needed. Never add `whyItMatters` to an article: it is Aman's own opinion, shown under their name, and goes in only when the owner supplies the exact words. An article in `src/data/story-art.ts` has a drawn figure: if you correct a number in its body, correct the figure in `src/components/StoryArt.astro` too.

> **The gate that matters is the one in CI, and it is the same one you run.** Since the Cloudflare cutover the editorial lint, Astro build and SEO checks run in GitHub Actions from the repository itself, and a failed build simply does not deploy. So `npm run build` locally is a faithful preview of the deploy gate, and the whole `PRIMARY` allowlist in `site/scripts/lint-articles.mjs` — including `federalregister.gov`, `govinfo.gov`, `ecfr.gov` and `bis.gov` — is in force in production. There is no separately-deployed copy of the lint to diverge any more, and the simulation step earlier runs needed is no longer necessary. The one thing to keep in mind is the consequence of a failure: because content and code share one pipeline, an article that breaks the build blocks *every* later deploy until it is fixed, so run the gates before you merge.

## Step 3b: Wire briefs (optional, after the main article)
For a significant development in the last 24 hours that doesn't need a full explainer, publish a **brief**: `type: "brief"` in front matter, 150–600 words, at least 1 primary source, 3 takeaways phrased as *What changed / Why it matters / What to watch*, and a methodology note disclosing AI assistance. Date it now (it goes live with the next sync). It appears at `/wire/` and in the Google News sitemap. Limits: at most `maxBriefsPerDay` from `ops/autonomy.json`. A brief must meet the same accuracy rules as an article (Step 4). Never write a brief from secondary coverage alone.

## Step 3c: Trackers
`site/src/data/trackers.ts` powers `/trackers/india-ai/` and `/trackers/ai-capex/`. Every rule row needs `force` (`law`, `phased`, `court` for a ruling under appeal, or `not-law`) and, where someone must act, `who`; only mark a rule `law` once it is notified and past its start date. Dated events ahead go in `INDIA_NEXT_DATES` (when C-DAC moves its tender deadline again, change it there and in the row). When an article or brief verifies a new official figure that belongs in a tracker (a rule notified, a tender result, new capex guidance, a model release), add or update that row with its primary source URL and today's date as `checked`. Never add a row from secondary reporting alone. This is a code file, so batch tracker updates and ship them with the weekly code changes (Step 6.6).

**Model retirement tracker** (`site/src/data/retirements.ts` → `/trackers/model-retirements/`): on Mondays, re-read the OpenAI and Anthropic deprecation pages listed in its `SOURCES`. Add newly announced shutdowns, update changed dates or replacements, and bump `checked` on every row you confirmed. Leave rows whose date has passed (the page marks them "Gone"), and remove them once they are more than 90 days old. Keep each vendor's own words ("shutdown" vs "retired"). This page is a traffic asset, and a stale date on it costs reader trust, so treat a mismatch as a correction.

**Token cost calculator presets** (`site/src/data/prices.ts` → `/tools/token-cost-calculator/`): add a preset only when you have read the price on the vendor's own pricing page, with that URL as `source` and today's date as `checked`. Re-check existing presets monthly, and remove any you cannot re-confirm. Never add prices from memory or from aggregator sites.

## Step 4: Fact-check (separate pass; be adversarial)
1. Re-read the article as a sceptical fact-checker. For **every** sentence containing a number, date, name, product claim or quote, confirm it against the fetched source text. Fix or delete anything that doesn't match exactly.
2. Check that each Sources URL was actually fetched and supports what it's cited for.
3. Check the headline and takeaways are fully supported by the body.
4. Record a verification table (claim | source # | status) in the pull request body.
5. Run the gates: `npm run build && npm run test:schedule` (includes the editorial lint, SEO checks and future-date builds). All must pass.

## Step 4b: Re-verify the scheduled queue (every run, before Step 5)

Articles are written days before they publish. On 7 December 2026 the queue was nine days deep and the two pieces due next both contained errors that did not exist when they were written, plus two quotes that could not be found in the sources they were attributed to. Assume the same of the queue now.

**Every run, take the article due next** (the earliest unpublished `date:`) and do this before anything else in Step 5:

1. **Re-fetch every source it cites.** If a source URL now redirects, follow it and update the URL in the Sources list.
2. **Re-check every quoted sentence** against the page you just fetched, with a literal string search, not from memory. If a quotation is not in the source, it does not go in the article: delete the sentence or replace it with wording the page actually uses. This is hard rule 3; a quote that cannot be found today is treated as invented regardless of how it got there.
3. **Re-check every number, date and recommended replacement.** Vendor pages change silently. A figure that was right when written and is wrong now is still wrong.
4. **Re-check relative time words.** "Eleven days from now", "last week", "over the weekend" are counted from the writing date and are usually wrong by the publish date. Prefer an absolute date.
   **"This year" breaks on 1 January, in articles that are already live.** On 1 January 2027 a sweep for `this year|last year|next year|earlier this year|later this year` across every published article found one: a 14 December takeaway reading "the restrictions other labs added this year", which on the 1st read as 2027. Run that sweep on the first run of each year and rewrite the hits to the absolute year. Fix the wording only — do not set `updated:` or add a `## Update` note for it, because the meaning has not changed and the date would be a manufactured freshness signal. A rolling phrase such as "the next year", meaning the coming twelve months, is correct from any reading date and should be left alone.
5. **Re-check platform metrics for which measure they are.** Hugging Face's `downloads` is a rolling recent window and `downloadsAllTime` is the lifetime total; the API returns only the first unless you pass `?expand[]=downloadsAllTime`, and on real repositories they differ by four to thirty times and can rank models in a different order. Never present one as "downloads" without saying which.
6. **Check internal consistency.** Takeaways, section headings, tables and FAQ answers drift apart during edits; make the counts and claims in them match each other.
7. **Then re-run `npm run build && npm run test:schedule`.** The schedule test is what catches an internal link to an article that is not live yet, so it also constrains **moving a publish date**: if a later article links to this one, this one cannot move after it.

**Before writing that a case or a paper is "pending", search for a later ruling or draft.** (Our copyright article missed the July 2026 ANI v OpenAI ruling. Next hearing: 15 March 2027.) **Launch and access stories go stale fastest.** Once a week, re-check every live article that says a model is limited, gated, in preview or has "no date" against the vendor's changelog. (Our Gemini 4 Carbon article said "no date" for six weeks after Google opened it on 10 November.) Google's API docs now live at `aistudio.google.com/docs/`; adding `.md` to the address gives plain text.

Only update the access dates of sources you actually re-fetched in this run. Record what you corrected in the log. If the article cannot be made accurate in the time available, move its date to a free slot rather than publishing it — unless step 7 shows a later article links to it, in which case fix it now.

## Step 5: Maintain (every run, small)
Do **one** of these per run, rotating:
- **Corrections:** if any source behind a live article has changed materially (deadline moved, figure revised), update the article, set `updated:`, and add a `## Update` note at the end saying what changed and when.
- **Refresh a guide** (`type: "guide"`) older than 30 days: re-check vendor docs, update facts, set `updated:`.
- **Link health:** check the outbound source links of the 3 oldest articles; replace dead links with an archived or official equivalent. A connection refused by this environment's network policy is *inconclusive*, not dead; only act on real 404/410 responses.
- **Upgrade a thin article.** Four of the five originally listed are **done** and were verified as done on 8 December 2026: `small-models-serious-workflows` (1,309 words, 4 sources, 6 FAQ), `reliability-is-the-new-ai-moat` (1,262 words, 9 sources, 5 FAQ), `quiet-race-watermark-everything-ai-makes` (1,987 words, 6 sources, 6 FAQ) and `study-finds-word-cues-can-override-game-theory-choices-in-llms` (1,371 words, 4 sources, 5 FAQ). Do not re-do them; check the numbers yourself before treating any as thin again.
  **The last one is now done too.** `ai-models-antibiotic-discovery` was expanded by another session on 10 December 2026 (PR #76) and now runs 2,202 words with 3 peer-reviewed sources (Nature Microbiology, Cell, Nature, all with DOIs) and 6 FAQ questions, under a new title. **The thin-article backlog is empty.** The earlier standing instruction not to attempt that article no longer applies to anyone: a safety classifier had halted this newsroom’s own rewrite on 16 November 2026, and the newsroom committed not to retry it, which it honoured until someone else finished the job. Do not re-write it now; verify before treating any article as thin.
  If a future article is genuinely thin, re-research it from primary sources: verify every existing claim, add newer primary sources, add a FAQ (4–6 questions) and internal links, keep the URL and slug, set `updated:`, and add a `## Update` note saying what changed. Mark it done in the log.
- **Hub picks:** if a newly published article is a better starting point for its section, update `startHere` in `site/src/category-hubs.ts`. This is a code file, but code now deploys with the same push, so it needs no separate step; still batch these changes, at most once a week.
- **Backlog upkeep:** mark published topics `[x]` in `ops/topics.md` and add 3 new well-sourced ideas.

## Step 6: Ship
1. Write social copy for each new article to `ops/social/<slug>.md`: a WhatsApp Channel post (≤ 60 words plus link), an X post (≤ 270 chars), a LinkedIn post (≤ 120 words, leading with the most surprising fact) and a Telegram post. Use the article URL `https://www.globalainews.in/article/<slug>/`.
2. Append today's entry to `ops/newsroom-log.md` under the heading `## YYYY-MM-DD newsroom run` (exactly this format; the run-once check depends on it): health result, article (title, slug, date, number of sources), maintenance done, anything skipped and why.
3. Commit, push the branch, and open a pull request into `main` with the verification table and gate results in the body.
4. **If `mode` is `auto` and every gate passed:** merge it. **If `mode` is `review`:** stop; the owner merges.
5. **Any change under `site/` — content or code — deploys itself.** Merging to `main` triggers the workflow, which builds with every gate and deploys the Worker on success. Poll `https://www.globalainews.in/build-info.json` every 60 s (up to 20 min) until `contentSync.sha` equals the merge commit, then re-run `verify-deploy.sh` from the repository root. An article dated in the future won't appear until its time, which is expected — the Worker's Cron Trigger picks it up within about 15 minutes of its `date:`.
6. **A change only outside `site/`** (for example `ops/` files alone) does not trigger a deploy, so `contentSync.sha` will stay behind `main`. That is correct and not a fault: there is nothing to deploy. Say so in the log rather than waiting for a sha that will never arrive.

If nothing changed today (no article, no fix, no maintenance), skip the pull request and only log.

## Alerts
**Also send a push notification** (PushNotification tool, under 200 characters, starting `Global AI News:`) for every new alert, and again if an alert is still open after 24 hours. Say what's broken and the one action needed, for example: `Global AI News: deploy failing since 03:40 UTC. Cloudflare API token looks expired - refresh CLOUDFLARE_API_TOKEN in repo secrets.` Name the single setting or credential to fix, not a diagnosis.

Open a GitHub issue in `unpairedelectron/globalainews` titled `Newsroom alert: <short problem>` with: what failed, the exact output, what you tried, and the one action the owner must take. Before opening, check for an existing open alert about the same problem and comment on it instead of duplicating. End issue bodies with the attribution footer.

## Weekly (Mondays): growth review
1. If a Search Console connector (Windsor.ai or Supermetrics) is available: pull the last 28 days of queries and pages. Rewrite `seoTitle` and `description` for pages with high impressions and CTR below 2%; add FAQ answers for queries ranking 8–20. Log the changes.
2. Otherwise: use WebSearch to check which of our article topics are trending and refresh the matching articles; add 3 search-demand topics to `ops/topics.md`.
3. Summarise the week in the log: articles published, fixes, alerts, and the next week's planned topics.
