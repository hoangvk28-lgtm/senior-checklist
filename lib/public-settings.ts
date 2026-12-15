import { isSupabaseConfigured } from "@/lib/supabase/server";
import type {
  HomepageSettings,
  GlobalSettings,
  AffiliateSettings,
  FooterSettings,
} from "@/lib/site-settings-store";

// ── Defaults - match current hardcoded website copy ──────────────────────────

export const DEFAULT_HOMEPAGE_SETTINGS: HomepageSettings = {
  hero: {
    eyebrow: "BUYING GUIDES FOR SENIORS AND CAREGIVERS",
    headline: "Easier, safer living starts with the right product.",
    headlineAccent: "",
    subtitle:
      "We read the specs, check the controls and compare comfort, safety and ease of use so you can buy with confidence for yourself or a parent.",
    primaryCtaText: "Browse Buying Guides",
    primaryCtaHref: "/categories",
    secondaryCtaText: "How We Rate",
    secondaryCtaHref: "/how-we-review",
    searchPlaceholder: "Search walkers, shower chairs, blood pressure monitors…",
    badgeText: "Independent editorial picks - not sponsored or paid placement.",
    heroImageUrl: "",
    heroImageAlt: "",
    featuredProductSlugs: [],
  },
  trustBar: {
    items: [
      { number: "Ease", unit: "25%", label: "Easy to use every day", description: "Simple setup, clear steps and no fiddly parts." },
      { number: "Safety", unit: "20%", label: "Safety features that matter", description: "Weight ratings, non-slip design and stability." },
      { number: "Readable", unit: "15%", label: "Controls and displays", description: "Large buttons, clear screens and plain-language instructions." },
      { number: "Upkeep", unit: "40%", label: "Comfort, care and value", description: "Comfort, cleaning, maintenance and value over time." },
    ],
  },
  featuredGuideSlug: "",
  sections: {
    guides: {
      title: "Latest buying guides",
      description: "Practical comparisons focused on ease of use, safety and comfort.",
      limit: 6,
    },
    deals: {
      title: "Budget-Friendly Picks",
      description: "Well-priced products worth checking, curated by value score.",
    },
    categories: {
      title: "Pick a category",
      description: "Five areas of coverage, from mobility aids to the easy kitchen.",
    },
  },
  newsletter: {
    enabled: true,
    eyebrow: "Stay Updated",
    title: "Get new buying guides in your inbox.",
    description:
      "New guides, updated picks, and practical buying tips - no spam, no sponsored content, no fluff.",
    inputPlaceholder: "you@example.com",
    buttonText: "Notify me",
    disclaimer: "No account required. Unsubscribe anytime. We'll never share your email.",
  },
};

export const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
  siteName: "SeniorChecklist",
  siteTagline: "Practical checklists and buying guides for safer, easier living.",
  header: {
    logoText: "SeniorChecklist",
    showDealsButton: true,
    dealsButtonText: "Today's Deals",
  },
};

export const DEFAULT_AFFILIATE_SETTINGS: AffiliateSettings = {
  disclosureShort:
    "SeniorChecklist is reader-supported. When you buy through links on our site, we may earn an affiliate commission at no additional cost to you.",
  disclosureFull:
    "SeniorChecklist participates in affiliate programs, including the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. When you click a product link and make a purchase, we may earn a small commission at no additional cost to you. Our recommendations are based on published specifications, manufacturer documentation, and patterns in verified buyer feedback, our editorial opinions are independent and are never influenced by affiliate relationships.",
  disclosureBannerText:
    "We may earn a commission when you buy through Amazon links. Our recommendations are based on published specs, manufacturer documentation, and clear comparison criteria.",
  amazonTag: "seniorchecklist-20",
};

export const DEFAULT_FOOTER_SETTINGS: FooterSettings = {
  description:
    "Independent buying guides and checklists for seniors and caregivers: mobility, bathroom safety, health monitoring, kitchen and daily living. No sponsored rankings. Not medical advice.",
  copyrightText: "SeniorChecklist. All rights reserved.",
  showAffiliateDisclosure: true,
};

// ── Public helpers with fallback ──────────────────────────────────────────────

async function safeFetch<T>(fetcher: () => Promise<T | null>, fallback: T): Promise<T> {
  if (!isSupabaseConfigured()) return fallback;
  try {
    const result = await fetcher();
    return result ?? fallback;
  } catch (e) {
    console.warn("[public-settings] Supabase error:", (e as Error).message);
    return fallback;
  }
}

export async function getPublicHomepageSettings(): Promise<HomepageSettings> {
  const { getHomepageSettings } = await import("@/lib/site-settings-store");
  return safeFetch(getHomepageSettings, DEFAULT_HOMEPAGE_SETTINGS);
}

export async function getPublicGlobalSettings(): Promise<GlobalSettings> {
  const { getGlobalSettings } = await import("@/lib/site-settings-store");
  return safeFetch(getGlobalSettings, DEFAULT_GLOBAL_SETTINGS);
}

export async function getPublicAffiliateSettings(): Promise<AffiliateSettings> {
  const { getAffiliateSettings } = await import("@/lib/site-settings-store");
  return safeFetch(getAffiliateSettings, DEFAULT_AFFILIATE_SETTINGS);
}

export async function getPublicFooterSettings(): Promise<FooterSettings> {
  const { getFooterSettings } = await import("@/lib/site-settings-store");
  return safeFetch(getFooterSettings, DEFAULT_FOOTER_SETTINGS);
}
