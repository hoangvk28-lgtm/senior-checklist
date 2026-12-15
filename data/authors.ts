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
    slug: "gavin-caldwell",
    name: "Gavin Caldwell",
    role: "Editor",
    avatarUrl: "/authors/gavin-caldwell.webp",
    isPerson: true,
    bio: "Gavin Caldwell edits SeniorChecklist's guides and checklists for older adults and the families who help them, covering senior living choices, care costs and everyday safety products.",
    longBio: [
      "Gavin Caldwell is the editor behind SeniorChecklist's guides and checklists for adults 60 and over and for the adult children and caregivers who research on their behalf.",
      "Every guide he edits starts from a practical question: what does a family need to know before choosing a place to live, a type of care or a product for daily life? He reads the parts of a listing and a brochure most people skip, such as what is included in a fee, what a weight rating really covers and what a facility will not do, and explains the trade-offs in plain language.",
      "SeniorChecklist guides are general information, not medical, legal or financial advice. When a figure may have changed or varies by state or provider, the guide says so and points readers to the source to confirm.",
    ],
    expertise: [
      "Senior living and assisted living choices",
      "Questions to ask on a facility tour",
      "Care costs and how families pay for care",
      "Home safety and mobility products",
      "Daily living and caregiver checklists",
    ],
    focus: [
      { label: "Role", value: "Editor" },
      { label: "Covers", value: "Senior living, care planning, home safety and daily living products" },
      { label: "Method", value: "Public sources, manuals, spec sheets, verified buyer feedback patterns" },
      { label: "Standard", value: "Plain language, no sponsored rankings, not medical advice" },
    ],
    social: [],
    editorial: {
      process:
        "Each guide is built from public sources, manufacturer documentation and published specifications, then checked for anything that may have changed. Claims that a source cannot support are flagged in the copy rather than repeated.",
      independence:
        "Rankings are never sold. SeniorChecklist earns affiliate commissions through Amazon links, and commission rates play no part in which product is recommended or how it is ranked. Our content is general information and is not medical advice.",
    },
  },
];

export const DEFAULT_AUTHOR_SLUG = "gavin-caldwell";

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
