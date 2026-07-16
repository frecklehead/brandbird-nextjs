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
    <section id="services" ref={ref} className="section-padding bg-white">
      <div className="container-bb">
        <div className="data-reveal mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-red">What we do</p>
            <h2 className="section-heading text-black">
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
              className="data-reveal group relative grid grid-cols-[1fr_auto] items-center gap-6 overflow-hidden border-b border-[#E5E5E5] py-8 transition-[padding] duration-300 md:grid-cols-[72px_1fr_auto_auto] md:gap-10 md:py-9"
            >
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 w-0 bg-red-light transition-[width] duration-500 group-hover:w-full"
              />
              <span className="relative z-10 hidden text-sm font-bold tracking-widest text-red/50 md:block">
                {service.idx}
              </span>
              <span className="relative z-10 text-2xl md:text-3xl font-semibold text-black transition-colors group-hover:text-red">
                {service.name}
              </span>
              <span className="relative z-10 hidden min-w-[160px] text-right text-body md:block">
                {service.price}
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
