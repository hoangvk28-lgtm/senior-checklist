export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  longBio: string[];
  avatarUrl?: string;
  coverUrl?: string;
  isPerson?: boolean; // true → Person schema; false/undefined → Organization
  expertise: string[];
  focus: { label: string; value: string }[];
  social: { platform: string; url: string; label: string }[];
  editorial: {
    process: string;
    independence: string;
  };
}

// NOTE: keep every statement here factual. Do not add years of experience,
// certifications, employers or awards unless the user supplies them and they
// are true. Fabricated credentials are an E-E-A-T and FTC risk.
export const authors: Author[] = [
  {
    slug: "seniorchecklist-editorial-team",
    name: "SeniorChecklist Editorial Team",
    role: "Editorial Team",
    isPerson: false,
    bio: "The SeniorChecklist Editorial Team researches products for older adults and the families who help them, turning specifications, manuals and verified buyer feedback into clear, practical buying guides.",
    longBio: [
      "The SeniorChecklist Editorial Team writes the site's buying guides and checklists for adults 60 and over who want to stay independent at home, and for the adult children and caregivers who research products on their behalf.",
      "Each guide starts from one question: will this product be easy and safe to use every day? We read the parts of a listing most buyers skip, such as weight capacity, control size, setup steps and care instructions, and explain the trade-offs in plain language.",
      "We focus on ownership as much as the first day: how a product is cleaned, stored and serviced, what the warranty covers and what a caregiver needs to know. When a listing is unclear or a key figure is missing, our guides say so instead of guessing.",
    ],
    expertise: [
      "Mobility and fall-prevention aids",
      "Bathroom safety products",
      "Home health monitoring devices",
      "Easy-to-use kitchen products",
      "Comfort and daily living helpers",
    ],
    focus: [
      { label: "Role", value: "Editorial Team" },
      { label: "Covers", value: "Mobility, bathroom safety, health monitoring, kitchen and daily living" },
      { label: "Method", value: "Spec sheets, manuals, verified buyer feedback patterns" },
      { label: "Standard", value: "Ease of use and safety over marketing claims" },
    ],
    social: [],
    editorial: {
      process:
        "Each guide compares current products side by side on their published specifications, design and documentation, then maps each product to the buyers and situations it suits. Claims that a listing cannot support are flagged in the copy rather than repeated.",
      independence:
        "Rankings are never sold. SeniorChecklist earns affiliate commissions through Amazon links, and commission rates play no part in which product is recommended or how it is ranked. Our content is general information and is not medical advice.",
    },
  },
];

export const DEFAULT_AUTHOR_SLUG = "seniorchecklist-editorial-team";

export function getAuthorBySlug(slug: string): Author | undefined {
  return authors.find((a) => a.slug === slug);
}

export function getAuthorByName(name: string): Author | undefined {
  return authors.find((a) => a.name.toLowerCase() === name.toLowerCase());
}

export function getDefaultAuthor(): Author {
  return authors.find((a) => a.slug === DEFAULT_AUTHOR_SLUG)!;
}

export function authorToSlug(name: string): string {
  const match = getAuthorByName(name);
  if (match) return match.slug;
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
