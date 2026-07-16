"use client";

import { useGSAPReveal } from "@/hooks/useGSAPReveal";

interface Partner {
  name: string;
}

interface PartnersSectionProps {
  label?: string;
  partners: Partner[];
}

export default function PartnersSection({
  label = "Flight Formation Partners",
  partners,
}: PartnersSectionProps) {
  const ref = useGSAPReveal();

  return (
    <section id="partners" ref={ref} className="section-padding bg-[#FAFAFA]">
      <div className="container-bb text-center">
        <p className="data-reveal mb-12 text-sm font-bold uppercase tracking-widest text-red">
          {label}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {partners.map((partner, i) => (
            <div
              key={i}
              className="data-reveal rounded-full border border-[#E5E5E5] bg-white px-8 py-3.5 text-sm font-semibold text-black transition-colors duration-300 hover:border-red hover:text-red shadow-sm"
            >
              {partner.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
