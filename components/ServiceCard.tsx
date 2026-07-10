"use client";

import { Service } from "@/data/services";
import { use3DCard } from "@/hooks/use3DCard";
import WhatsAppButton from "./WhatsAppButton";

export default function ServiceCard({ service }: { service: Service }) {
  const ref = use3DCard<HTMLDivElement>({ max: 5 });

  return (
    <div
      ref={ref}
      className="card-3d flex h-full flex-col rounded-4xl glass shadow-glass p-7"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red text-white">
        <ServiceIcon name={service.icon} />
      </span>
      <h3 className="mt-5 font-display text-xl font-medium text-ink">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {service.description}
      </p>
      <ul className="mt-4 space-y-2">
        {service.deliverables.map((d) => (
          <li key={d} className="flex items-center gap-2 text-xs text-ink/70">
            <span className="h-1 w-1 rounded-full bg-red" />
            {d}
          </li>
        ))}
      </ul>
      <WhatsAppButton
        label="Inquire"
        variant="outline"
        className="mt-6 w-full py-2.5 text-xs"
      />
    </div>
  );
}

function ServiceIcon({ name }: { name: string }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true };
  switch (name) {
    case "layout":
      return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" /><path d="M3 9h18" stroke="currentColor" strokeWidth="1.8" /></svg>;
    case "sparkles":
      return <svg {...common}><path d="M12 3v4M12 17v4M4 12h4M16 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
    case "target":
      return <svg {...common}><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" /></svg>;
    case "share":
      return <svg {...common}><circle cx="6" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" /><circle cx="18" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.8" /><circle cx="18" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.8" /><path d="M8 11l8-4M8 13l8 4" stroke="currentColor" strokeWidth="1.8" /></svg>;
    case "funnel":
      return <svg {...common}><path d="M4 5h16l-6 8v6l-4-2v-4L4 5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>;
    case "message":
      return <svg {...common}><path d="M4 5h16v10H9l-5 4V5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>;
    case "search":
      return <svg {...common}><circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.8" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
    case "rocket":
      return <svg {...common}><path d="M12 2c3 2 5 6 4 12l-4 4-4-4c-1-6 1-10 4-12Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M9 15c-2 1-3 3-3 6 3 0 5-1 6-3" stroke="currentColor" strokeWidth="1.8" /></svg>;
    default:
      return <svg {...common}><rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" /><rect x="13" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" /><rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" /><rect x="13" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" /></svg>;
  }
}
