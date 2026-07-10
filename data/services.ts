export type Service = {
  slug: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
};

export const services: Service[] = [
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    description: "Fast, custom-built websites that carry your brand instead of a template.",
    deliverables: ["Custom UI design", "Responsive build", "CMS-ready structure"],
    icon: "layout",
  },
  {
    slug: "branding-identity",
    title: "Branding & Identity Design",
    description: "Logo, color, and voice systems that make your brand recognizable anywhere.",
    deliverables: ["Logo direction", "Brand guideline", "Visual identity kit"],
    icon: "sparkles",
  },
  {
    slug: "marketing-strategy",
    title: "Marketing Strategy",
    description: "A clear plan that connects your brand to the customers who need it.",
    deliverables: ["Positioning", "Channel strategy", "Growth roadmap"],
    icon: "target",
  },
  {
    slug: "social-media-campaigns",
    title: "Social Media Campaigns",
    description: "Content and campaigns built around what your audience actually watches.",
    deliverables: ["Content calendar", "Reel concepts", "Caption writing"],
    icon: "share",
  },
  {
    slug: "lead-generation-systems",
    title: "Lead Generation Systems",
    description: "Ad funnels and landing pages engineered to turn clicks into conversations.",
    deliverables: ["Ad strategy", "Landing pages", "Retargeting structure"],
    icon: "funnel",
  },
  {
    slug: "whatsapp-automation",
    title: "WhatsApp Automation",
    description: "Automated flows that respond to leads before they lose interest.",
    deliverables: ["Auto-reply flows", "Lead routing", "CRM sync"],
    icon: "message",
  },
  {
    slug: "seo-content-structure",
    title: "SEO & Content Structure",
    description: "Sites built to be found — clean structure, fast pages, real content.",
    deliverables: ["Technical SEO", "Content architecture", "Metadata setup"],
    icon: "search",
  },
  {
    slug: "business-landing-pages",
    title: "Business Landing Pages",
    description: "Single-purpose pages designed around one action and one outcome.",
    deliverables: ["Conversion copy", "A/B ready layout", "Fast load time"],
    icon: "rocket",
  },
  {
    slug: "crm-erp-dashboards",
    title: "CRM / ERP / Dashboard Development",
    description: "Internal tools that make operations visible and repeatable.",
    deliverables: ["Custom dashboards", "User roles", "API-ready architecture"],
    icon: "grid",
  },
];
