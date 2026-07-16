import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blogs";
import Link from "next/link";
import CTASection from "@/components/CTASection";

interface PageProps {
  params: {
    slug: string;
  };
}

// Generate static params for all blog posts
export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: PageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <article className="container-bb pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-semibold text-muted hover:text-red transition-colors mb-10"
          >
            ← Back to Blog
          </Link>

          <header className="mb-12">
            <span className="mb-4 inline-block text-[0.75rem] font-bold uppercase tracking-[0.18em] text-red">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-black mb-6">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm font-semibold text-muted border-t border-[#E5E5E5] pt-6">
              <span>{post.date}</span>
              <span className="h-1 w-1 rounded-full bg-[#E5E5E5]" />
              <span>{post.readTime}</span>
            </div>
          </header>

          <div 
            className="prose prose-lg max-w-none prose-headings:text-black prose-p:text-body prose-p:leading-relaxed prose-a:text-red hover:prose-a:text-red-dark prose-strong:text-black prose-blockquote:border-l-red prose-blockquote:bg-[#FAFAFA] prose-blockquote:p-4 prose-blockquote:rounded-r-xl prose-li:text-body"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>

      <CTASection />
    </>
  );
}
