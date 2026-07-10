import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import BlogGrid from "@/components/BlogGrid";
import CTASection from "@/components/CTASection";
import { blogPosts } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blog | Brandbird",
  description:
    "Notes on branding, websites, marketing, automation, and growth from the Brandbird team.",
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <section className="container-bb pb-16 pt-32 md:pt-44">
        <SectionHeading
          eyebrow="The Brandbird Blog"
          title="Notes on brand, growth, and systems."
          description="Short, practical writing on what actually moves a growing business forward."
        />
      </section>

      <section className="container-bb pb-16">
        <div className="grid gap-8 rounded-5xl border border-red bg-red p-8 shadow-glass md:grid-cols-[1.1fr_0.9fr] md:p-12">
          <div className="flex flex-col justify-center">
            <span className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white/80">
              Featured · {featured.category}
            </span>
            <h2 className="font-display text-2xl font-medium leading-tight text-white md:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 md:text-base">
              {featured.excerpt}
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs text-white/70">
              <span>{featured.date}</span>
              <span>·</span>
              <span>{featured.readTime}</span>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="flex h-full w-full items-center justify-center rounded-4xl border border-white bg-white p-10 text-center">
              <p className="font-display text-lg text-ink">
                &ldquo;Clarity is the most underrated growth strategy.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-bb pb-20 md:pb-28">
        <BlogGrid posts={rest} />
      </section>

      <CTASection />
    </>
  );
}
