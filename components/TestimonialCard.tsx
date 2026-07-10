import { Testimonial } from "@/data/testimonials";

export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="flex h-full min-w-[280px] flex-col justify-between rounded-4xl glass shadow-glass p-7 md:min-w-[340px]">
      <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden className="text-red/40">
        <path
          d="M0 22V13.5C0 6 4.5 1 12 0l1 4c-4.5 1.2-7 3.8-7 8h6v10H0Zm16 0V13.5C16 6 20.5 1 28 0l1 4c-4.5 1.2-7 3.8-7 8h6v10H16Z"
          fill="currentColor"
        />
      </svg>
      <p className="mt-4 font-display text-lg leading-snug text-ink md:text-xl">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="mt-6 border-t border-red/15 pt-4">
        <p className="text-sm font-semibold text-ink">{t.name}</p>
        <p className="text-xs text-muted">{t.role}</p>
      </div>
    </div>
  );
}
