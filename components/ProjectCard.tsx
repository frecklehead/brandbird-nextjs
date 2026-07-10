"use client";

import { Project } from "@/data/projects";
import { use3DCard } from "@/hooks/use3DCard";

export default function ProjectCard({ project }: { project: Project }) {
  const ref = use3DCard<HTMLDivElement>({ max: 6 });
  const isRed = project.color === "red";

  return (
    <div
      ref={ref}
      className={`card-3d group relative overflow-hidden rounded-4xl border shadow-glass p-7 md:p-8 ${
        isRed ? "border-red bg-red text-white" : "border-red/15 bg-white text-ink"
      }`}
    >
      <div className="flex items-start justify-between">
        <span className={`eyebrow ${isRed ? "text-white" : ""}`}>{project.category}</span>
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
            isRed
              ? "bg-white text-red"
              : "bg-red/10 text-red group-hover:bg-red group-hover:text-white"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <h3 className={`mt-5 font-display text-2xl font-medium md:text-[1.75rem] ${isRed ? "text-white" : "text-ink"}`}>
        {project.name}
      </h3>
      <p className={`mt-3 text-sm leading-relaxed md:text-[0.95rem] ${isRed ? "text-white/80" : "text-muted"}`}>
        {project.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.services.map((s) => (
          <span
            key={s}
            className={`rounded-full border px-3 py-1 text-xs font-medium ${
              isRed
                ? "border-white/30 bg-white/10 text-white"
                : "border-red/15 bg-white text-ink/70"
            }`}
          >
            {s}
          </span>
        ))}
      </div>

      <div className={`mt-6 border-t pt-4 ${isRed ? "border-white/25" : "border-red/15"}`}>
        <p className={`text-xs font-semibold uppercase tracking-wider ${isRed ? "text-white" : "text-red"}`}>
          Impact
        </p>
        <p className={`mt-1 text-sm ${isRed ? "text-white/85" : "text-ink/80"}`}>{project.impact}</p>
      </div>
    </div>
  );
}
