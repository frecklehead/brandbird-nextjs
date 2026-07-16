"use client";

import { Project } from "@/data/projects";
import { use3DCard } from "@/hooks/use3DCard";

export default function ProjectCard({ project }: { project: Project }) {
  const ref = use3DCard<HTMLDivElement>({ max: 6 });

  return (
    <div
      ref={ref}
      className="card-base group relative flex flex-col h-full overflow-hidden"
    >
      <div className="flex items-start justify-between">
        <span className="text-sm font-bold uppercase tracking-widest text-red">{project.category}</span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-light text-red transition-all duration-300 group-hover:bg-red group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <h3 className="mt-5 card-heading text-black">
        {project.name}
      </h3>
      <p className="mt-3 flex-1 text-body">
        {project.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.services.map((s) => (
          <span
            key={s}
            className="rounded-full border border-[#E5E5E5] bg-white px-3 py-1 text-xs font-medium text-black"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-6 border-t border-[#E5E5E5] pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-black">
          Impact
        </p>
        <p className="mt-1 text-sm font-medium text-red">{project.impact}</p>
      </div>
    </div>
  );
}
