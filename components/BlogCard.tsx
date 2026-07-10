import { BlogPost } from "@/data/blogs";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-4xl border border-red/15 bg-white shadow-glass">
      <div className="relative flex h-36 items-end overflow-hidden bg-red p-5">
        <span className="eyebrow rounded-full bg-white px-3 py-1 text-red">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-medium leading-snug text-ink transition-colors group-hover:text-red">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between text-xs text-muted">
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>
      </div>
    </article>
  );
}
