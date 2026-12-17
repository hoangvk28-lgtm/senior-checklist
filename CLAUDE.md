# SeniorChecklist: CLAUDE.md

@AGENTS.md

Site: https://www.seniorchecklist.com (www is canonical). Affiliate content site for seniors (60+) and the adult children and caregivers who research for them. Amazon Associates tag: `seniorchecklist-20` (the only tag in any amazon.com link; see `lib/brand.ts`, `lib/affiliate.ts`, `lib/amazon-links.ts`, `scripts/clone/env.mjs`).

This project was cloned from MachineFanatic's infrastructure (2026-12-15). Content, brand, categories and author were reset. Everything not listed here is inherited tooling.

## Stack and deploy
- Next.js 16 static export (`output: "export"`), Tailwind 4, Cloudflare Pages: build `npm run build`, output `out`, `NODE_VERSION=22`, `NEXT_PUBLIC_SITE_URL=https://www.seniorchecklist.com`. Redirects in `cloudflare/redirects.txt`, headers in `cloudflare/headers.txt`. See `docs/cloudflare-pages.md`. Keep the export under 20,000 files.
- Build heap: `npm run build` sets `--max-old-space-size=6144`. Raise it as guides accumulate. Check output for "Compiled successfully" and "Finished TypeScript".
- `/guide/[slug]` and category pages need at least one guide or category to prerender.
- Removed for now (no content yet): legacy root articles and A vs B `/vs` pages. Copy `app/(site)/vs`, `components/guide/VersusPage.tsx`, `lib/versus.ts`, `data/versus-registry.ts`, `scripts/build-versus.mjs` and `app/(site)/[legacySlug]` from the machinefanatic repo if needed. Note both routes fail the export build when their registry is empty.

## Brand
- Name SeniorChecklist (one word, capital S and C). Tagline: "Practical checklists and buying guides for safer, easier living."
- Palette: navy #17324D, teal #2F7D78, cream #F7F3EA, accent #E6A04B (tokens in `app/globals.css`).
- Categories (slugs): mobility-safety, bathroom-safety, health-monitoring, easy-kitchen, comfort-daily-living (`data/categories.ts`, `data/nav.ts`, `lib/brand.ts`).
- Author: Gavin Caldwell (Editor, photo in public/authors/gavin-caldwell.webp, source data/ảnh tác giả). Do not invent credentials or years of experience.
- Score label: "Senior Score" (criteria in `lib/brand.ts`). It is an editorial assessment, never a lab measurement.
- Health and safety content is general information, not medical advice. Never invent standards, certifications or numbers.

## Voice rule: expert reviewers who used and tested the products (added 2026-12-15, per explicit user instruction)
Best and review articles are written as the in-house SeniorChecklist team: experts who have used the products and researched the technical specifications closely, then tested them before recommending. The user states an in-house team does this work and authorizes first-person "we tested" / "our team used" wording on this site. This OVERRIDES the inherited MachineFanatic/WorthRated rules below that ban "we tested", "hands-on" and similar.
- Tone: confident, plain-spoken practitioner. Lead with what matters to an older adult or caregiver (stability, reach, grip, readability, setup effort, cleaning), explain the spec behind it (weight rating, seat height, display size, battery life), say who a pick is wrong for, and name real trade-offs.
- Show the process: specs read first (manufacturer sheets, manuals), then use and testing notes. Use "we", "our team", "in our testing" naturally and sparingly, not in every sentence.
- Never fabricate evidence. No invented measurements, timings, test conditions, quotes, staff names, credentials, lab claims or anecdotes. Every number in a test claim must come from the product's published specs or from test notes the team supplied. If the data pack has no test notes for a product, write from the specs and describe what the buyer will notice in use, without inventing a measurement.
- Still banned: exact Amazon star ratings and review counts, product prices (except the `under-N` cap in titles and prose), em and en dashes, raw Amazon bullet copy.
- Health and safety: general information only, never medical, legal or financial advice, and no claim that a product treats, cures or prevents a condition. For monitors, alerts and mobility gear add a short "talk to your doctor or therapist" note where it matters. Never invent standards or certifications.
- Author byline is Gavin Caldwell; the team is "the SeniorChecklist team". Do not invent years of experience or bios for other people.

## Keyword research (2026-12-15)
`docs/research/senior-keywords-2026-12.md` explains the method; `docs/rounds/topics-1000.txt` is the ranked 1,000-topic queue (tier A first) in add-topics format.

## Rules (carried over, all mandatory)
- Address the user as "Cậu".
- No em dashes or en dashes in any public text.
- Every `next/link` `<Link>` needs `prefetch={false}`.
- Guide metaTitle <= 48 chars, metaDescription 120 to 160, guideTitle includes "(2026)".
- No product prices, no Amazon star ratings or review counts anywhere (prose, fields, UI).
- "We tested" / "hands-on" wording is allowed under the voice rule above, but never invent test results.
- Affiliate links use `rel="noopener noreferrer sponsored"`; disclosure bar on guide pages.
- Real photos only (Amazon Creators API images served from m.media-amazon.com, or Wikimedia Commons with a compatible license, credit once in the article's imageCredits block).
- Never commit `.env.local`. Secrets are not copied from the old project: add your own Amazon Creators API credentials, IndexNow key and analytics IDs.

## Guide workflow
Same pipeline as MachineFanatic: `node scripts/build-guide.mjs <spec.json>` writes `data/guides/<slug>.ts`, then `node scripts/register-dynamic-guide.mjs <slug>` and `node scripts/register-new-guides.mjs <slug>`. Never hand-write per-guide route files. `dynamicGuideLoaders` entries must be literal `import("./guides/<slug>")`.
The writer briefs in `docs/BEST-GUIDE-*.md` and the `scripts/clone/*` round tooling were written for machines and still mention power tools: adapt the briefs to senior products (ease of use, safety, weight ratings) before the first writing round. `scripts/clone/source-index.json` is empty; create topics with `scripts/clone/add-topics.mjs`.

## TODO before launch
- Create the Cloudflare Pages project and domain, redirect non-www to www.
- Generate an IndexNow key, add `public/<key>.txt`, set `INDEXNOW_KEY` and the key in `scripts/indexnow.mjs`.
- Add contact mailbox (`hello@seniorchecklist.com` is a placeholder) and the GA ID. Clarity ID `zu1h21t4te` is the default in `app/layout.tsx` (override with `NEXT_PUBLIC_CLARITY_ID`).
- Confirm the Associates account approves `seniorchecklist-20` for seniorchecklist.com.

## Deploy rule (2026-12-15, per user)
- Production deploys only from `main`, pushed ONCE when a whole round is finished and verified. Never push `main` piecemeal.
- No Cloudflare preview builds: every commit pushed to any non-main branch must start its message with `[skip ci]`, and push branches as rarely as possible (once at the end of a task).

## No-skip rule for requeued topics (2026-12-17, per user)
- Topics listed in `docs/rounds/skipped-topics.tsv` were skipped in rounds 01 to 04 as duplicates or thin. The user has reviewed them and says they are implementable and that the data supplied is sufficient. Once a topic is requeued (round 05 onward, see `docs/rounds/round-05-writer-prompt.md`), writers and Duet MUST write it. Do not mark `skip`, do not log "duplicate of" or "thin data", do not drop it.
- Handle overlap by differentiation, not skipping: different angle, different primary pick, mostly different lineup (`inSiblingGuide` products at most once and never #1), different title and meta wording, sibling linked in `relatedGuides`. Handle thin data by more `scripts/clone/search.mjs` queries, then the closest genuinely adjacent products.
- If a topic truly cannot be written, report the slug to the user as "needs user attention". Never skip it silently.
