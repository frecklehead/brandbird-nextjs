import { Package } from "@/data/packages";
import WhatsAppButton from "./WhatsAppButton";

export default function PricingCard({ pkg }: { pkg: Package }) {
  return (
    <div
      className={`relative flex h-full flex-col rounded-4xl border p-7 md:p-8 shadow-glass ${
        pkg.highlighted
          ? "border-red bg-red text-white md:-translate-y-3"
          : "border-red/15 bg-white text-ink"
      }`}
    >
      {pkg.highlighted && (
        <span className="absolute -top-3 left-7 rounded-full bg-white px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-red">
          Recommended
        </span>
      )}
      <h3 className="font-display text-2xl font-medium">{pkg.name}</h3>
      <p className={`mt-2 text-sm ${pkg.highlighted ? "text-white/70" : "text-muted"}`}>
        {pkg.tagline}
      </p>

      <div className="mt-6">
        <p className="font-display text-2xl font-semibold">{pkg.price}</p>
        <p className={`mt-1 text-xs ${pkg.highlighted ? "text-white/60" : "text-muted"}`}>
          {pkg.timeline}
        </p>
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {pkg.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              className={`mt-0.5 flex-shrink-0 ${pkg.highlighted ? "text-white" : "text-red"}`}
              aria-hidden
            >
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={pkg.highlighted ? "text-white/90" : "text-ink/80"}>{f}</span>
          </li>
        ))}
      </ul>

      <WhatsAppButton
        label="Get This Package"
        variant={pkg.highlighted ? "solid" : "outline"}
        className={`mt-8 w-full ${pkg.highlighted ? "!bg-white !text-red" : ""}`}
      />
    </div>
  );
}
