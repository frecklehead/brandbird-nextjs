import { Testimonial } from "@/data/testimonials";

export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="card-base flex h-full min-w-[280px] flex-col justify-between md:min-w-[340px]">
      <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden className="text-red/40">
        <path
          d="M0 22V13.5C0 6 4.5 1 12 0l1 4c-4.5 1.2-7 3.8-7 8h6v10H0Zm16 0V13.5C16 6 20.5 1 28 0l1 4c-4.5 1.2-7 3.8-7 8h6v10H16Z"
          fill="currentColor"
        />
      </svg>
      <p className="mt-6 text-lg md:text-xl font-medium leading-relaxed text-black italic">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="mt-8 border-t border-[#E5E5E5] pt-5">
        <p className="text-base font-bold text-black">{t.name}</p>
        <p className="text-sm font-medium text-red mt-1">{t.role}</p>
      </div>
    </div>
  );
}
