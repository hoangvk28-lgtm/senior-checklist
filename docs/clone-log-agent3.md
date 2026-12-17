# Clone log: round 01, agent 3

Scope: 25 slugs in docs/rounds/round-01-agent3.txt. Branch claude/round01-agent3.

| slug | status | note |
|---|---|---|
| best-walkers-for-elderly | skip | duplicate of best-walkers-for-seniors |
| best-raised-toilet-seats-for-elderly | skip | duplicate of best-raised-toilet-seats |
| best-compression-socks-for-elderly | skip | duplicate of best-compression-socks-for-seniors |
| best-gifts-for-elderly-women | done | 6 products |
| best-4-wheel-mobility-scooters-for-seniors | done | 6 products |
| best-wheelchair-ramps-for-home | done | 6 products |
| best-stair-lifts-for-seniors | skip | only 2 real stair lifts in input (AmeriGlide Rave 2, Universal Lifts); rest are stair canes, step stools, stair-climbing wheelchairs; search.mjs unavailable (no .env.local) |
| best-walkers-for-elderly | skip | see top (duplicate) |
| best-folding-walkers | done | 6 products |
| best-bariatric-walkers | done | 6 products |
| best-raised-toilet-seats-for-elderly | skip | see top (duplicate) |
| best-infinite-position-lift-chairs | done | 5 products (duplicate color and size listings dropped) |
| best-electric-bidet-toilet-seats | done | 6 products (non-electric seats dropped) |
| best-wrist-blood-pressure-monitors | done | 6 products (upper arm model dropped) |
| best-compression-socks-for-elderly | skip | see top (duplicate) |
| best-shiatsu-foot-massagers | done | 6 products |
| best-orthopedic-pillows | done | 6 products (duplicate color listings dropped) |
| best-power-recliners | done | 6 products (power adapters, nursery and loveseat listings dropped) |
| best-rocker-recliners | done | 6 products |
| best-recumbent-bikes-for-seniors | done | 6 products |
| best-walking-pads-for-seniors | done | 6 products (duplicate Redliro listings dropped) |
| best-shower-benches-for-seniors | done | 5 products (focused on transfer benches; shower chairs dropped to avoid overlap with shower-chairs guides) |
| best-pulse-oximeters-for-home | done | 6 products (duplicate color listings and CONTEC dropped) |
| best-electric-blankets-for-seniors | done | 6 products |
| best-weighted-blankets | done | 6 products (duplicate color listings dropped) |
| best-leg-massagers-for-seniors | done | 6 products (foot-only shiatsu unit dropped) |
| best-massage-chairs-for-seniors | done | 6 products (3 full-body chairs + 3 massage lift recliners; massage pads dropped) |
| best-massage-chairs-for-back-pain | skip | only 1 actual massage chair in input (HOMREST office chair); rest are shiatsu/vibration chair pads and pillows, which match best-back-massagers intent; search.mjs unavailable (no .env.local) |

## Round 02

Scope: docs/rounds/round-02-agent3.txt (13 slugs), written by agent B on branch claude/round02-agentB. Duplicate check against docs/rounds/round-02-slugs.txt and guides already in data/guides/.

| slug | status | note |
|---|---|---|
| best-lightweight-rollators | done | 5 products (VOCIC 22 lb, HOMLAND 20.4 lb, Helavo upright and duplicate color listings dropped as not lightweight or duplicates; Drive Nitro Sprint kept, its weight and rating are not in the input and the review says so) |
| best-bariatric-rollators | skip | duplicate of best-heavy-duty-rollators (round 01 guide already covers 450 to 550 lb bariatric rollators with the same candidates) |
| best-narrow-rollators | done | 6 products (VOCIC Z32 and Helavo are seatless tray walkers, Vive is an open frame walker without seat; all narrow four-wheel walkers, noted in reviews; NOVA listing has inconsistent metric dimensions, only consistent figures used) |
| best-all-terrain-rollators | done | 6 products (Helavo solid-tire variant mentioned in the pneumatic Helavo review instead of a separate pick; byACRE Overland kept, its weight rating and handle range are not in the input and the review says so) |
| best-rollators-with-seats | skip | duplicate of best-rollators-for-seniors (every rollator has a seat; same candidates and intent) |
| best-3-position-lift-chairs | done | 5 products (triple motor infinite position chairs Neioml, Gehtmnl and MCombo 7662 dropped as off-topic; BOSMILLER dropped for missing position data) |
| best-swivel-shower-chairs | done | 6 products (4 swivel chairs, 2 sliding swivel tub benches; Mipllw and Loyoda sliding bench dropped as near duplicates; KOVEXE duplicate color listings dropped) |
| best-shower-chairs-with-wheels | done | 6 products (TooCust dropped: fits only 14 to 16 in toilets; self-propelled VEVOR and bucket-first commodes dropped to keep shower focus) |
| best-no-drill-grab-bars | done | 6 products (4 suction bars, 1 clamp-on tub rail, 1 floor-to-ceiling tension pole; all suction bars framed as balance aids only per the makers' own warnings; duplicate color and pack listings dropped) |
| best-with-handles-raised-toilet-seats | skip | duplicate of best-raised-toilet-seats (round 01 guide's lineup is already 5 of 6 seats with arms or handles, same candidates) |
| best-non-electric-bidet-toilet-seats | done | 6 products (bidet attachments LUXE NEO 120 and CLEAR REAR dropped as not seats; duplicate round and size variants dropped) |
| best-warm-water-bidet-toilet-seats | skip | duplicate of best-electric-bidet-toilet-seats (warm water seats are the heated electric seats that guide covers; same XCQQ S9BL and KEETO B01V candidates, plus Brondell Swash already in best-bidet-toilet-seats) |
| best-upper-arm-blood-pressure-monitors | skip | duplicate of best-blood-pressure-monitors (round 01 guide is all upper arm models with the same iHealth Track and OMRON Bronze, Iron and Platinum candidates) |

## Round 03

Scope: docs/rounds/round-03-agent3.txt (124 slugs), branch claude/round03-agent3. Duplicate check against docs/rounds/round-03-slugs.txt and guides already in data/guides/. search.mjs not run (no .env.local). For under-N guides every product's listing price in the round 03 inputs is at or below the cap; where a slug's own input was thin, in-budget items were taken from other round 03 inputs (noted per row).

| slug | status | note |
|---|---|---|
| best-tablets | skip | duplicate of best-tablets-for-seniors (existing guide) |
| best-tablets-for-low-vision | skip | input has no tablets (low vision paper, eye vitamins, screen magnifiers) |
| best-tablets-for-dementia | skip | only 3 tablets in input; rest are prescription drug listings, a dog supplement and a sorting toy |
| best-tablets-for-simple-use | skip | only 1 tablet (GrandPad, already in best-tablets-for-seniors); rest are cleaning tablets |
| best-tablets-for-first-time-users | skip | no adult tablets in input (manuals, kids learning toys) |
| best-jar-openers-for-weak-hands | skip | duplicate of best-jar-openers-for-arthritis (same intent and candidates) |
| best-jar-openers-for-stuck-lids | skip | duplicate of best-jar-openers-for-seniors (general jar opener intent, same Otstar, OXO and Oleex candidates) |
| best-jar-openers-for-parkinsons | skip | duplicate of best-jar-openers-for-one-handed-use (tremor needs are met by the same one-handed and electric openers; input holds only the arthritis list) |
| best-mattresses | skip | duplicate of best-mattresses-for-seniors (existing guide) |
| best-pillows | skip | duplicate of best-pillows-for-seniors (earlier in round 03 list) |
| best-pillows-for-neck-pain | skip | duplicate of best-orthopedic-pillows (existing cervical pillow guide with the same Royal Therapy, Mellow and CosBed candidates) |
| best-seat-cushions | skip | duplicate of best-seat-cushions-for-seniors (earlier in round 03 list) |
| best-seat-cushions-for-tailbone-pain | skip | duplicate of best-coccyx-cushions-for-tailbone-pain (earlier in round 03 list) |
| best-canes-for-elderly | skip | duplicate of best-canes-for-seniors |
| best-medical-alert-systems-for-elderly | skip | duplicate of best-medical-alert-systems-for-seniors |
| best-reacher-grabbers-for-elderly | skip | duplicate of best-reacher-grabbers-for-seniors (existing guide) |
| best-bedside-commodes-for-seniors | skip | duplicate of best-bedside-commodes (existing guide) |
| best-tens-units-for-seniors | skip | duplicate of best-tens-units (earlier in round 03 list) |
| best-neck-massagers-for-seniors | skip | duplicate of best-neck-massagers (earlier in round 03 list) |
| best-mobility-scooters-under-300 | skip | only 1 scooter in the input lists at or below the cap |
| best-mobility-scooters-under-500 | skip | no scooter in the input lists at or below the cap |
| best-shower-benches-for-seniors-under-50 | skip | in-budget items are shower chairs plus one bamboo stool; that lineup is best-shower-chairs-for-seniors-under-50 (earlier in round 03 list); every transfer bench is over the cap |
| best-medical-alert-systems-under-75 | skip | duplicate of best-medical-alert-systems-for-seniors-under-100 (identical in-budget pool) |
| best-fathers-day-gifts-for-grandma | skip | off-topic keyword (Father's Day gifts are not bought for grandmothers) |
| best-wheelchairs-for-elderly | skip | duplicate of best-wheelchairs-for-seniors |
| best-transport-wheelchairs-for-elderly | skip | duplicate of best-transport-wheelchairs-for-seniors (existing guide) |
| best-bed-rails-for-elderly | skip | duplicate of best-bed-rails-for-seniors (existing guide) |
| best-shower-benches-for-elderly | skip | duplicate of best-shower-benches-for-seniors (existing guide) |
| best-toilet-safety-rails-for-elderly | skip | duplicate of best-toilet-safety-rails-for-seniors |
| best-pulse-oximeters-for-elderly | skip | duplicate of best-pulse-oximeters-for-seniors |
| best-weighted-blankets-for-elderly | skip | duplicate of best-weighted-blankets-for-seniors |
| best-leg-massagers-for-elderly | skip | duplicate of best-leg-massagers-for-seniors (existing guide) |
| best-back-massagers-for-elderly | skip | duplicate of best-back-massagers-for-seniors |
| best-adaptive-clothing-for-elderly | skip | duplicate of best-adaptive-clothing-for-seniors |
| best-hospital-beds-for-elderly | skip | duplicate of best-hospital-beds-for-seniors (existing guide) |
| best-lumbar-supports-for-elderly | skip | duplicate of best-lumbar-supports-for-seniors |
| best-lightweight-vacuums-for-elderly | skip | duplicate of best-lightweight-vacuums-for-seniors |
| best-patient-lifts-for-seniors | skip | duplicate of best-patient-lifts (existing guide) |
| best-transfer-benches-for-seniors | skip | duplicate of best-transfer-benches-for-elderly |
| best-bath-mats-for-seniors | skip | duplicate of best-non-slip-bath-mats |
| best-wheelchair-cushions-for-seniors | skip | duplicate of best-seat-cushions-for-wheelchairs (existing guide) |
| best-christmas-gifts-for-elderly | skip | duplicate of best-christmas-gifts-for-seniors |
| best-birthday-gifts-for-elderly | skip | duplicate of best-birthday-gifts-for-seniors |
| best-mothers-day-gifts-for-elderly | skip | duplicate of best-mothers-day-gifts-for-seniors |
| best-fathers-day-gifts-for-elderly | skip | duplicate of best-fathers-day-gifts-for-seniors |
| best-valentines-day-gifts-for-elderly | skip | duplicate of best-valentines-day-gifts-for-seniors |
| best-thanksgiving-gifts-for-elderly | skip | duplicate of best-thanksgiving-gifts-for-seniors |
| best-get-well-gifts-for-elderly | skip | duplicate of best-get-well-gifts-for-seniors |
| best-sympathy-gifts-for-elderly | skip | duplicate of best-sympathy-gifts-for-seniors |
| best-housewarming-gifts-for-elderly | skip | duplicate of best-housewarming-gifts-for-seniors |
| best-easter-gifts-for-elderly | skip | duplicate of best-easter-gifts-for-seniors |
| best-retirement-gifts-for-elderly | skip | duplicate of best-retirement-gifts-for-seniors |
| best-anniversary-gifts-for-elderly | skip | duplicate of best-anniversary-gifts-for-seniors |
| best-grandparents-day-gifts-for-elderly | skip | duplicate of best-grandparents-day-gifts-for-seniors |
| best-hanukkah-gifts-for-elderly | skip | duplicate of best-hanukkah-gifts-for-seniors |
| best-new-years-gifts-for-elderly | skip | duplicate of best-new-years-gifts-for-seniors |
| best-otc-hearing-aids-for-restaurants | done | 6 products (Atom One with dials, Flaygo, TTQ and Auiioes left out: no crowd or restaurant setting stated) |
| best-tablets-for-video-calls | done | 5 products (Meta Portal dropped: not a tablet; kids tablets, ECOPAD 2MP camera, stand dropped) |
| best-heating-pads-for-arthritis | done | 6 products (joint wraps, hand warmers, one flat pad; RENPHO already in two heating pad guides left out) |
| best-heating-pads-for-shoulder-pain | done | 5 products (Comfytemp, iDOO and MISSVIVI already in best-heating-pads-for-neck-pain left out) |
| best-compression-socks-for-diabetics | done | 5 products (athletic copper and nurse compression packs dropped; BraceAbility kept with note on its inconsistent pressure claim) |
| best-jar-openers-for-arthritis | done | 6 products (ReneeChef from weak-hands input, Regent pads from parkinsons input; OXO and Otstar listings already in best-jar-openers-for-seniors left out) |
| best-jar-openers-for-one-handed-use | done | 6 products (electric, two under-cabinet, countertop wedge, two sticky mat sets; Kinsman SoloGrip dropped: no listing data) |
| best-air-fryers-for-seniors | done | 6 products (dial, window, slim and 6 qt picks; Chefman duplicates of the same design left out) |
| best-mattresses-for-back-pain | done | 6 hybrids (EGOHOME queen left out: same design as the king already in two mattress guides) |
| best-mattresses-for-hip-pain | done | 6 products: 4 hybrids (REGOSS and Brezora from side-sleepers input) plus 2 toppers as a budget alternative |
| best-mattresses-for-side-sleepers | done | 6 mattresses (REGOSS and Brezora used in hip-pain guide left out to avoid repeats) |
| best-pillows-for-side-sleepers | done | 6 products incl. Contour Legacy knee pillow (Cozyplayer, CosBed and Mellow already in best-orthopedic-pillows left out) |
| best-seat-cushions-for-long-sitting | done | 5 gel cushions (Cushion Lab, TushGuard foam, OMCOZY, CushZone and SitCushion already in office-chair or sciatica guides left out) |
| best-cordless-vacuums-for-seniors | done | 6 cordless models (corded Bissell 2033M and Dyson V10 left out) |
| best-canes-for-seniors-under-50 | done | 6 canes, upper band of budget (HurryCane and KingPavonini dual-handle from canes-for-elderly input; no overlap with canes-under-35 or under-25) |
| best-canes-under-35 | done | 6 canes pooled from round-03 cane inputs (own input mostly wooden or novelty canes); no overlap with under-50 or under-25 |
| best-canes-under-25 | done | 6 canes pooled from round-03 cane inputs (own input was off-topic: candy canes, books, props); no overlap with under-35 or under-50 |
| best-medical-alert-systems-for-seniors-under-100 | done | 6 products by device price: 2 professionally monitored, 2 family-direct cellular, 2 no-fee pagers (ADT, Medical Guardian and CallToU intercom pooled from other medical alert inputs) |
| best-medical-alert-systems-under-50 | done | 5 no-fee caregiver alert systems (no monitored system exists under the cap; guide says so plainly; listings titled with another brand's name are named by their own brand) |
| best-reacher-grabbers-for-seniors-under-25 | done | 6 reachers (EZPIK and DMI already in best-reacher-grabbers-for-seniors and over the cap left out) |
| best-magnifying-glasses-for-seniors | done | 6 handheld magnifiers (2 page, 4 round); no overlap with best-magnifying-glasses-for-coins |
| best-reading-glasses-for-seniors | done | 6 readers (multi-packs, metal, screen, progressive, high power); JMH magnifier in input left out as off-topic |
| best-knee-braces-for-seniors | done | 6 supports (3 wraparounds, 2 sleeves, 1 gentle warmer); knee massager left out as off-topic |
| best-adaptive-utensils-for-seniors | done | 6 picks: wide, weighted, foam, bendable, strapped sets plus foam tubing for own cutlery |
| best-lift-chairs-under-300 | done | 6 power lift recliners all under the cap when checked (2 pooled from power-lift-recliners and heavy-duty inputs); office chairs and mechanic creepers in input left out as off-topic |
| best-lift-chairs-under-500 | done | 6 lift recliners under the cap when checked, none shared with under-300 (4 pooled from other lift chair and recliner inputs); office chair and floor lifts in input left out |
| best-otc-hearing-aids-under-100 | done | 5 rechargeable sets; left out Audien and LAMYOO (already in other hearing aid guides), a set marketed for severe loss, and a near-identical duplicate listing |
| best-otc-hearing-aids-under-150 | done | 6 sets in varied styles, none shared with under-100 or the existing hearing aid guides (5 pooled from other hearing aid inputs); left out a set marketed for severe loss |
| best-mattresses-under-100 | done | 5 mattresses (1 full hybrid, 4 thin twins); only these were real mattresses under the cap; a floor futon and a mattress pad in the input left out |
| best-mattresses-under-150 | done | 5 mattresses (2 hybrids, 3 foam), none shared with under-100 (4 pooled from under-100 and mattresses-for-elderly inputs); truck-bed air mattress, wedges and support pads in input left out |
| best-recliners-under-100 | done | 4 recliners (only 4 real recliners under the cap); cushions, covers, floor pads and sheepskin in input left out |
| best-mothers-day-gifts-for-seniors | skip | duplicate of best-gifts-for-elderly-mom |
| best-fathers-day-gifts-for-seniors | skip | duplicate of best-gifts-for-elderly-dad |
| best-retirement-gifts-for-seniors | skip | duplicate of best-gifts-for-retirees |
| best-birthday-gifts-for-grandma | skip | duplicate of best-gifts-for-grandma |
| best-mothers-day-gifts-for-grandma | skip | duplicate of best-gifts-for-grandma |
| best-retirement-gifts-for-grandma | skip | duplicate of best-gifts-for-retirees |
| best-grandparents-day-gifts-for-grandma | skip | duplicate of best-gifts-for-grandma |
| best-christmas-gifts-for-seniors | done | 6 gifts; a profanity-titled password logbook and a chocolate basket in the input left out |
| best-birthday-gifts-for-seniors | done | 6 products; ageist memory gag items left out |
| best-valentines-day-gifts-for-seniors | done | 6 products; non-grip fuzzy socks left out (slip risk) |
| best-thanksgiving-gifts-for-seniors | done | 6 products; bulk party favors, graduation tumbler and gag snack left out |
| best-get-well-gifts-for-seniors | done | 6 products; candle left out (fire risk with oxygen), GiftPeak candle flagged |
| best-sympathy-gifts-for-seniors | done | 6 products; mom-only memorial ornaments and butterfly left out (suit adult children, not a grieving senior) |
| best-housewarming-gifts-for-seniors | done | 6 products; candles with flame, crystal tree and crochet toast left out; grinder pooled from own input |
| best-easter-gifts-for-seniors | done | 6 products; back scratcher bulk packs, fidget board and graduation sign left out |
| best-anniversary-gifts-for-seniors | done | 6 products; 5th/15th anniversary items, stocking stuffers and scented candles left out |
| best-grandparents-day-gifts-for-seniors | done | 6 products; old folks joke book and wine-themed retirement day clock left out |
| best-hanukkah-gifts-for-seniors | done | 6 products; Christmas-style ornaments, bulk tumbler sets and candles left out |
| best-new-years-gifts-for-seniors | done | 6 products; own input mostly graduation and college items (left out); birthday board and calendar clock pooled |
| best-christmas-gifts-for-grandma | done | 6 products; no overlap with the seniors Christmas guide; necklace (clasp) and 40 oz tumbler left out |
| best-valentines-day-gifts-for-grandma | done | 6 products; necklaces with roses, ice cream spoon and cutting board left out |
| best-thanksgiving-gifts-for-grandma | done | 6 products; necklace set, 40 oz tumbler and Christmas wind chimes left out |
| best-get-well-gifts-for-grandma | done | 6 products; stone bracelet (healing claims) and items already used in the seniors guide left out |
| best-sympathy-gifts-for-grandma | skip | duplicate of best-sympathy-gifts-for-seniors / best-gifts-for-widows; own input is loss-of-grandma memorials for grandchildren (off-audience) |
| best-housewarming-gifts-for-grandma | done | 6 products; necklace, healing-stone bracelet, candle set and Mimi towels left out |
| best-easter-gifts-for-grandma | done | 6 products; cross bracelet (stone energy claims), gift sets with candles, 40 oz tumbler left out |
| best-anniversary-gifts-for-grandma | done | 5 products; joke candle about grandpa, rose necklaces, cross necklace, keychain and boards already used elsewhere left out |
| best-bed-rails-for-seniors-under-100 | done | 6 products; includes one fold-down guard rail with care-team caveat |
| best-toilet-safety-rails-for-seniors-under-50 | done | 5 products; Medical king frame left out (same design as Lianjindun) |
| best-pulse-oximeters-for-seniors-under-25 | done | 5 products; Zacurate 500 Series left out (same as 500DL) |
| best-weighted-blankets-for-seniors-under-50 | done | 5 products; Topcee 15 lb left out (same design as L'AGRATY), 20 lb blankets left out as too heavy, heated throw and fleece throw off-topic |
| best-leg-massagers-for-seniors-under-100 | done | 6 products; 3 pooled from other leg massager inputs (own input had 4 under cap, one a vibration foot plate); maker medical claims not repeated |
| best-back-massagers-for-seniors-under-50 | done | 6 products; massage gun included only as caregiver-use pick with cautions; Mo Cuishle and second massage gun left out |
| best-adaptive-clothing-for-seniors-under-50 | done | 6 products; Aylashine bedridden velcro set and duplicate Silverts open-back pieces left out |
| best-lumbar-supports-for-seniors-under-25 | done | 6 products; 5 pooled from other lumbar inputs (own input had 1 usable pillow plus braces and a heat strap) |
| best-zero-gravity-chairs-for-seniors-under-100 | done | 6 products; 4 pooled; massage, heated and 2-pack chairs left out, DUMOS left out (same listing as NEWBULIG) |
| best-lightweight-vacuums-for-seniors-under-100 | done | 6 products, all pooled; own input was bath mats only (off-topic) |

# Clone log: round 04, agent 3

Scope: 88 slugs in docs/rounds/round-04-agent3.txt. Branch claude/round04-agent3.

| slug | status | note |
|---|---|---|
| best-recumbent-bikes | skip | duplicate of best-recumbent-bikes-for-seniors (existing guide) |
| best-recumbent-bikes-for-apartments | skip | duplicate of best-recumbent-bikes-for-small-spaces |
| best-walking-pads | skip | duplicate of best-walking-pads-for-seniors (existing guide) |
| best-walking-pads-for-apartments | skip | duplicate of best-walking-pads-for-small-spaces |
| best-walking-pads-for-home | skip | duplicate of best-walking-pads-for-seniors (existing guide) |
| best-walking-pads-for-low-impact | skip | duplicate of best-walking-pads-for-seniors (every walking pad is low impact; pool also mixes vibration plates and seated ellipticals) |
| best-handheld-shower-heads | skip | duplicate of best-handheld-shower-heads-for-seniors (existing guide) |
| best-shower-mats-for-seniors | skip | duplicate of best-bath-mats-for-elderly (in-shower suction mats are the same product) |
| best-thermometers | skip | duplicate of best-thermometers-for-seniors (existing guide) |
| best-thermometers-for-home | skip | duplicate of best-thermometers-for-seniors (existing guide) |
| best-automatic-pill-dispensers | skip | duplicate of best-automatic-pill-dispensers-for-elderly |
| best-automatic-pill-dispensers-for-monthly-use | skip | duplicate of best-automatic-pill-dispensers-for-elderly (nearly every automatic dispenser is a 28 to 31 day tray) |
| best-automatic-pill-dispensers-for-locking | skip | duplicate of best-automatic-pill-dispensers-for-dementia (same locked-dispenser intent and pool) |
| best-senior-cell-phones-for-simple-use | skip | duplicate of best-senior-cell-phones (existing guide, same phones) |
| best-dementia-clocks-for-dementia | skip | duplicate of best-dementia-clocks (existing guide) |
| best-dementia-clocks-for-alzheimers | skip | duplicate of best-dementia-clocks (existing guide) |
| best-electric-blankets | skip | duplicate of best-electric-blankets-for-seniors (existing guide) |
| best-back-braces | skip | duplicate of best-back-braces-for-elderly |
| best-air-purifiers | skip | duplicate of best-air-purifiers-for-seniors (existing guide) |
| best-air-purifiers-for-small-rooms | skip | duplicate of best-air-purifiers-for-bedrooms (same small-room, quiet intent) |
| best-reaching-tools-for-seniors | skip | duplicate of best-reacher-grabbers-for-seniors (existing guide) |
| best-senior-cell-phones-under-50 | skip | fewer than 4 real senior phones under $50 across inputs |
| best-handheld-shower-heads-for-small-bathrooms | skip | duplicate of best-handheld-shower-heads-for-seniors (same generic pool, no size-specific products) |
| best-dementia-clocks-under-15 | skip | no dementia clock under $15 in any input (cheapest $25.49) |
| best-dementia-clocks-under-20 | skip | no dementia clock under $20 in any input (cheapest $25.49) |
| best-electric-blankets-under-25 | skip | only 2 heated blankets under $25 across inputs |
| best-fall-detection-devices-for-seniors | skip | duplicate of best-with-fall-detection-medical-alert-systems-for-seniors (existing guide, same products: ADT, LogicMark, SecuLife, CoCo) |
| best-handheld-shower-heads-for-arthritis | skip | duplicate of best-handheld-shower-heads-for-seniors (that guide already ranks big switch, pause and grip; same YOO.MEE, GwernKB, FASDUNT, AquaCare pool) |
| best-handheld-shower-heads-for-limited-mobility | skip | duplicate of best-handheld-shower-heads-for-seniors (long hose and low-reach mount already its angle; same generic pool) |
| best-dementia-activities-for-seniors | skip | duplicate of best-gifts-for-seniors-with-dementia (existing guide uses the same activity products: Joyful Generations cards, water painting sheets, large piece puzzles, Easy Color and Frame) |
| best-walking-pads-for-seniors-under-200 | done | 6 products |
| best-handheld-shower-heads-under-25 | done | 6 products; pooled from sibling inputs: Medline Premium, AquaSense 3-Setting, JDO 6-Setting, Briout 5-Setting, Marbrasse 3-Setting |
| best-handheld-shower-heads-under-35 | done | 6 products; pooled from sibling inputs: Carex Handheld, NOVA Handheld, Umyder 8-Mode, BESAQUO 9-Function |
| best-thermometers-under-15 | done | 6 products; pooled from sibling inputs: Vicks SpeedRead, femometer DET-306, ANMEATE Non-Contact, Viproud Non-Contact, Boncare Digital |
| best-thermometers-under-20 | done | 6 products; pooled from sibling inputs: Braun Digital, iHealth PT3, Viproud No-Touch, GoodBaby Non-Contact |
| best-automatic-pill-dispensers-for-seniors-under-200 | done | 6 products; pooled from sibling inputs: LiveFine 28-Day, LiveFine Auto |
| best-senior-cell-phones-under-75 | done | 6 products; pooled from sibling inputs: artfone G3 |
| best-electric-blankets-under-35 | done | 6 products; pooled from sibling inputs: Hansleep Heated, Beautyrest Reversible, WindWeave Heated, VENTIMI Heated |
| best-back-braces-under-25 | done | 6 products; pooled from sibling inputs: FEATOL Back, TESETON Back, FVVWVV Breathable |
| best-back-braces-under-35 | done | 6 products; pooled from sibling inputs: MUELLER Sports, SOLOEVER Copper, CODIAO Ultra-Thin, Copper Compression |
| best-air-purifiers-under-50 | done | 6 products; pooled from sibling inputs: MOOKA B-D02L, Purivortex PX500 |
| best-air-purifiers-under-75 | done | 6 products; pooled from sibling inputs: MOOKA KJ190H, ECOSELF HEPA, AIRTOK H13 |
| best-pedal-exercisers-for-seniors | done | 6 products |
| best-recumbent-bikes-for-arthritis | done | 6 products |
| best-recumbent-bikes-for-back-pain | done | 6 products |
| best-recumbent-bikes-for-small-spaces | done | 6 products |
| best-heavy-duty-recumbent-bikes | done | 6 products |
| best-walking-pads-for-small-spaces | done | 6 products |
| best-walking-pads-for-under-desk | done | 6 products |
| best-bathroom-scales-for-seniors | done | 6 products |
| best-thermometers-for-low-vision | done | 6 products; pooled from sibling inputs: Reizen Talking, iHealth PT3, GoodBaby No-Touch, Exergen TAT-2000C+, Viproud No-Touch, ANMEATE Non-Contact |
| best-thermometers-for-forehead | done | 6 products |
| best-automatic-pill-dispensers-for-dementia | done | 6 products; pooled from sibling inputs: MedReady Automatic, LiveFine 28-Day, LiveFine 21-Compartment |
| best-automatic-pill-dispensers-for-caregivers | done | 6 products |
| best-senior-cell-phones-for-hearing-loss | done | 6 products; pooled from sibling inputs: artfone G6, artfone G3, Easyfone T6, Lively Jitterbug |
| best-senior-cell-phones-for-low-vision | done | 6 products; pooled from sibling inputs: Lively Jitterbug, BLU K2, Easyfone T6 |
| best-dementia-clocks-for-low-vision | done | 6 products; pooled from sibling inputs: Robin Day |
| best-electric-blankets-for-twin-beds | done | 6 products |
| best-electric-blankets-for-queen-beds | done | 6 products |
| best-back-braces-for-osteoporosis | done | 6 products |
| best-back-braces-for-posture | done | 6 products |
| best-air-purifiers-for-bedrooms | done | 6 products |
| best-air-purifiers-for-allergies | done | 6 products |
| best-gps-trackers-for-seniors | done | 6 products, 2 web searches (re-run) |
| best-hearing-amplifiers-for-seniors | done | 6 products, 2 web searches (re-run); dropped Reizen (no data), OTC hearing aids, duplicate IROGER |
| best-tv-listening-devices-for-seniors | done | 6 products, 2 web searches (re-run); dropped duplicate TV Ears 11741 and weaker listings |
| best-amplified-phones-for-seniors | done | 6 products, 2 web searches (re-run); categorySlug comfort-daily-living per input; dropped KX-TGU433W (+12 dB only), accessory handset, duplicate multi-handset listings |
| best-digital-photo-frames-for-seniors | done | 6 products, 2 web searches (re-run) |
| best-diabetic-socks-for-seniors | done | 6 products, 2 web searches (re-run); distinct from best-compression-socks-for-diabetics, no shared products |
| best-orthopedic-insoles-for-seniors | done | 5 products, 2 web searches (re-run); dropped heel and supination wedges and generic inserts |
| best-space-heaters-for-seniors | done | 6 products, 2 web searches (re-run) |
| best-single-serve-coffee-makers-for-seniors | done | 6 products, 2 web searches (re-run) |
| best-rice-cookers-for-seniors | done | 6 products, 2 web searches (re-run) |
| best-slow-cookers-for-seniors | done | 6 products, 2 web searches (re-run); dropped cookbooks and oversize models |
| best-electric-pressure-cookers-for-seniors | done | 6 products, 2 web searches (re-run); dropped canners, commercial model and duplicate colors |
| best-induction-cooktops-for-seniors | done | 6 products, 2 web searches (re-run); dropped built-in 30 inch cooktops and lesser-documented portables |
| best-lightweight-cookware-for-seniors | done | 6 products, 2 web searches (re-run); dropped heavy-gauge T-Fal and tri-ply HexClad sets |
| best-food-choppers-for-seniors | done | 6 products, 2 web searches (re-run); dropped Ninja Express Chop (conflicting capacity data) and lesser listings |
| best-blenders-for-seniors | done | 6 products, 2 web searches (re-run); dropped Oster (sparse data) and Ninja BL610 (near-duplicate of BR201) |
| best-toasters-for-seniors | done | 6 products, 2 web searches (re-run); dropped duplicate Hamilton Beach and BLACK+DECKER listings |
| best-step-stools-for-seniors | done | 6 products, 2 web searches (re-run); categorySlug easy-kitchen per input; dropped handle-less platform stool and 4-step ladder |
| best-lightweight-garden-tools-for-seniors | done | 6 products, 2 web searches (re-run); kneelers dropped (existing garden kneeler guide), reacher dropped, steel/wood set dropped |
| best-video-doorbells-for-seniors | done | 6 products, 2 web searches (re-run); dropped push-to-talk TKMARS and near-duplicate monitor kits |
| best-home-security-cameras-for-seniors | done | 6 products, 2 web searches (re-run); dropped Anona 4K 2-packs and generic 2-pack |
| best-smart-locks-for-seniors | done | 6 products, 2 web searches (re-run); dropped eufy C32 (interior doors only) and duplicate Philips deadbolt |
| best-radios-for-seniors | done | 6 products, 2 web searches (re-run); dropped near-duplicate DreamSky and BAIJIALI portables |
| best-tricycles-for-seniors | done | 6 products, 2 web searches (re-run); one e-trike kept (Jasion); other e-trikes and duplicate color listings dropped |
| best-sunglasses-for-seniors | done | 6 products, 2 web searches (re-run); dropped fashion frames and multi-pack duplicates |

## Round 05

Agent 3, branch claude/round05-agent3. 22 of 79 slugs written (2 web searches each), all audit ok. Writing stopped at best-bedside-commodes-for-seniors because the shared web search budget for this turn ran out; the remaining 57 slugs need a follow-up run with fresh search budget.

| slug | status | notes |
|---|---|---|
| best-back-massagers-for-seniors | done | 5 products, 2 web searches, 3260 words |
| best-jar-openers-for-parkinsons | done | 6 products, 2 web searches, 2636 words |
| best-jar-openers-for-stuck-lids | done | 6 products, 2 web searches, 2605 words |
| best-jar-openers-for-weak-hands | done | 6 products, 2 web searches, 2653 words |
| best-lightweight-vacuums-for-seniors | done | 6 products, 2 web searches, 3514 words |
| best-mattresses | done | 6 products, 2 web searches, 2704 words |
| best-pill-organizers-for-large-print | done | 5 products, 2 web searches, 2696 words |
| best-pill-organizers-for-seniors | done | 5 products, 2 web searches, 2868 words |
| best-pill-organizers-for-weekly-use | done | 6 products, 2 web searches, 3008 words |
| best-pillows | done | 6 products, 2 web searches, 2605 words |
| best-pillows-for-neck-pain | done | 6 products, 2 web searches, 2623 words |
| best-pulse-oximeters-for-seniors | done | 6 products, 2 web searches, 4354 words |
| best-raised-toilet-seats-for-after-knee-surgery | done | 5 products, 2 web searches, 2786 words |
| best-raised-toilet-seats-for-bariatric | done | 5 products, 2 web searches, 2985 words |
| best-reacher-grabbers | done | 6 products, 2 web searches, 3544 words |
| best-reacher-grabbers-for-elderly | done | 5 products, 2 web searches, 3596 words |
| best-reacher-grabbers-for-kitchens | done | 6 products, 2 web searches, 3633 words |
| best-seat-cushions | done | 6 products, 2 web searches, 2602 words |
| best-seat-cushions-for-tailbone-pain | done | 6 products, 2 web searches, 2612 words |
| best-tablets | done | 6 products, 2 web searches, 2950 words |
| best-walkers | done | 5 products, 2 web searches, 3154 words |
| best-weighted-blankets-for-seniors | done | 5 products, 2 web searches, 3600 words |

Note: several guides (pillows, seat cushions, jar openers, mattresses) are about 2,600 to 2,700 words, under the 2,900 to 3,100 brief target.

## Round 05 batch 2 (2026-12-17)

Batch file: /home/claude/r5-lists/batch2-agent3.txt (32 slugs). All 32 written, none skipped. Exactly 2 WebSearch calls per slug (64 total). Products come only from the input data; no Amazon search was run. Every guide built with build-guide.mjs and passed audit. Registries were not touched (register scripts not run).

| slug | status | notes |
|---|---|---|
| best-bedside-commodes-for-seniors | done | 6 products, 2 web searches, 3771 words, metaTitle 36, metaDescription 148 |
| best-tens-units-for-seniors | done | 6 products, 2 web searches, 3273 words, metaTitle 34, metaDescription 149 |
| best-neck-massagers-for-seniors | done | 6 products, 2 web searches, 3100 words, metaTitle 38, metaDescription 153 |
| best-mothers-day-gifts-for-seniors | done | 6 products, 2 web searches, 3099 words, metaTitle 34, metaDescription 149 |
| best-fathers-day-gifts-for-seniors | done | 6 products, 2 web searches, 3071 words, metaTitle 33, metaDescription 146 |
| best-retirement-gifts-for-seniors | done | 6 products, 2 web searches, 2841 words, metaTitle 36, metaDescription 156 |
| best-birthday-gifts-for-grandma | done | 6 products, 2 web searches, 2749 words, metaTitle 41, metaDescription 154 |
| best-mothers-day-gifts-for-grandma | done | 6 products, 2 web searches, 2726 words, metaTitle 37, metaDescription 151 |
| best-sympathy-gifts-for-grandma | done | 6 products, 2 web searches, 2848 words, metaTitle 36, metaDescription 154 |
| best-retirement-gifts-for-grandma | done | 6 products, 2 web searches, 2646 words, metaTitle 35, metaDescription 146 |
| best-grandparents-day-gifts-for-grandma | done | 6 products, 2 web searches, 3308 words, metaTitle 41, metaDescription 149 |
| best-transport-wheelchairs-for-elderly | done | 6 products, 2 web searches, 3187 words, metaTitle 40, metaDescription 154 |
| best-bed-rails-for-elderly | done | 6 products, 2 web searches, 3183 words, metaTitle 35, metaDescription 158 |
| best-shower-benches-for-elderly | done | 6 products, 2 web searches, 3003 words, metaTitle 40, metaDescription 157 |
| best-leg-massagers-for-elderly | done | 6 products, 2 web searches, 2889 words, metaTitle 40, metaDescription 153 |
| best-hospital-beds-for-elderly | done | 6 products, 2 web searches, 3025 words, metaTitle 40, metaDescription 155 |
| best-patient-lifts-for-seniors | done | 6 products, 2 web searches, 2986 words, metaTitle 40, metaDescription 158 |
| best-bath-mats-for-seniors | done | 6 products, 2 web searches, 2774 words, metaTitle 40, metaDescription 153 |
| best-wheelchair-cushions-for-seniors | done | 6 products, 2 web searches, 2711 words, metaTitle 38, metaDescription 160 |
| best-medical-alert-systems-for-living-alone | done | 6 products, 2 web searches, 3065 words, metaTitle 38, metaDescription 156 |
| best-medical-alert-systems-for-home | done | 6 products, 2 web searches, 2869 words, metaTitle 37, metaDescription 157 |
| best-transport-wheelchairs-for-travel | done | 6 products, 2 web searches, 2650 words, metaTitle 35, metaDescription 160 |
| best-bed-rails | done | 6 products, 2 web searches, 2806 words, metaTitle 40, metaDescription 158 |
| best-bed-rails-for-adults | done | 6 products, 2 web searches, 2652 words, metaTitle 27, metaDescription 158 |
| best-shower-benches | done | 6 products, 2 web searches, 2565 words, metaTitle 38, metaDescription 157 |
| best-shower-benches-for-bariatric | done | 6 products, 2 web searches, 2587 words, metaTitle 31, metaDescription 157 |
| best-toilet-safety-rails-for-bariatric | done | 5 products, 2 web searches, 2572 words, metaTitle 36, metaDescription 155 |
| best-automatic-pill-dispensers-for-seniors | done | 6 products, 2 web searches, 2693 words, metaTitle 44, metaDescription 152 |
| best-back-braces-for-seniors | done | 6 products, 2 web searches, 2574 words, metaTitle 30, metaDescription 160 |
| best-leg-massagers | done | 6 products, 2 web searches, 2552 words, metaTitle 33, metaDescription 157 |
| best-leg-massagers-for-swollen-legs | done | 6 products, 2 web searches, 2648 words, metaTitle 37, metaDescription 156 |
| best-back-massagers-for-chairs | done | 6 products, 2 web searches, 3444 words, metaTitle 37, metaDescription 158 |

Notes:
- best-bedside-commodes-for-seniors keeps the preset lineup: #1 Medline Microban 3-in-1 B09YMZ1DR5, then B0H1MB2GTX, B003DQKF3K, B0H4QHXR7S, B0GVNTZHD3, B0G1YGBQ8G.
- best-toilet-safety-rails-for-bariatric has 5 products (within the 4 to 7 range).
- best-back-massagers-for-chairs: sibling best-massage-cushions covers vibration cushions, so this guide leads with strap-on shiatsu units (#1 Snailax shiatsu chair pad B076HWNCP5), with no sibling products.
- best-leg-massagers-for-swollen-legs: no sibling products; sibling best-leg-massagers-for-circulation is linked in relatedGuides.
- Several guides are 2,550 to 2,700 words, which is above the 2,500 minimum but under the brief target of 2,900 to 3,100.

## Round 05 batch 3 (2026-12-17)

| slug | status | details |
|---|---|---|
| best-hospital-beds | done | 6 products, 3 web searches, 3431 words, metaTitle 41, metaDescription 159 |
| best-hospital-beds-for-home | done | 6 products, 3 web searches, 3456 words, metaTitle 45, metaDescription 157 |
| best-heavy-duty-hospital-beds | done | 6 products, 3 web searches, 3216 words, metaTitle 48, metaDescription 154 |
| best-hospital-beds-for-caregivers | done | 6 products, 3 web searches, 3146 words, metaTitle 45, metaDescription 160 |
| best-lumbar-supports-for-back-pain | done | 6 products, 3 web searches, 3036 words, metaTitle 42, metaDescription 156 |
| best-large-button-phones-for-elderly | done | 6 products, 3 web searches, 2821 words, metaTitle 44, metaDescription 157 |
| best-walking-shoes-for-elderly | done | 6 products, 3 web searches, 2640 words, metaTitle 45, metaDescription 153 |
| best-electric-bikes-for-elderly | done | 6 products, 3 web searches, 2855 words, metaTitle 46, metaDescription 152 |
| best-hand-massagers-for-seniors | done | 6 products, 3 web searches, 2524 words, metaTitle 37, metaDescription 155 |
| best-cooling-pillows-for-seniors | done | 6 products, 3 web searches, 2521 words, metaTitle 39, metaDescription 153 |
| best-air-fryers-for-one-person | done | 6 products, 3 web searches, 2513 words, metaTitle 42, metaDescription 152 |
| best-air-fryers-for-easy-use | done | 6 products, 3 web searches, 2519 words, metaTitle 42, metaDescription 152 |
| best-cordless-vacuums-for-limited-mobility | done | 6 products, 3 web searches, 2510 words, metaTitle 47, metaDescription 157 |
| best-cordless-vacuums-for-hardwood-floors | done | 6 products, 3 web searches, 2514 words, metaTitle 39, metaDescription 151 |
| best-bath-mats-for-elderly | done | 6 products, 3 web searches, 2524 words, metaTitle 48, metaDescription 153 |
| best-wheelchair-cushions-for-elderly | done | 6 products, 3 web searches, 3214 words, metaTitle 42, metaDescription 155 |
| best-heavy-duty-bedside-commodes | done | 6 products, 3 web searches, 3025 words, metaTitle 43, metaDescription 151 |
| best-large-button-phones-for-landlines | done | 6 products, 3 web searches, 2858 words, metaTitle 45, metaDescription 158 |
| best-large-button-phones-for-home | done | 6 products, 3 web searches, 2837 words, metaTitle 42, metaDescription 149 |
| best-magnifying-glasses-for-reading | done | 6 products, 3 web searches, 2982 words, metaTitle 43, metaDescription 156 |
| best-adaptive-utensils-for-tremors | done | 6 products, 3 web searches, 2749 words, metaTitle 41, metaDescription 156 |
| best-slip-on-shoes-for-seniors | done | 6 products, 3 web searches, 2676 words, metaTitle 47, metaDescription 154 |

### Batch 3 notes

- best-hospital-beds: #1 VEICAR B0DTFDT6CP; sibling best-hospital-beds-for-seniors linked, no sibling products
- best-hospital-beds-for-home: #1 ProHeal home-style B0FY7B8QSJ; VEICAR rotating B0HN52PGBH borrowed from best-hospital-beds input (also in best-hospital-beds-for-elderly input); 2 adjustable bases as closest fits
- best-heavy-duty-hospital-beds: #1 Tuffcare Century Max B004HIUYMA and ProHeal mattress B0CWVN6WYG borrowed from best-hospital-beds-for-caregivers input; no sibling (bariatric) products
- best-hospital-beds-for-caregivers: #1 UTGRESE B0HF4M4NTD; distinct lineup from other hospital bed guides; CoolShields positioning pad as caregiver add-on
- best-lumbar-supports-for-back-pain: #1 TANYOO recliner pillow B0D1QPS871; day-to-night angle; no sibling products
- best-large-button-phones-for-elderly: #1 VTech SN1127 B0BL2QS8KT; match-by-need angle; no sibling products
- best-walking-shoes-for-elderly: #1 Easy Spirit Romy B07B9LQ7Z5; no sibling-flagged products; FitVille B0CFXDL1KX also in diabetic-shoes guide (not #1 here)
- best-electric-bikes-for-elderly: #1 ANCHEER fat tire trike B0H93DNLYS; no sibling-flagged products; Funhang B0G92J1C9Z and TST B0HKJDQ7KC also appear in under-750 guide
- best-hand-massagers-for-seniors: #1 ALLJOY air compression B0HCBZGQT5; no sibling-flagged products; lineup avoids the arthritis, elderly, home and generic hand massager lineups
- best-cooling-pillows-for-seniors: #1 Yettbea bamboo set B0GL2763FM; no sibling-flagged products; includes positioning wedge set, head cradle and protector as situation picks
- best-air-fryers-for-one-person: #1 Cuisinart AIR-80 B0D98WLVTB; no sibling-flagged products; Chefman 2 Qt B0DC11YH4J also appears in low-vision and under-50 guides (not #1)
- best-air-fryers-for-easy-use: #1 Amazon Basics 6 Qt B0DN5M2KQ7; no sibling-flagged products; lineup has no overlap with the one-person guide written in this batch
- best-cordless-vacuums-for-limited-mobility: #1 SMOTURE VAC06 B0HKNFYK9F; no sibling-flagged products; no overlap with seniors, arthritis or stairs vacuum lineups
- best-cordless-vacuums-for-hardwood-floors: #1 Shark PowerPro Flex Pet Plus B0H8W28HSD; no sibling-flagged products (sibling is a lightweight corded-heavy hardwood guide); Dyson V9 B0HGNPTSMT and Shark IZ388H also appear as non-#1 in other vacuum guides
- best-bath-mats-for-elderly: #1 TEMIR B0BZ3VWX9C; no sibling-flagged products; lineup has no overlap with the eight other bath mat guides
- best-wheelchair-cushions-for-elderly: #1 AeriGnix B0FQ69QM6Z (also in the gel guide, not the sibling); Zantle B0H7JBFM6R is a separate listing of the sibling Zantle product line; no sibling-flagged ASINs
- best-heavy-duty-bedside-commodes: #1 Goiqworr B0HG9HNCRF; lineup is the six ASINs the coordinator assigned, none overlaps the bariatric sibling or best-bedside-commodes-for-seniors
- best-large-button-phones-for-landlines: #1 AT&T Trimline 210 B09R1RKWPM; outage/line-power angle; no sibling products
- best-large-button-phones-for-home: #1 AT&T BL102-2 B086QB7WZ1; whole-house cordless angle; VTech VG232-4 B0D879BXRS borrowed from landlines input, AT&T BL108-3 B0GFSKDDKL from elderly input
- best-magnifying-glasses-for-reading: #1 MagniPros B07S598RV5; no overlap with the sibling or other magnifier guides
- best-adaptive-utensils-for-tremors: #1 BUNMO B07KRRDH77; no overlap with the Parkinsons sibling or the arthritis, seniors and under-N utensil guides
- best-slip-on-shoes-for-seniors: #1 Merrell Jungle Moc B0000AFX6K; avoids all sibling and under-50 ASINs and the walking-shoes-for-elderly lineup
- Every slug in this batch had exactly 3 WebSearch calls, 66 in total. No slug was skipped and none needs user attention.
