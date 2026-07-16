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
    <section id="team" ref={ref} className="section-padding bg-white">
      <div className="container-bb">
        <div className="data-reveal mb-16">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-red">{eyebrow}</p>
          <h2 className="max-w-2xl section-heading text-black">
            {title}
          </h2>
        </div>

        <div className="grid max-w-[900px] gap-8 md:grid-cols-2">
          {members.map((member, i) => (
            <div
              key={i}
              className="card-base data-reveal flex flex-col items-start"
            >
              <div
                className="mb-8 flex h-[72px] w-[72px] items-center justify-center rounded-full text-2xl font-bold bg-red-light text-red"
              >
                {member.initials}
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red">
                {member.role}
              </p>

              <h3 className="card-heading mb-3 text-black">{member.name}</h3>

              <p className="text-body">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
