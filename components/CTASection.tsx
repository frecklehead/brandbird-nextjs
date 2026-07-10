import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import WhatsAppButton from "./WhatsAppButton";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-red py-24 md:py-36">
      <AnimatedSection className="container-bb relative z-10 text-center">
        <p className="mb-7 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white/80">
          Ready to take flight?
        </p>
        <h2 className="font-display text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-white">
          Let&apos;s write your
          <br />
          brand&apos;s <em className="italic text-white/70">story.</em>
        </h2>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href="tel:+9779821812699"
            className="inline-flex items-center gap-3 rounded bg-white px-11 py-5 text-[15px] font-bold text-red transition-transform duration-200 hover:-translate-y-0.5"
          >
            Schedule Free Consultation
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="mailto:brandbirdagency@gmail.com"
            className="inline-flex items-center gap-3 rounded border border-white bg-transparent px-11 py-5 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-red"
          >
            Email the Nest
          </a>
          <WhatsAppButton
            className="!rounded px-8 py-4 !bg-white !text-red hover:!bg-white"
            variant="solid"
          />
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-11">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
              Direct Line
            </span>
            <a href="tel:+9779821812699" className="text-base font-semibold text-white">
              +977-9821812699
            </a>
          </div>
          <span className="hidden h-11 w-px bg-white md:block" aria-hidden />
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
              Email
            </span>
            <a
              href="mailto:brandbirdagency@gmail.com"
              className="text-base font-semibold text-white"
            >
              brandbirdagency@gmail.com
            </a>
          </div>
          <span className="hidden h-11 w-px bg-white md:block" aria-hidden />
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
              Response Time
            </span>
            <span className="text-base font-semibold text-white">Within 3–6 hours</span>
          </div>
          <span className="hidden h-11 w-px bg-white md:block" aria-hidden />
          <Link href="/contact" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
            Contact page →
          </Link>
        </div>
      </AnimatedSection>
    </section>
  );
}
