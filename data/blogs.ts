export type BlogPost = {
  slug: string;
  title: string;
  category: "Branding" | "Website" | "Marketing" | "Automation" | "Growth";
  excerpt: string;
  date: string;
  readTime: string;
  content: string;
};

const dummyContent = `
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
  <h2>The core of the strategy</h2>
  <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
  <ul>
    <li>First key principle for growth</li>
    <li>Second essential mechanism</li>
    <li>Third vital component</li>
  </ul>
  <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
  <blockquote>"Clarity is the most underrated growth strategy in the modern era."</blockquote>
  <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.</p>
`;

export const blogPosts: BlogPost[] = [
  {
    slug: "strong-website-builds-trust",
    title: "How a Strong Website Builds Trust Before a Sales Call",
    category: "Website",
    excerpt: "Before anyone talks to your team, they talk to your site. Here's what it needs to say.",
    date: "May 2026",
    readTime: "5 min read",
    content: dummyContent,
  },
  {
    slug: "branding-more-than-a-logo",
    title: "Why Branding Is More Than Just a Logo",
    category: "Branding",
    excerpt: "A logo is one asset. A brand is a system. Here's the difference and why it matters.",
    date: "May 2026",
    readTime: "4 min read",
    content: dummyContent,
  },
  {
    slug: "whatsapp-automation-lead-response",
    title: "How WhatsApp Automation Can Improve Lead Response",
    category: "Automation",
    excerpt: "The businesses that respond first usually win the lead. Automation makes that possible at scale.",
    date: "April 2026",
    readTime: "6 min read",
    content: dummyContent,
  },
  {
    slug: "landing-page-convert-better",
    title: "What Makes a Landing Page Convert Better",
    category: "Marketing",
    excerpt: "Clarity beats cleverness. A breakdown of what actually moves the needle on conversions.",
    date: "April 2026",
    readTime: "5 min read",
    content: dummyContent,
  },
  {
    slug: "growing-business-digital-system",
    title: "Why Every Growing Business Needs a Clear Digital System",
    category: "Growth",
    excerpt: "Disconnected tools slow teams down. A connected system compounds instead.",
    date: "March 2026",
    readTime: "7 min read",
    content: dummyContent,
  },
];
