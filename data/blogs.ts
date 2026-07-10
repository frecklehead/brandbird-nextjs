export type BlogPost = {
  slug: string;
  title: string;
  category: "Branding" | "Website" | "Marketing" | "Automation" | "Growth";
  excerpt: string;
  date: string;
  readTime: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "strong-website-builds-trust",
    title: "How a Strong Website Builds Trust Before a Sales Call",
    category: "Website",
    excerpt: "Before anyone talks to your team, they talk to your site. Here's what it needs to say.",
    date: "May 2026",
    readTime: "5 min read",
  },
  {
    slug: "branding-more-than-a-logo",
    title: "Why Branding Is More Than Just a Logo",
    category: "Branding",
    excerpt: "A logo is one asset. A brand is a system. Here's the difference and why it matters.",
    date: "May 2026",
    readTime: "4 min read",
  },
  {
    slug: "whatsapp-automation-lead-response",
    title: "How WhatsApp Automation Can Improve Lead Response",
    category: "Automation",
    excerpt: "The businesses that respond first usually win the lead. Automation makes that possible at scale.",
    date: "April 2026",
    readTime: "6 min read",
  },
  {
    slug: "landing-page-convert-better",
    title: "What Makes a Landing Page Convert Better",
    category: "Marketing",
    excerpt: "Clarity beats cleverness. A breakdown of what actually moves the needle on conversions.",
    date: "April 2026",
    readTime: "5 min read",
  },
  {
    slug: "growing-business-digital-system",
    title: "Why Every Growing Business Needs a Clear Digital System",
    category: "Growth",
    excerpt: "Disconnected tools slow teams down. A connected system compounds instead.",
    date: "March 2026",
    readTime: "7 min read",
  },
];
