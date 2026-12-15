export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const mainNav: NavItem[] = [
  { label: "Mobility & Safety", href: "/categories/mobility-safety" },
  { label: "Bathroom Safety", href: "/categories/bathroom-safety" },
  { label: "Health Monitoring", href: "/categories/health-monitoring" },
  { label: "Easy Kitchen", href: "/categories/easy-kitchen" },
  { label: "Comfort & Daily Living", href: "/categories/comfort-daily-living" },
  { label: "How We Rate", href: "/how-we-review" },
];

export const footerNav = {
  categories: [
    { label: "Mobility & Safety", href: "/categories/mobility-safety" },
    { label: "Bathroom Safety", href: "/categories/bathroom-safety" },
    { label: "Health Monitoring", href: "/categories/health-monitoring" },
    { label: "Easy Kitchen", href: "/categories/easy-kitchen" },
    { label: "Comfort & Daily Living", href: "/categories/comfort-daily-living" },
  ],
  company: [
    { label: "How We Rate", href: "/how-we-review" },
    { label: "About", href: "/about-us" },
    { label: "Compare Products", href: "/compare" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { label: "Terms of Use", href: "/terms-of-use" },
  ],
};
