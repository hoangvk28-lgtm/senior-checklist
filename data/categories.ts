export interface Category {
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  icon: string;
  color: string;
  subcategories: string[];
}

export const categories: Category[] = [
  {
    slug: "mobility-safety",
    name: "Mobility & Safety",
    description:
      "Walkers, rollators, canes, grab aids, stair and bed safety products and fall-prevention gear, compared on stability, weight, adjustability and how easy they are to use every day.",
    shortDescription: "Walkers, canes, lifts and fall-prevention aids.",
    icon: "Mobility",
    color: "#17324D",
    subcategories: [],
  },
  {
    slug: "bathroom-safety",
    name: "Bathroom Safety",
    description:
      "Shower chairs, grab bars, raised toilet seats, walk-in tub accessories and non-slip products, explained by weight rating, installation method and what actually helps in a wet bathroom.",
    shortDescription: "Shower chairs, grab bars and raised toilet seats.",
    icon: "Bathroom",
    color: "#2F7D78",
    subcategories: [],
  },
  {
    slug: "health-monitoring",
    name: "Health Monitoring",
    description:
      "Blood pressure monitors, pulse oximeters, medical alert systems, pill organizers and smart health devices, judged on readability, setup and how reliably they work day to day.",
    shortDescription: "Blood pressure monitors, medical alerts and pill organizers.",
    icon: "Health",
    color: "#17324D",
    subcategories: [],
  },
  {
    slug: "easy-kitchen",
    name: "Easy Kitchen",
    description:
      "Lightweight cookware, jar openers, easy-grip utensils and simple countertop appliances, rated on clear controls, light weight and how little effort daily cooking takes.",
    shortDescription: "Easy-grip tools and simple countertop appliances.",
    icon: "Kitchen",
    color: "#2F7D78",
    subcategories: [],
  },
  {
    slug: "comfort-daily-living",
    name: "Comfort & Daily Living",
    description:
      "Recliners, lift chairs, bedding, reachers, large-button phones and everyday helpers that make home life more comfortable, compared on ease of use and build quality.",
    shortDescription: "Lift chairs, reachers, large-button phones and daily helpers.",
    icon: "Home",
    color: "#17324D",
    subcategories: [],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
