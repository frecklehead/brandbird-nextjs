export type Service = {
  slug: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
};

export const services: Service[] = [
  {
    slug: "ai-product-development",
    title: "AI Product Development",
    description: "Build intelligent software powered by modern AI.",
    deliverables: ["AI Applications", "Custom LLM Integration", "AI Assistants", "Recommendation Systems"],
    icon: "sparkles",
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    description: "Replace repetitive work with intelligent workflows.",
    deliverables: ["Process Automation", "AI Agents", "CRM Automation", "Workflow Optimization"],
    icon: "rocket",
  },
  {
    slug: "intelligent-platforms",
    title: "Intelligent Platforms",
    description: "Modern web applications built for scale.",
    deliverables: ["SaaS Development", "Enterprise Platforms", "Dashboards", "Cloud Architecture"],
    icon: "layout",
  },
  {
    slug: "data-analytics",
    title: "Data & Analytics",
    description: "Turn data into meaningful decisions.",
    deliverables: ["Business Intelligence", "Data Pipelines", "Predictive Analytics", "Visualization"],
    icon: "target",
  },
  {
    slug: "computer-vision-ai",
    title: "Computer Vision & AI",
    description: "Teach computers to understand the world.",
    deliverables: ["Image Recognition", "OCR Systems", "Object Detection", "Face Recognition"],
    icon: "search",
  },
  {
    slug: "research-innovation",
    title: "Research & Innovation",
    description: "Prototype emerging technologies before everyone else.",
    deliverables: ["AI Research", "Rapid Prototyping", "MVP Development", "Innovation Consulting"],
    icon: "funnel",
  },
];
