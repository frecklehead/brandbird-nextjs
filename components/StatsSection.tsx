"use client";

import { useGSAPReveal } from "@/hooks/useGSAPReveal";

interface Stat {
  value: string;
  label: string;
}

interface StatsSectionProps {
  headline: React.ReactNode;
  stats: Stat[];
  tagline?: string;
}

export default function StatsSection({ headline, stats, tagline }: StatsSectionProps) {
  const ref = useGSAPReveal();

  return (
    <section id="stats" ref={ref} className="relative overflow-hidden bg-red py-16 md:py-20">
      <div className="container-bb grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="data-reveal">
          {tagline && (
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/60">
              {tagline}
            </p>
          )}
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-cream">
            {headline}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-px bg-cream/15">
          {stats.map((stat, i) => (
            <div key={i} className="data-reveal bg-red px-5 py-6 md:px-6 md:py-7">
              <span className="mb-2 block font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-none text-cream">
                {stat.value}
              </span>
              <p className="text-[13px] leading-snug text-cream/65">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
