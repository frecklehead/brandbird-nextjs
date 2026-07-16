import { Package } from "@/data/packages";
import WhatsAppButton from "./WhatsAppButton";

export default function PricingCard({ pkg }: { pkg: Package }) {
  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-300 ${
        pkg.highlighted
          ? "border-red bg-red text-white md:-translate-y-3 shadow-soft"
          : "border-[#E5E5E5] bg-white text-black hover:-translate-y-[6px] hover:shadow-soft"
      }`}
    >
      {pkg.highlighted && (
        <span className="absolute -top-3 left-8 rounded-full bg-black px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
          Recommended
        </span>
      )}
      <h3 className="card-heading">{pkg.name}</h3>
      <p className={`mt-3 text-sm font-medium ${pkg.highlighted ? "text-white/80" : "text-muted"}`}>
        {pkg.tagline}
      </p>

      <div className="mt-6 border-b border-black/10 pb-6">
        <p className="text-3xl font-bold">{pkg.price}</p>
        <p className={`mt-2 text-sm font-semibold ${pkg.highlighted ? "text-white/70" : "text-red"}`}>
          {pkg.timeline}
        </p>
      </div>

      <ul className="mt-6 flex-1 space-y-4">
        {pkg.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              className={`mt-0.5 flex-shrink-0 ${pkg.highlighted ? "text-white" : "text-red"}`}
              aria-hidden
            >
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={`font-medium ${pkg.highlighted ? "text-white" : "text-black"}`}>{f}</span>
          </li>
        ))}
      </ul>

      <WhatsAppButton
        label="Get This Package"
        variant={pkg.highlighted ? "outline" : "solid"}
        className={`mt-8 w-full ${pkg.highlighted ? "bg-white text-red border-white hover:bg-black hover:border-black hover:text-white" : ""}`}
      />
    </div>
  );
}
