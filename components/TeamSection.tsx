"use client";

import { useGSAPReveal } from "@/hooks/useGSAPReveal";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  accent?: "red" | "teal";
}

interface TeamSectionProps {
  eyebrow?: string;
  title: React.ReactNode;
  members: TeamMember[];
}

export default function TeamSection({
  eyebrow = "The Flight Crew",
  title,
  members,
}: TeamSectionProps) {
  const ref = useGSAPReveal();

  return (
    <section id="team" ref={ref} className="container-bb py-20 md:py-28">
      <div className="data-reveal mb-16">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-ink md:text-5xl">
          {title}
        </h2>
      </div>

      <div className="grid max-w-[700px] gap-px bg-red/15 md:grid-cols-2">
        {members.map((member, i) => (
          <div
            key={i}
            className="data-reveal bg-cream p-11 transition-colors duration-300 hover:bg-white md:p-12"
          >
            <div
              className={`mb-7 flex h-[72px] w-[72px] items-center justify-center rounded-full font-display text-2xl font-bold text-cream ${
                "bg-red"
              }`}
            >
              {member.initials}
            </div>

            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-red">
              {member.role}
            </p>

            <h3 className="mb-2.5 font-display text-2xl font-semibold text-ink">{member.name}</h3>

            <p className="text-sm leading-relaxed text-muted">{member.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
