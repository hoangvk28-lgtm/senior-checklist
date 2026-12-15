const TAG = "seniorchecklist-20";

export const amazonSearchLinks: Record<string, string> = {
  "mobility-safety": `https://www.amazon.com/s?k=walkers+and+rollators+for+seniors&tag=${TAG}`,
  "bathroom-safety": `https://www.amazon.com/s?k=bathroom+safety+for+seniors&tag=${TAG}`,
  "health-monitoring": `https://www.amazon.com/s?k=home+health+monitors+for+seniors&tag=${TAG}`,
  "easy-kitchen": `https://www.amazon.com/s?k=easy+grip+kitchen+tools+for+seniors&tag=${TAG}`,
  "comfort-daily-living": `https://www.amazon.com/s?k=daily+living+aids+for+seniors&tag=${TAG}`,
};

export const heroChipLinks = [
  { label: "Mobility & Safety", href: amazonSearchLinks["mobility-safety"] },
  { label: "Bathroom Safety", href: amazonSearchLinks["bathroom-safety"] },
  { label: "Health Monitoring", href: amazonSearchLinks["health-monitoring"] },
  { label: "Easy Kitchen", href: amazonSearchLinks["easy-kitchen"] },
  { label: "Comfort & Daily Living", href: amazonSearchLinks["comfort-daily-living"] },
];
