"use client";

import Link from "next/link";
import { useGSAPReveal } from "@/hooks/useGSAPReveal";

const CAPABILITIES = [
  { idx: "01", name: "Artificial Intelligence", description: "Custom AI solutions designed around your business challenges." },
  { idx: "02", name: "Automation Systems", description: "Reduce manual work through intelligent workflows and AI agents." },
  { idx: "03", name: "Digital Platforms", description: "Scalable web and mobile applications engineered for growth." },
  { idx: "04", name: "Cloud Infrastructure", description: "Reliable, secure, and scalable cloud-native architecture." },
  { idx: "05", name: "Data Intelligence", description: "Analytics, dashboards, and predictive insights that support better decisions." },
  { idx: "06", name: "Innovation Lab", description: "Research, rapid prototyping, and emerging technologies for forward-thinking organizations." },
];

export default function ServicesListSection() {
  const ref = useGSAPReveal();

  return (
    <section id="capabilities" ref={ref} className="section-padding bg-white relative overflow-hidden">
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiNlN2U3ZTciLz48L3N2Zz4=')] opacity-50" />
      
      <div className="container-bb relative z-10">
        <div className="data-reveal mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-red">What we do</p>
            <h2 className="section-heading text-black mb-4">
              Innovation Capabilities
            </h2>
            <p className="text-body text-muted">
              From intelligent software to enterprise automation, we build technology that creates measurable impact.
            </p>
          </div>
          <Link href="/services" className="text-sm font-semibold text-red hover:underline">
            View all capabilities →
          </Link>
        </div>

        <div>
          {CAPABILITIES.map((cap) => (
            <Link
              key={cap.idx}
              href="/contact"
              className="data-reveal group relative grid grid-cols-[1fr_auto] items-center gap-6 overflow-hidden border-b border-[#E5E5E5] py-8 transition-[padding] duration-300 md:grid-cols-[72px_1fr_2fr_auto] md:gap-10 md:py-9 hover:pl-6"
            >
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 w-0 bg-red/5 transition-[width] duration-500 group-hover:w-full"
              />
              <span className="relative z-10 hidden text-sm font-bold tracking-widest text-red/50 md:block">
                {cap.idx}
              </span>
              <span className="relative z-10 text-xl md:text-2xl font-semibold text-black transition-colors group-hover:text-red">
                {cap.name}
              </span>
              <span className="relative z-10 hidden text-left text-body md:block">
                {cap.description}
              </span>
              <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] text-red transition-all duration-300 group-hover:rotate-45 group-hover:border-red group-hover:bg-red group-hover:text-white">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path
                    d="M2 7h10M8 3l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
