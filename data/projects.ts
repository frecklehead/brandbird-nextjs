export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  services: string[];
  impact: string;
  color: "cream" | "red";
};

export const projects: Project[] = [
  {
    slug: "yourhostel",
    name: "Yourhostel",
    category: "EdTech / Booking Platform",
    description:
      "A hostel discovery and booking platform built for students and hostel owners with listing, dashboard, and booking-focused user experience.",
    services: ["Product Design", "Web App Development", "Booking Flow UX"],
    impact: "Streamlined discovery-to-booking journey for students nationwide.",
    color: "cream",
  },
  {
    slug: "wabot",
    name: "Wabot",
    category: "Automation / Communication",
    description:
      "A WhatsApp automation and business communication system designed to help businesses manage leads, replies, and customer interactions faster.",
    services: ["Automation Systems", "Dashboard UI", "Lead Routing"],
    impact: "Cut average lead response time from hours to minutes.",
    color: "red",
  },
  {
    slug: "saubhagya-construction",
    name: "Saubhagya Construction",
    category: "Construction / Brand Website",
    description:
      "A construction and renovation brand website and digital presence focused on trust, project showcase, lead generation, and service clarity.",
    services: ["Website Design", "Brand Presence", "Lead Generation"],
    impact: "Positioned the brand as a credible, project-proven contractor.",
    color: "cream",
  },
  {
    slug: "smart-tutor",
    name: "Smart Tutor",
    category: "Education Platform",
    description:
      "An education-focused digital platform built to help students connect with learning resources, tutors, and structured academic support.",
    services: ["Platform Design", "Tutor Matching UX", "Content Structure"],
    impact: "Simplified how students find structured academic support.",
    color: "red",
  },
  {
    slug: "erp",
    name: "ERP",
    category: "Business Management System",
    description:
      "A business management system designed for internal operations, reporting, tracking, and workflow automation.",
    services: ["Dashboard Development", "Reporting Tools", "Workflow Automation"],
    impact: "Replaced scattered spreadsheets with one operational system.",
    color: "cream",
  },
];
