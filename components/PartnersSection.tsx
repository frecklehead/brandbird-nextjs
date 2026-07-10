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
    <section id="partners" ref={ref} className="bg-white py-16 md:py-24">
      <div className="container-bb text-center">
        <p className="data-reveal mb-12 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
          {label}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {partners.map((partner, i) => (
            <div
              key={i}
              className="data-reveal rounded-full border border-red/20 bg-cream px-7 py-3 text-[13px] font-medium text-muted transition-colors duration-200 hover:border-red hover:text-red"
            >
              {partner.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
