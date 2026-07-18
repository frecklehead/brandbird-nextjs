"use client";

import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const REASONS = [
  {
    title: "AI First",
    description: "Every solution is designed with intelligence at its core.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v4M12 17v4M4 12h4M16 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" />
      </svg>
    ),
  },
  {
    title: "Built to Scale",
    description: "Architectures that grow with your business.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.27 6.96L12 12.01l8.73-5.05" />
        <path d="M12 22.08V12" />
      </svg>
    ),
  },
  {
    title: "Human-Centered",
    description: "Technology should empower people, not complicate their work.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="5" />
        <path d="M20 21a8 8 0 1 0-16 0" />
      </svg>
    ),
  },
  {
    title: "Future Ready",
    description: "Designed for tomorrow's technologies, not yesterday's trends.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

export default function WhyBrandBirdSection() {
  return (
    <section className="section-padding bg-[#FAFAFA]">
      <div className="container-bb">
        <SectionHeading
          eyebrow="Why BrandBird"
          title="Technology that thinks beyond today."
          align="center"
        />
        <AnimatedSection className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, idx) => (
            <div
              key={idx}
              className="card-base group flex flex-col items-start gap-4 hover:-translate-y-2 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] transition-all duration-300 ease-out"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red/10 text-red group-hover:bg-red group-hover:text-white transition-colors duration-300">
                {reason.icon}
              </div>
              <h3 className="card-heading text-black mt-2">{reason.title}</h3>
              <p className="text-body mt-1">{reason.description}</p>
            </div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
