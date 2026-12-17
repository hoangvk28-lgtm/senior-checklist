# Round 05 writer prompt (4 agents, 300 guides, former skips)

`N` is your agent number (1, 2, 3 or 4), given in the message that sent you here. Replace N everywhere below with it.

## Setup
- git fetch origin claude/gracious-shannon-8ox8kf && git checkout -b claude/round05-agentN origin/claude/gracious-shannon-8ox8kf
- npm ci
- Work and push only on claude/round05-agentN. Never push main or another branch. No PR.
- Address the user as "Cậu".

## Read first, fully
CLAUDE.md, AGENTS.md, docs/BEST-GUIDE-WRITER-BRIEF.md, docs/CLONE-BEST-GUIDES-RUNBOOK.md, scripts/build-guide.mjs, scripts/audit-guides.mjs, data/categories.ts, lib/brand.ts.
The brief and runbook were written for machines. Keep the brief's spec JSON FORMAT, but follow the content rules below (these rules and CLAUDE.md win over the brief). Do not edit the brief, runbook, audit or any shared script.

## Scope
Exactly the slugs in docs/rounds/round-05-agentN.txt. Inputs are committed at scripts/clone/work/<slug>.input.json. Do not touch other slugs.

## NO-SKIP RULE (mandatory, per the user)
These 300 topics were skipped in earlier rounds. The user has reviewed them and states they are all implementable and that the data provided is complete. Therefore:
- You MUST write a guide for EVERY slug in your list. Never skip, never log "duplicate of", never mark skip, never drop a topic for "thin data" or "off intent". There is no skip option in this round.
- Inputs were enriched: `candidates` now holds 15 to 40 products per topic gathered with many query variants. Many topics are meant to be useful variants of an existing guide, so the work is to make each page distinct (see below), not to avoid it.
- If a topic has a sibling guide (input field `siblingGuide`, `previousSkip.note` says "duplicate of X"): the new guide must have a DIFFERENT angle, a different primary pick and a mostly different lineup. Products flagged `inSiblingGuide: true` may appear at most once (and not as the #1 pick). Write a different intro angle, different buying criteria emphasis, different guideTitle wording and a different metaTitle. Put the sibling in `relatedGuides` (title + /guide/<slug>) and do not copy its sentences.
- If a topic looks thin (fewer than 5 on-topic products in `candidates`): first run `node scripts/clone/search.mjs <slug> "<query>"` with 3 or more new queries (brand, size, use case, power source). Then widen to the closest adjacent products that still genuinely serve the topic (say so honestly in the text, for example "closest fits"). A guide with 4 well-described products is acceptable. Do not invent products or specs.
- Price-cap topics ("under-N"): there are no price fields, so build the lineup from the lower-cost end using `price_internal_only` only to select, and write the angle around value trade-offs. Never print any price or the cap as a price claim beyond the title/slug wording allowed by CLAUDE.md.
- The only permitted exception: if after 5 extra searches the input still has ZERO products that fit, do not skip silently. Write the guide as far as the data allows using the nearest adjacent category, and list the slug under "needs user attention" in your final report.
- Only your own slugs; across agents, check `docs/rounds/round-05-slugs.txt` only to keep your angles distinct from each other.

## Per slug
1. Lineup of 5 to 6 truly on-topic products from `candidates` (and `picks` if any). Drop accessories, parts, duplicate listings. Prefer reputable brands with full specs. If fewer than 5 fit, follow the NO-SKIP RULE above (extra searches, then closest adjacent products). Never skip.
2. Research: 2 or 3 web searches SPECIFIC to this topic (specs that matter to older adults, common buying mistakes). Do not skip this step or reuse one search for several guides.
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
Push ONCE at the end, not every 5 guides. Every commit message must start with "[skip ci]" (stops Cloudflare preview builds). At the end: git add only your scripts/clone/work/<slug>.spec.json, data/guides/<slug>.ts and docs/clone-log-agentN.md; commit, then a single git push -u origin claude/round05-agentN. Never commit .env.local or shared files (registries, source-index.json).

## Finish
Report a table: slug | products | metaTitle length | metaDescription length | status (done, or "needs user attention" + reason; never "skip").
