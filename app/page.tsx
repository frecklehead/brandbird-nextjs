import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";
import GlassCard from "@/components/GlassCard";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import PricingCard from "@/components/PricingCard";
import TestimonialCard from "@/components/TestimonialCard";
import BlogCard from "@/components/BlogCard";
import ApproachSection from "@/components/ApproachSection";
import StatsSection from "@/components/StatsSection";
import ServicesListSection from "@/components/ServicesListSection";

import TeamSection from "@/components/TeamSection";
import PartnersSection from "@/components/PartnersSection";
import CTASection from "@/components/CTASection";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { websitePackages, marketingPackages } from "@/data/packages";
import { testimonials } from "@/data/testimonials";
import { blogPosts } from "@/data/blogs";

const WHAT_WE_DO = [
  {
    title: "Design it",
    text: "Websites and brand systems built with intention — not template defaults.",
  },
  {
    title: "Build it",
    text: "Fast, animated, production-ready builds using modern tooling.",
  },
  {
    title: "Grow it",
    text: "Marketing and automation that turn traffic into real conversations.",
  },
];

const APPROACH_PHASES = [
  {
    number: "01",
    tag: "Nest",
    title: "Foundation & Strategy",
    description:
      "Deep market research, competitor analysis, and strategic planning that sets you apart before a single rupee is spent on ads.",
  },
  {
    number: "02",
    tag: "Hatch",
    title: "Creation & Development",
    description:
      "Creative campaigns, content development, and digital presence optimization — crafted to convert curiosity into conviction.",
  },
  {
    number: "03",
    tag: "Fly",
    title: "Launch & Scale",
    description:
      "Campaign execution, performance monitoring, and continuous optimization for growth. We don't stop until the numbers tell a story worth telling.",
  },
];

const STATS = [
  { value: "2463+", label: "Projects Delivered" },
  { value: "556+", label: "Happy Clients" },
  { value: "6+", label: "Years in Flight" },
  { value: "5", label: "Countries Served" },
];

const TEAM_MEMBERS = [
  {
    name: "Sagar Chhetri",
    role: "CEO & Co-Founder",
    bio: "Visionary leader driving BrandBird's growth and innovation since 2019.",
    initials: "SC",
  },
  {
    name: "Rajesh Ghimire",
    role: "Creative Head & Co-Founder",
    bio: "Heads creative direction and design excellence that makes brands unforgettable.",
    initials: "RG",
    accent: "teal" as const,
  },
];

const PARTNERS = [
  { name: "NTCS — Technology / AI" },
  { name: "SSIT — Education" },
  { name: "WoM Holdings — Brand Expansion" },
  { name: "Chotkari & Samacharpati — Media" },
  { name: "Saubhagya Construction — Real Estate" },
  { name: "Pana Production — Video" },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />


      {/* Approach — from index.html */}
      <ApproachSection
        eyebrow="Our Approach"
        title={
          <>
            Three phases.
            <br />
            One transformation.
          </>
        }
        description="A proven framework that takes every brand from foundational clarity to confident flight."
        phases={APPROACH_PHASES}
      />

      {/* Stats — from index.html */}
      <StatsSection
        tagline="By the numbers"
        headline={
          <>
            Results that speak
            <br />
            <em className="italic text-red">louder</em> than promises.
          </>
        }
        stats={STATS}
      />

      {/* Featured Services (cards) */}
      <section className="section-padding bg-white">
        <div className="container-bb">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Featured Services"
              title="Everything your brand needs to move."
            />
            <Link
              href="/services"
              className="text-sm font-semibold text-red hover:underline"
            >
              View all services →
            </Link>
          </div>
          <AnimatedSection className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Services list with pricing — from index.html */}
      <ServicesListSection />

      {/* Completed Projects Preview */}
      <section className="section-padding bg-white">
        <div className="container-bb">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Completed Projects"
              title="Work that shows the system in motion."
            />
            <Link
              href="/projects"
              className="text-sm font-semibold text-red hover:underline"
            >
              View all projects →
            </Link>
          </div>
          <AnimatedSection className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </AnimatedSection>
        </div>
      </section>



      {/* Website Packages Preview */}
      <section className="section-padding bg-white">
        <div className="container-bb">
          <SectionHeading
            eyebrow="Website Packages"
            title="A website tier for every stage."
            align="center"
          />
          <AnimatedSection className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {websitePackages.map((pkg) => (
              <PricingCard key={pkg.name} pkg={pkg} />
            ))}
          </AnimatedSection>
          <div className="mt-12 text-center">
            <Link
              href="/website-packages"
              className="text-sm font-semibold text-red hover:underline"
            >
              Compare full details →
            </Link>
          </div>
        </div>
      </section>

      {/* Marketing & Branding Packages Preview */}
      <section className="section-padding bg-white">
        <div className="container-bb">
          <SectionHeading
            eyebrow="Marketing & Branding Packages"
            title="Systems that keep your brand growing."
            align="center"
          />
          <AnimatedSection className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {marketingPackages.map((pkg) => (
              <PricingCard key={pkg.name} pkg={pkg} />
            ))}
          </AnimatedSection>
          <div className="mt-12 text-center">
            <Link
              href="/marketing-packages"
              className="text-sm font-semibold text-red hover:underline"
            >
              Compare full details →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white">
        <div className="container-bb">
          <SectionHeading
            eyebrow="Testimonials"
            title="What partners say after launch."
          />
        </div>
        <div className="container-bb mt-12 flex gap-8 overflow-x-auto pb-4 [scrollbar-width:none]">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </section>

      {/* Blog Preview */}
      <section className="section-padding bg-white">
        <div className="container-bb">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="From the Blog"
              title="Notes on brand, growth, and systems."
            />
            <Link href="/blog" className="text-sm font-semibold text-red hover:underline">
              Read the blog →
            </Link>
          </div>
          <AnimatedSection className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Team — from index.html */}
      <TeamSection
        eyebrow="The Flight Crew"
        title={
          <>
            Built by people
            <br />
            who&apos;ve <em className="italic text-red">flown before.</em>
          </>
        }
        members={TEAM_MEMBERS}
      />

      {/* Partners — from index.html */}
      <PartnersSection partners={PARTNERS} />

      <CTASection />
    </>
  );
}
