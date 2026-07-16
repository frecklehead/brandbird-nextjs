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
        <div className="card-base grid gap-8 md:grid-cols-[1.1fr_0.9fr] p-8 md:p-12 !bg-[#FAFAFA] !border-[#E5E5E5]">
          <div className="flex flex-col justify-center">
            <span className="mb-4 inline-block text-[0.75rem] font-bold uppercase tracking-[0.18em] text-red">
              Featured · {featured.category}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight text-black">
              {featured.title}
            </h2>
            <p className="mt-4 text-body md:text-lg">
              {featured.excerpt}
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs font-semibold text-muted">
              <span>{featured.date}</span>
              <span>·</span>
              <span>{featured.readTime}</span>
            </div>
            
            <div className="mt-8">
               <button className="btn-primary px-6 py-2.5 h-auto text-sm">Read Article</button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-white p-10 text-center shadow-sm border border-[#E5E5E5]">
              <div className="mb-4 text-4xl text-red">❝</div>
              <p className="card-heading italic text-black leading-relaxed">
                Clarity is the most underrated growth strategy.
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
