// Restored root-level article URLs (old seniorchecklist.com paths with backlinks).
// Literal imports only, never a template-literal expression (see CLAUDE.md).
export const legacyLoaders: Record<string, () => Promise<Record<string, unknown>>> = {
  "how-to-pick-an-assisted-living-facility": () => import("./legacy/how-to-pick-an-assisted-living-facility"),
  "checklist-for-evaluating-assisted-living-facility": () => import("./legacy/checklist-for-evaluating-assisted-living-facility"),
  "how-to-pay-for-assisted-living-or-nursing-home": () => import("./legacy/how-to-pay-for-assisted-living-or-nursing-home"),
  "6-most-common-senior-living-arrangements": () => import("./legacy/6-most-common-senior-living-arrangements"),
  "checklist-for-evaluating-senior-care-facilities": () => import("./legacy/checklist-for-evaluating-senior-care-facilities"),
  "how-to-find-the-best-nursing-home": () => import("./legacy/how-to-find-the-best-nursing-home"),
  "how-to-remodel-home-for-elderly-person": () => import("./legacy/how-to-remodel-home-for-elderly-person"),
  "senior-living-move-in-checklist": () => import("./legacy/senior-living-move-in-checklist"),
  "what-are-adls-activities-of-daily-living": () => import("./legacy/what-are-adls-activities-of-daily-living"),
  "what-if-my-parent-wont-accept-help": () => import("./legacy/what-if-my-parent-wont-accept-help"),
  "types-of-alzheimers-disease": () => import("./legacy/types-of-alzheimers-disease"),
  "how-much-will-senior-care-cost": () => import("./legacy/how-much-will-senior-care-cost"),
  "brookdale-senior-living-review": () => import("./legacy/brookdale-senior-living-review"),
  "five-star-senior-living-review": () => import("./legacy/five-star-senior-living-review"),
  "vi-assisted-living-review": () => import("./legacy/vi-assisted-living-review"),
  "best-nursing-homes-in-florida-palm-beach": () => import("./legacy/best-nursing-homes-in-florida-palm-beach"),
  "best-senior-living-communities-in-florida-palm-beach": () => import("./legacy/best-senior-living-communities-in-florida-palm-beach"),
  "best-assisted-living-facility-orlando": () => import("./legacy/best-assisted-living-facility-orlando"),
  "continuing-care-retirement-community": () => import("./legacy/continuing-care-retirement-community"),
  "the-villages": () => import("./legacy/the-villages"),
};
export const legacySlugs = Object.keys(legacyLoaders);
