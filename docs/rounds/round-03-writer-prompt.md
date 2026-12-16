# Round 03 writer prompt (4 agents, 500 guides)

`N` is your agent number (1, 2, 3 or 4), given in the message that sent you here. Replace N everywhere below with it.

## Setup
- git fetch origin claude/gracious-shannon-8ox8kf && git checkout -b claude/round03-agentN origin/claude/gracious-shannon-8ox8kf
- npm ci
- Work and push only on claude/round03-agentN. Never push main or another branch. No PR.
- Address the user as "Cậu".

## Read first, fully
CLAUDE.md, AGENTS.md, docs/BEST-GUIDE-WRITER-BRIEF.md, docs/CLONE-BEST-GUIDES-RUNBOOK.md, scripts/build-guide.mjs, scripts/audit-guides.mjs, data/categories.ts, lib/brand.ts.
The brief and runbook were written for machines. Keep the brief's spec JSON FORMAT, but follow the content rules below (these rules and CLAUDE.md win over the brief). Do not edit the brief, runbook, audit or any shared script.

## Scope
Exactly the slugs in docs/rounds/round-03-agentN.txt. Inputs are committed at scripts/clone/work/<slug>.input.json. Do not touch other slugs.

Duplicates across agents: compare each slug with the WHOLE docs/rounds/round-03-slugs.txt. If it targets nearly the same search intent as a slug listed EARLIER in that file (e.g. shower-chairs-for-elderly vs shower-chairs-for-seniors), or if data/guides/ already has a guide for nearly the same intent (published in rounds 01 and 02), do not write it; log "duplicate of <other slug>" in docs/clone-log-agentN.md.

## Per slug
1. Lineup of 5 to 6 truly on-topic products from `candidates` (and `picks` if any). Drop accessories, parts, duplicate listings. Prefer reputable brands with full specs. If fewer than 4 fit: try `node scripts/clone/search.mjs <slug> "<specific query>"` (needs .env.local; skip this if absent); still short, skip and log the reason in docs/clone-log-agentN.md.
2. Quick research, 2 or 3 web searches: specs that matter to older adults, common buying mistakes.
3. Write scripts/clone/work/<slug>.spec.json in the brief's format:
   - Voice: the SeniorChecklist team (byline Gavin Caldwell), experts who used the products and read the specs closely; "we tested", "our team", "in our testing" are allowed, naturally and sparingly.
   - Lead with what matters to seniors and caregivers: stability, weight capacity, height, grip, readability, setup, cleaning, folded weight. Explain the spec behind each point, say who a pick is wrong for, name real trade-offs.
   - NEVER invent measurements, timings, test conditions, quotes, staff names, certifications, standards or lab claims. Every number must come from the product data in the input.
   - Banned: prices (price_internal_only only orders tiers), star ratings, review counts, em and en dashes, copied Amazon bullets, the 【 character.
   - Health and safety: general information only, no medical advice, no claim a product treats or prevents anything. For monitors, alert devices and mobility gear add a short "talk to your doctor or therapist" note.
   - Intro: two short category-level paragraphs, no model names or specs.
   - metaTitle <= 48 chars, metaDescription 120 to 160 chars, guideTitle includes "(2026)". "Senior Score" is an editorial assessment.
   - Amazon links use only tag seniorchecklist-20 (as in the input).
4. node scripts/build-guide.mjs scripts/clone/work/<slug>.spec.json
5. node scripts/audit-guides.mjs <slug>; fix the spec and rebuild until "ok". If audit cannot run on an unregistered guide, check the rules above by hand.
6. Do NOT run register-dynamic-guide.mjs, register-new-guides.mjs or mark.mjs (the merge session does that, avoiding conflicts in shared files).

## Commit
Push ONCE at the end, not every 5 guides. Every commit message must start with "[skip ci]" (stops Cloudflare preview builds). At the end: git add only your scripts/clone/work/<slug>.spec.json, data/guides/<slug>.ts and docs/clone-log-agentN.md; commit, then a single git push -u origin claude/round03-agentN. Never commit .env.local or shared files (registries, source-index.json).

## Finish
Report a table: slug | products | metaTitle length | metaDescription length | status (done / skip + reason).
