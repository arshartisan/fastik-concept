/** Every link stays on this page, or opens an email or a call. */
const mail = (subject: string) => `mailto:inquiries@fastik.com?subject=${encodeURIComponent(subject)}`;

export const LINKS = {
  contact: "#contact",
  solutions: "#solutions",
  mailSamples: mail("Sample request"),
  mailConsultation: mail("Consultation request"),
} as const;

const solution = (label: string) => ({ label, href: LINKS.solutions });

export const SOLUTION_GROUPS = [
  { title: "Films & roll stock", img: "lidding", items: ["Lidding films", "Printed roll stock", "Salad bag roll stock", "Cold seal film"].map(solution) },
  { title: "Labels & sleeves", img: "beverage", items: ["Beverage labels", "Roll-fed bottle labels", "Shrink sleeve film"].map(solution) },
  { title: "Pouches & specialty", img: "cold-seal", items: ["Pouches", "Recyclable mono-material", "Tea tags & envelopes", "Lumber tags"].map(solution) },
];

export const PAGES = [
  { label: "Why Fastik", href: "#why" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Industries", href: "#industries" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Locations", href: "#locations" },
];
