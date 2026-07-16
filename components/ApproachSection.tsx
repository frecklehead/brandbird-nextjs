"use client";

import { useGSAPReveal } from "@/hooks/useGSAPReveal";
import { use3DCard } from "@/hooks/use3DCard";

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

function PhaseCard({ phase }: { phase: Phase }) {
  const ref = use3DCard<HTMLDivElement>({ max: 6 });

  return (
    <div
      ref={ref}
      className="card-base group relative overflow-hidden"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100"
      />
      <span className="mb-6 block text-[80px] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(229,57,53,0.18)]">
        {phase.number}
      </span>

      {phase.tag && (
        <span className="mb-6 inline-block rounded-full bg-red-light px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-red">
          {phase.tag}
        </span>
      )}

      <h3 className="card-heading mb-4 text-black">
        {phase.title}
      </h3>

      <p className="text-body">{phase.description}</p>
    </div>
  );
}

export default function ApproachSection({
  eyebrow = "Our Approach",
  title,
  description,
  phases,
}: ApproachSectionProps) {
  const ref = useGSAPReveal();

  return (
    <section id="phases" ref={ref} className="section-padding bg-white">
      <div className="container-bb">
        <div className="data-reveal mb-16 grid items-end gap-10 border-b border-[#E5E5E5] pb-12 md:grid-cols-2 md:gap-14">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-red">{eyebrow}</p>
            <h2 className="section-heading text-black">
              {title}
            </h2>
          </div>
          {description && (
            <p className="max-w-sm self-end text-body md:justify-self-end">
              {description}
            </p>
          )}
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {phases.map((phase, i) => (
            <PhaseCard key={i} phase={phase} />
          ))}
        </div>
      </div>
    </section>
  );
}
