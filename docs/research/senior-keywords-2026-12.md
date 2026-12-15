# Senior best-product keyword research (2026-12-15)

Deliverable: `docs/rounds/topics-1000.tsv` (ranked, with tier, category, family, pattern, cap) and `docs/rounds/topics-1000.txt` (add-topics.mjs format `slug-without-best|Title|category`). Proven competitor slugs: `docs/research/senior-competitor-slugs-2026-12.tsv`.

## Method and limits
- 4 WebSearch queries (shower chairs, walkers under $100, gifts for elderly parents, large-display blood pressure monitors). WebSearch is not Bing, Yahoo or DuckDuckGo, but DDG and Yahoo reuse Bing's index and the same results appear there.
- Mined the post sitemaps of 7 competitor sites (236 sitemap files, about 80,000 URLs): findingdulcinea.com, homegrail.com, caringvillage.com, aluxurylifestyle.com, seniorgearhub.com, rosenberryrooms.com, boundbyflame.com. Kept slugs starting with `best-` that match senior product terms: 1,772 slugs, 288 appear on 2 or more sites (the proven list), 53 on 3 or more. care.com, bobvila.com, helpadvisor.com, elderlifefinancial.com block scripted access (403), so they were read through search results only.
- Candidates were generated from 362 product families (about 11,000 raw slugs), de-duplicated with the neardup normalizer (plural, word order, stop words), scored, and cut to 1,000. Not verified: Amazon availability, number of real on-topic products, whether each `under-N` cap has at least 3 products at or below the cap. Run Stage A / prefilter before writing; expect skips.

## Who ranks
1. **Expired-domain listicle network** (boundbyflame.com, narcosis-the-game.com, lynnbarsigianphotography.com, rosenberryrooms.com, betterhealthwhileaging.net and others): `N Best <Keyword> (<Month> <Year>)` titles, duplicate `/?p=` URLs, thin content. Their shared slug template is the keyword list we mined.
2. **Long-tail affiliate and syndication:** findingdulcinea.com (`best-<noun>-for-<situation>`), homegrail.com, bestreviews.com, aluxurylifestyle.com / comfortalife.com (`/vetted/best-...-for-seniors`), AOL and Yahoo lifestyle roundups.
3. **Real publishers and care brands:** care.com, bobvila.com, livestrong.com, webmd.com, aarp.org, performancehealth.com, caringvillage.com, helpadvisor.com, bannerhealth.com.
4. **Retail and dealers** (Walmart, Rehabmart, Best Buy) own product-page intent; skip them.
- Pattern notes: results repeat the exact long tail ("for seniors", "for elderly", "large display", "with seats"); the same few products recur across lists (Medline and Vaunn shower chairs, iHealth and A&D blood pressure monitors), so lineups will overlap with competitors, which is fine. Many lists carry conflicting dates, so a visible updated date and an honest (2026) H1 are cheap differentiators.

## How the 1,000 were chosen
- Patterns: `X for seniors` / `for elderly` / `for older adults` (separate keywords on Bing), condition and use tails (arthritis, low vision, small bathrooms, after hip replacement, living alone), under-budget caps ($15 to $2,000 by price tier), adjective and feature variants, and gift topics (recipients, occasions, caps).
- Score = pattern weight + family volume + competitor evidence (exact normalized slug on 1 to 4 sites, or the noun appearing in proven slugs). 256 of the 1,000 match a slug already seen on a competitor.
- Quotas: 221 under-budget topics (at most 3 caps per family), 100 gift topics, per-family caps so no single product dominates (173 families).
- Tiers: A = ranks 1 to 250 (write first), B = 251 to 600, C = 601 to 1,000.
- Deliberately excluded: prescription or regulated items (oxygen concentrators, CPAP machines and masks, insulin devices), brand-store pages, how-to and cost pages. Hearing aids appear only as OTC; glucose meters and blood pressure monitors need the "not medical advice" line.

## Next steps
1. Fill the cap-less high-ticket families only when needed (stair lifts, walk-in tubs, hospital beds are flagged `cap` empty).
2. Run `node scripts/clone/neardup.mjs docs/rounds/topics-1000.txt` (0 hits now) before `add-topics.mjs`, then Stage A in batches of about 50 (tier A first) and skip topics with fewer than 3 real products.
3. Adapt `docs/BEST-GUIDE-BRIEF-LEAN.md` to senior products and to the expert voice rule in `CLAUDE.md` before the first writer round.
4. Re-run the sitemap mining in 4 to 6 weeks and compare with Bing Webmaster impressions.
