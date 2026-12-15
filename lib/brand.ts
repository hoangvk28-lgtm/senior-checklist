// ─── Central brand configuration ──────────────────────────────────────────────
export const BRAND_NAME = "SeniorChecklist";
export const BRAND_TAGLINE = "Practical checklists and buying guides for safer, easier living.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://www.seniorchecklist.com";

export const SITE_DESCRIPTION =
  "Buying guides and checklists for seniors and the families who help them: mobility, bathroom safety, health monitoring, kitchen and daily living products compared on ease of use and safety.";

export const CONTACT_EMAIL = "hello@seniorchecklist.com";
export const SOCIAL_LINKS: { platform: string; url: string }[] = [];

export const AMAZON_ASSOCIATE_TAG = "seniorchecklist-20";

export const AUDIENCE_DESCRIPTION =
  "Adults 60 and over who want to stay independent at home, and the adult children and caregivers who research products for them.";

export const CONTENT_PILLARS = [
  { label: "Mobility & Safety", slug: "mobility-safety" },
  { label: "Bathroom Safety", slug: "bathroom-safety" },
  { label: "Health Monitoring", slug: "health-monitoring" },
  { label: "Easy Kitchen", slug: "easy-kitchen" },
  { label: "Comfort & Daily Living", slug: "comfort-daily-living" },
] as const;

// ─── SeniorChecklist Senior Score methodology ───────────────────────────────
export const RATING_CRITERIA = [
  { label: "Ease of Use", weight: 25 },
  { label: "Safety Features", weight: 20 },
  { label: "Controls and Readability", weight: 15 },
  { label: "Comfort and Handling", weight: 15 },
  { label: "Setup and Maintenance", weight: 15 },
  { label: "Value for Money", weight: 10 },
] as const;

export const DISCLOSURE_SHORT =
  "SeniorChecklist is reader-supported. When you buy through links on our site, we may earn an affiliate commission at no additional cost to you.";

export const DISCLOSURE_FULL =
  "SeniorChecklist participates in affiliate programs, including the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. When you click a product link and make a purchase, we may earn a small commission at no additional cost to you. Our recommendations are based on published specifications, manufacturer documentation and patterns in verified buyer feedback. SeniorChecklist is not medical advice. Our editorial opinions are independent and are never influenced by affiliate relationships.";
