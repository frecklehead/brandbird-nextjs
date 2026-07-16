import { BlogPost } from "@/data/blogs";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BlogCard({ post }: { post: BlogPost }) {
  const getGradient = (category: string) => {
    switch (category) {
      case "Website": return "from-[#FFEBEE] to-white";
      case "Branding": return "from-[#FFEBEE] to-white";
      case "Automation": return "from-[#FFEBEE] to-white";
      case "Marketing": return "from-[#FFEBEE] to-white";
      case "Growth": return "from-[#FFEBEE] to-white";
      default: return "from-[#FFEBEE] to-white";
    }
  };

  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <article className="card-base flex h-full flex-col overflow-hidden p-0">
        <div className={`relative flex h-48 items-end overflow-hidden bg-gradient-to-br ${getGradient(post.category)} p-6 border-b border-[#E5E5E5]`}>
          {/* Subtle bird motif overlay */}
          <div className="absolute right-0 top-0 -mt-8 -mr-8 opacity-5 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-10 text-red">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.92,10.61c-1.33-1.66-3.83-2.11-6.22-1.33c0.16-1.5,0.06-3.23-0.89-4.18c-0.95-0.95-2.58-1-4.08-0.83 c-1.63,0.18-3.41,0.67-4.47,1.73C5.2,7.06,4.55,8.84,4.36,10.47C4.19,11.97,4.24,13.6,5.19,14.55c0.95,0.95,2.68,1.05,4.18,0.89 c-0.78,2.39-0.33,4.89,1.33,6.22c1.37,1.1,3.48,1.1,5.65,0.59c-0.3-1.12-0.81-2.22-1.62-3.03C13.88,18.37,12.78,17.86,11.66,17.56 c0.51-2.17,0.51-4.28-0.59-5.65c-1.1-1.37-3.21-1.82-5.6-1.04c0.78-2.39,1.23-4.89-0.14-6.26c-1.37-1.37-3.87-0.92-6.26-0.14 c0.78,2.39,0.33,4.5,1.7,5.87c1.37,1.1,3.48,1.1,5.65,0.59c-0.3-1.12-0.81-2.22-1.62-3.03c-0.85-0.85-1.95-1.36-3.07-1.66 c0.51-2.17,0.51-4.28-0.59-5.65c-1.1-1.37-3.21-1.82-5.6-1.04c0.78-2.39,1.23-4.89-0.14-6.26" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          
          <span className="relative z-10 rounded-full bg-red px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
            {post.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-8">
          <h3 className="card-heading text-black transition-colors group-hover:text-red">
            {post.title}
          </h3>
          <p className="mt-3 flex-1 text-body line-clamp-3">
            {post.excerpt}
          </p>
          <div className="mt-8 flex items-center justify-between border-t border-[#E5E5E5] pt-5 text-sm font-medium text-muted">
            <div className="flex items-center gap-3">
              <span>{post.date}</span>
              <span className="h-1 w-1 rounded-full bg-[#E5E5E5]" />
              <span>{post.readTime}</span>
            </div>
            <ArrowRight className="h-5 w-5 transform text-red transition-all duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </article>
    </Link>
  );
}
