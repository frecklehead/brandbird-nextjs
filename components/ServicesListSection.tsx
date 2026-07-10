"use client";

import Link from "next/link";
import { useGSAPReveal } from "@/hooks/useGSAPReveal";

const SERVICES = [
  { idx: "01", name: "Website Development", price: "From Rs. 15,000" },
  { idx: "02", name: "Digital Marketing", price: "From Rs. 20,000" },
  { idx: "03", name: "SEO Optimization", price: "From Rs. 40,000" },
  { idx: "04", name: "Business Consultation", price: "Rs. 2,500 / session" },
  { idx: "05", name: "Meta Ads Masterclass", price: "Rs. 1,999" },
  { idx: "06", name: "Podcast / Shoot Studio", price: "Rs. 2,500 / hour" },
];

export default function ServicesListSection() {
  const ref = useGSAPReveal();

  return (
    <section id="services" ref={ref} className="container-bb py-20 md:py-28">
      <div className="data-reveal mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-4">What we do</p>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-ink md:text-5xl">
            Services built
            <br />
            to <em className="italic text-red">elevate.</em>
          </h2>
        </div>
        <Link href="/services" className="text-sm font-semibold text-red hover:underline">
          View all services →
        </Link>
      </div>

      <div>
        {SERVICES.map((service) => (
          <Link
            key={service.idx}
            href="/contact"
            className="data-reveal group relative grid grid-cols-[1fr_auto] items-center gap-6 overflow-hidden border-b border-red/10 py-8 transition-[padding] duration-300 md:grid-cols-[72px_1fr_auto_auto] md:gap-10 md:py-9"
          >
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 w-0 bg-red/[0.06] transition-[width] duration-400 group-hover:w-full"
            />
            <span className="relative z-10 hidden text-[11px] font-bold tracking-[0.12em] text-red/35 md:block">
              {service.idx}
            </span>
            <span className="relative z-10 font-display text-[clamp(1.25rem,2.5vw,2.125rem)] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-red">
              {service.name}
            </span>
            <span className="relative z-10 hidden min-w-[160px] text-right text-[13px] text-muted md:block">
              {service.price}
            </span>
            <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-red/20 text-red transition-all duration-300 group-hover:rotate-45 group-hover:border-red group-hover:bg-red group-hover:text-cream">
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
    </section>
  );
}
