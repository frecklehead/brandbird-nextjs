import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import WhatsAppButton from "./WhatsAppButton";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFA] section-padding">
      <AnimatedSection className="container-bb relative z-10 text-center">
        <p className="mb-6 text-sm font-bold uppercase tracking-widest text-red">
          Ready to build the next intelligent product?
        </p>
        <h2 className="hero-heading text-black">
          Let&apos;s engineer your
          <br />
          <em className="italic text-red">future.</em>
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-body">
          Whether you&apos;re launching a startup, modernizing enterprise operations, or exploring AI opportunities, BrandBird partners with you from concept to deployment.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
          <a
            href="tel:+9779821812699"
            className="btn-primary gap-3"
          >
            Start Your Innovation Journey
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="mailto:brandbirdagency@gmail.com"
            className="btn-secondary gap-3"
          >
            Email the Nest
          </a>
          <WhatsAppButton
            variant="solid"
          />
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-11">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">
              Direct Line
            </span>
            <a href="tel:+9779821812699" className="text-base font-semibold text-black hover:text-red transition-colors">
              +977-9821812699
            </a>
          </div>
          <span className="hidden h-11 w-px bg-[#E5E5E5] md:block" aria-hidden />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">
              Email
            </span>
            <a
              href="mailto:brandbirdagency@gmail.com"
              className="text-base font-semibold text-black hover:text-red transition-colors"
            >
              brandbirdagency@gmail.com
            </a>
          </div>
          <span className="hidden h-11 w-px bg-[#E5E5E5] md:block" aria-hidden />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">
              Response Time
            </span>
            <span className="text-base font-semibold text-black">Within 3–6 hours</span>
          </div>
          <span className="hidden h-11 w-px bg-[#E5E5E5] md:block" aria-hidden />
          <Link href="/contact" className="text-sm font-semibold text-red underline-offset-4 hover:underline">
            Contact page →
          </Link>
        </div>
      </AnimatedSection>
    </section>
  );
}
