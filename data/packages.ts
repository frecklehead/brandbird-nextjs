export type Package = {
  name: string;
  tagline: string;
  price: string;
  timeline: string;
  features: string[];
  highlighted?: boolean;
};

export const websitePackages: Package[] = [
  {
    name: "Starter Website",
    tagline: "Best for small businesses starting online.",
    price: "From NPR 25,000",
    timeline: "Delivery in 1–2 weeks",
    features: [
      "1 to 3 pages",
      "Responsive design",
      "Basic SEO setup",
      "Contact CTA",
      "Fast loading layout",
    ],
  },
  {
    name: "Business Website",
    tagline: "Best for growing brands that need a professional presence.",
    price: "From NPR 60,000",
    timeline: "Delivery in 2–4 weeks",
    features: [
      "5 to 8 pages",
      "Custom UI design",
      "Services section",
      "Testimonials",
      "Blog-ready structure",
      "WhatsApp CTA",
      "SEO-friendly layout",
    ],
    highlighted: true,
  },
  {
    name: "Premium Website",
    tagline: "Best for companies that need a high-converting, animated site.",
    price: "From NPR 120,000",
    timeline: "Delivery in 4–6 weeks",
    features: [
      "Fully custom design",
      "GSAP animations",
      "Blog/CMS-ready structure",
      "Landing pages",
      "SEO structure",
      "Speed optimization",
      "Project showcase",
      "Advanced contact flow",
    ],
  },
  {
    name: "Web App / Dashboard",
    tagline: "Best for portals, dashboards, ERP, CRM, or custom systems.",
    price: "Custom quote",
    timeline: "Timeline scoped per project",
    features: [
      "Custom dashboard",
      "User roles",
      "Admin panel",
      "Database-ready architecture",
      "API-ready structure",
      "Scalable UI components",
    ],
  },
];

export const marketingPackages: Package[] = [
  {
    name: "Brand Starter",
    tagline: "A foundation for a brand that doesn't exist yet.",
    price: "From NPR 20,000",
    timeline: "Delivery in 1–2 weeks",
    features: [
      "Logo direction",
      "Color palette",
      "Typography style",
      "Basic brand guideline",
      "Social media profile setup",
    ],
  },
  {
    name: "Social Growth",
    tagline: "Consistent, planned content that compounds over time.",
    price: "From NPR 30,000 / month",
    timeline: "Monthly retainer",
    features: [
      "Content strategy",
      "Monthly content calendar",
      "Static post concepts",
      "Reel concepts",
      "Caption writing",
      "Campaign direction",
    ],
    highlighted: true,
  },
  {
    name: "Lead Generation",
    tagline: "Paid channels built to hand you real conversations.",
    price: "From NPR 40,000 / month",
    timeline: "Monthly retainer + ad spend",
    features: [
      "Meta Ads strategy",
      "Landing page direction",
      "Lead form planning",
      "WhatsApp CTA flow",
      "Retargeting structure",
      "Reporting format",
    ],
  },
  {
    name: "Complete Brand Launch",
    tagline: "Everything a new brand needs to launch loud.",
    price: "Custom quote",
    timeline: "Timeline scoped per project",
    features: [
      "Brand strategy",
      "Website direction",
      "Social media campaign",
      "Ads funnel",
      "Content calendar",
      "Launch campaign",
      "Growth roadmap",
    ],
  },
];
