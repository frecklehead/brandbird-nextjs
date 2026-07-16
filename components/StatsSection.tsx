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
    <section id="stats" ref={ref} className="section-padding bg-white relative overflow-hidden">
      <div className="container-bb grid items-center gap-12 lg:grid-cols-2">
        <div className="data-reveal">
          {tagline && (
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-red">
              {tagline}
            </p>
          )}
          <h2 className="section-heading text-black">
            {headline}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="card-base data-reveal flex flex-col items-center justify-center text-center p-8">
              <span className="mb-2 block text-4xl md:text-5xl font-bold text-red">
                {stat.value}
              </span>
              <p className="text-body font-medium text-black">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
