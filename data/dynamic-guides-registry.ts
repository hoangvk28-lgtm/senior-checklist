// ─── Registry of guides served via app/(site)/guide/[slug]/page.tsx ──────────
// Every slug listed here has a rich data/guides/<slug>.ts file (the same
// shape used by the static per-slug pipeline) but does NOT get its own
// literal app/(site)/guide/<slug>/page.tsx route generated. Instead
// [slug]/page.tsx looks up the slug in dynamicGuideLoaders and renders it via
// <RichGuidePage>. This keeps new guides at full content depth (products[],
// buyingCriteria[], howWeEvaluated[], howToChoose[]) without adding a new
// compiled route per guide, which is what was driving up build time as the
// site grew past ~900 static routes.
//
// IMPORTANT: each entry MUST be a literal, statically-analyzable import()
// call (e.g. () => import("./guides/exact-slug")) — never a template-literal
// expression built from a variable. An expression-based dynamic import
// (import(`./guides/${slug}`)) forces the bundler to treat the entire
// data/guides/ directory (900+ files) as a glob of candidates, which was
// measured to exhaust the build's heap (~2GB) during `next build`'s
// TypeScript pass. Explicit per-slug entries avoid that entirely.
//
// Appended to by scripts/register-dynamic-guide.mjs — do not hand-edit,
// other than the comment above if the mechanism changes.
export const dynamicGuideLoaders: Record<string, () => Promise<Record<string, unknown>>> = {
  "best-4-wheel-mobility-scooters-for-seniors": () => import("./guides/best-4-wheel-mobility-scooters-for-seniors"),
  "best-back-massagers": () => import("./guides/best-back-massagers"),
  "best-bariatric-walkers": () => import("./guides/best-bariatric-walkers"),
  "best-bed-rails-for-seniors": () => import("./guides/best-bed-rails-for-seniors"),
  "best-bidet-toilet-seats": () => import("./guides/best-bidet-toilet-seats"),
  "best-blood-pressure-monitors": () => import("./guides/best-blood-pressure-monitors"),
  "best-compression-socks-for-men": () => import("./guides/best-compression-socks-for-men"),
  "best-compression-socks-for-seniors": () => import("./guides/best-compression-socks-for-seniors"),
  "best-compression-socks-for-travel": () => import("./guides/best-compression-socks-for-travel"),
  "best-compression-socks-for-women": () => import("./guides/best-compression-socks-for-women"),
  "best-electric-bidet-toilet-seats": () => import("./guides/best-electric-bidet-toilet-seats"),
  "best-electric-bikes-for-seniors": () => import("./guides/best-electric-bikes-for-seniors"),
  "best-electric-blankets-for-seniors": () => import("./guides/best-electric-blankets-for-seniors"),
  "best-folding-walkers": () => import("./guides/best-folding-walkers"),
  "best-foot-massagers-for-arthritis": () => import("./guides/best-foot-massagers-for-arthritis"),
  "best-foot-massagers-for-diabetics": () => import("./guides/best-foot-massagers-for-diabetics"),
  "best-foot-massagers-for-neuropathy": () => import("./guides/best-foot-massagers-for-neuropathy"),
  "best-foot-massagers-for-plantar-fasciitis": () => import("./guides/best-foot-massagers-for-plantar-fasciitis"),
  "best-foot-massagers-for-tired-feet": () => import("./guides/best-foot-massagers-for-tired-feet"),
  "best-gifts-for-elderly-women": () => import("./guides/best-gifts-for-elderly-women"),
  "best-grab-bars-for-bathtubs": () => import("./guides/best-grab-bars-for-bathtubs"),
  "best-grab-bars-for-fiberglass-showers": () => import("./guides/best-grab-bars-for-fiberglass-showers"),
  "best-grab-bars-for-seniors": () => import("./guides/best-grab-bars-for-seniors"),
  "best-hand-massagers-for-arthritis": () => import("./guides/best-hand-massagers-for-arthritis"),
  "best-heating-pads-for-back-pain": () => import("./guides/best-heating-pads-for-back-pain"),
  "best-heating-pads-for-neck-pain": () => import("./guides/best-heating-pads-for-neck-pain"),
  "best-heating-pads": () => import("./guides/best-heating-pads"),
  "best-heavy-duty-lift-chairs": () => import("./guides/best-heavy-duty-lift-chairs"),
  "best-heavy-duty-mobility-scooters": () => import("./guides/best-heavy-duty-mobility-scooters"),
  "best-heavy-duty-rollators": () => import("./guides/best-heavy-duty-rollators"),
  "best-hospital-beds-for-seniors": () => import("./guides/best-hospital-beds-for-seniors"),
  "best-infinite-position-lift-chairs": () => import("./guides/best-infinite-position-lift-chairs"),
  "best-jar-openers-for-seniors": () => import("./guides/best-jar-openers-for-seniors"),
  "best-large-button-phones-for-seniors": () => import("./guides/best-large-button-phones-for-seniors"),
  "best-leg-massagers-for-circulation": () => import("./guides/best-leg-massagers-for-circulation"),
  "best-leg-massagers-for-seniors": () => import("./guides/best-leg-massagers-for-seniors"),
  "best-lift-chairs-for-elderly": () => import("./guides/best-lift-chairs-for-elderly"),
  "best-massage-chairs-for-arthritis": () => import("./guides/best-massage-chairs-for-arthritis"),
  "best-massage-chairs-for-seniors": () => import("./guides/best-massage-chairs-for-seniors"),
  "best-massage-chairs-for-zero-gravity": () => import("./guides/best-massage-chairs-for-zero-gravity"),
  "best-mattresses-for-seniors": () => import("./guides/best-mattresses-for-seniors"),
  "best-memory-foam-pillows": () => import("./guides/best-memory-foam-pillows"),
  "best-mobility-scooters-for-outdoor-use": () => import("./guides/best-mobility-scooters-for-outdoor-use"),
  "best-mobility-scooters-for-travel": () => import("./guides/best-mobility-scooters-for-travel"),
  "best-mobility-scooters": () => import("./guides/best-mobility-scooters"),
  "best-orthopedic-pillows": () => import("./guides/best-orthopedic-pillows"),
  "best-otc-hearing-aids-for-seniors": () => import("./guides/best-otc-hearing-aids-for-seniors"),
  "best-pillows-for-cooling": () => import("./guides/best-pillows-for-cooling"),
  "best-power-recliners": () => import("./guides/best-power-recliners"),
  "best-pulse-oximeters-for-home": () => import("./guides/best-pulse-oximeters-for-home"),
  "best-raised-toilet-seats": () => import("./guides/best-raised-toilet-seats"),
  "best-reacher-grabbers-for-seniors": () => import("./guides/best-reacher-grabbers-for-seniors"),
  "best-recliners-for-seniors": () => import("./guides/best-recliners-for-seniors"),
  "best-recliners-for-small-spaces": () => import("./guides/best-recliners-for-small-spaces"),
  "best-recliners-for-wall-hugger": () => import("./guides/best-recliners-for-wall-hugger"),
  "best-recumbent-bikes-for-seniors": () => import("./guides/best-recumbent-bikes-for-seniors"),
  "best-rocker-recliners": () => import("./guides/best-rocker-recliners"),
  "best-rollators-for-seniors": () => import("./guides/best-rollators-for-seniors"),
  "best-seat-cushions-for-office-chairs": () => import("./guides/best-seat-cushions-for-office-chairs"),
  "best-shiatsu-foot-massagers": () => import("./guides/best-shiatsu-foot-massagers"),
  "best-shower-benches-for-seniors": () => import("./guides/best-shower-benches-for-seniors"),
  "best-shower-chairs-for-bariatric": () => import("./guides/best-shower-chairs-for-bariatric"),
  "best-shower-chairs-for-bathtubs": () => import("./guides/best-shower-chairs-for-bathtubs"),
  "best-shower-chairs-for-seniors": () => import("./guides/best-shower-chairs-for-seniors"),
  "best-tablets-for-seniors": () => import("./guides/best-tablets-for-seniors"),
  "best-toilet-safety-rails": () => import("./guides/best-toilet-safety-rails"),
  "best-transport-wheelchairs-for-seniors": () => import("./guides/best-transport-wheelchairs-for-seniors"),
  "best-walkers-for-seniors": () => import("./guides/best-walkers-for-seniors"),
  "best-walking-pads-for-seniors": () => import("./guides/best-walking-pads-for-seniors"),
  "best-walking-shoes-for-seniors": () => import("./guides/best-walking-shoes-for-seniors"),
  "best-weighted-blankets-for-anxiety": () => import("./guides/best-weighted-blankets-for-anxiety"),
  "best-weighted-blankets": () => import("./guides/best-weighted-blankets"),
  "best-wheelchair-ramps-for-home": () => import("./guides/best-wheelchair-ramps-for-home"),
  "best-wrist-blood-pressure-monitors": () => import("./guides/best-wrist-blood-pressure-monitors"),
  "best-zero-gravity-chairs-for-patios": () => import("./guides/best-zero-gravity-chairs-for-patios"),
};

export const dynamicGuideSlugs: string[] = Object.keys(dynamicGuideLoaders);
