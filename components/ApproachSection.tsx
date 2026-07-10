"use client";

import { useGSAPReveal } from "@/hooks/useGSAPReveal";

interface Phase {
  number: string;
  title: string;
  description: string;
  tag?: string;
}

interface ApproachSectionProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  phases: Phase[];
}

export default function ApproachSection({
  eyebrow = "Our Approach",
  title,
  description,
  phases,
}: ApproachSectionProps) {
  const ref = useGSAPReveal();

  return (
    <section id="phases" ref={ref} className="container-bb py-20 md:py-28">
      <div className="data-reveal mb-16 grid items-end gap-10 border-b border-red/15 pb-10 md:grid-cols-2 md:gap-14">
        <div>
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-ink md:text-5xl lg:text-[3.5rem]">
            {title}
          </h2>
        </div>
        {description && (
          <p className="max-w-sm self-end text-[15px] leading-relaxed text-muted md:justify-self-end">
            {description}
          </p>
        )}
      </div>

      <div className="grid gap-px bg-red/15 md:grid-cols-3">
        {phases.map((phase, i) => (
          <div
            key={i}
            className="data-reveal group relative overflow-hidden bg-cream p-10 transition-colors duration-300 hover:bg-white md:p-12"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100"
            />
            <span className="mb-7 block font-display text-[100px] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(229,9,19,0.18)]">
              {phase.number}
            </span>

            {phase.tag && (
              <span className="mb-5 inline-block rounded-full bg-red px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-cream">
                {phase.tag}
              </span>
            )}

            <h3 className="mb-4 font-display text-[28px] font-semibold tracking-[-0.01em] text-ink">
              {phase.title}
            </h3>

            <p className="text-[15px] leading-relaxed text-muted">{phase.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
