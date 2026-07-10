import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";
import GlassCard from "@/components/GlassCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Contact | Brandbird",
  description:
    "Get in touch with Brandbird on WhatsApp to start your website, branding, or marketing project.",
};

const INQUIRIES = [
  { title: "Website Project", text: "Starter, Business, Premium, or a custom web app." },
  { title: "Branding & Identity", text: "Logo direction, guidelines, and visual systems." },
  { title: "Marketing & Growth", text: "Content, ads, lead generation, and automation." },
];

export default function ContactPage() {
  return (
    <>
      <section className="container-bb pb-10 pt-32 md:pt-44">
        <div className="relative overflow-hidden rounded-5xl bg-red px-8 py-16 text-center md:px-16 md:py-24">
          <p className="relative z-10 mb-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white/80">
            Contact Brandbird
          </p>
          <h1 className="relative z-10 font-display text-3xl font-medium text-white sm:text-4xl md:text-5xl">
            Contact Brandbird on WhatsApp
          </h1>
          <p className="relative z-10 mx-auto mt-4 max-w-lg text-base text-white/80 md:text-lg">
            Tell us what you&apos;re building. We usually reply within the
            same business day.
          </p>
          <div className="relative z-10 mt-8 flex justify-center">
            <WhatsAppButton className="!bg-white !text-red" />
          </div>
        </div>
      </section>

      <section className="container-bb py-16 md:py-20">
        <SectionHeading eyebrow="What can we help with?" title="Start with the right conversation." />
        <AnimatedSection className="mt-10 grid gap-5 sm:grid-cols-3">
          {INQUIRIES.map((item) => (
            <GlassCard key={item.title}>
              <h3 className="font-display text-lg font-medium text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </GlassCard>
          ))}
        </AnimatedSection>
      </section>

      <section className="container-bb pb-16 md:pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard>
            <p className="eyebrow mb-2">Business Hours</p>
            <p className="font-display text-xl font-medium text-ink">
              Sun – Fri, 10:00 AM – 6:00 PM
            </p>
            <p className="mt-2 text-sm text-muted">
              Nepal Standard Time (NPT). Messages outside these hours are
              answered the next business day.
            </p>
          </GlassCard>
          <GlassCard>
            <p className="eyebrow mb-2">Location</p>
            <p className="font-display text-xl font-medium text-ink">
              Kathmandu, Nepal
            </p>
            <p className="mt-2 text-sm text-muted">
              Working remotely with clients across Nepal and beyond.
            </p>
          </GlassCard>
        </div>
      </section>

      <section className="container-bb pb-24 md:pb-28">
        <SectionHeading eyebrow="FAQ" title="Before you reach out" align="center" />
        <div className="mx-auto mt-10 max-w-2xl">
          <FAQAccordion />
        </div>
      </section>
    </>
  );
}
