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

## Rules (carried over, all mandatory)
- Address the user as "Cậu".
- No em dashes or en dashes in any public text.
- Every `next/link` `<Link>` needs `prefetch={false}`.
- Guide metaTitle <= 48 chars, metaDescription 120 to 160, guideTitle includes "(2026)".
- No product prices, no Amazon star ratings or review counts anywhere (prose, fields, UI).
- No "we tested" / "hands-on" claims.
- Affiliate links use `rel="noopener noreferrer sponsored"`; disclosure bar on guide pages.
- Real photos only (Amazon Creators API images served from m.media-amazon.com, or Wikimedia Commons with a compatible license, credit once in the article's imageCredits block).
- Never commit `.env.local`. Secrets are not copied from the old project: add your own Amazon Creators API credentials, IndexNow key and analytics IDs.

## Guide workflow
Same pipeline as MachineFanatic: `node scripts/build-guide.mjs <spec.json>` writes `data/guides/<slug>.ts`, then `node scripts/register-dynamic-guide.mjs <slug>` and `node scripts/register-new-guides.mjs <slug>`. Never hand-write per-guide route files. `dynamicGuideLoaders` entries must be literal `import("./guides/<slug>")`.
The writer briefs in `docs/BEST-GUIDE-*.md` and the `scripts/clone/*` round tooling were written for machines and still mention power tools: adapt the briefs to senior products (ease of use, safety, weight ratings) before the first writing round. `scripts/clone/source-index.json` is empty; create topics with `scripts/clone/add-topics.mjs`.

## TODO before launch
- Create the Cloudflare Pages project and domain, redirect non-www to www.
- Generate an IndexNow key, add `public/<key>.txt`, set `INDEXNOW_KEY` and the key in `scripts/indexnow.mjs`.
- Add contact mailbox (`hello@seniorchecklist.com` is a placeholder), GA and Clarity IDs.
- Confirm the Associates account approves `seniorchecklist-20` for seniorchecklist.com.
