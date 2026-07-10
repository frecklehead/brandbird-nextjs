import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services | Brandbird",
  description:
    "Website design, branding, marketing, automation, and dashboard development services from Brandbird.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="container-bb pb-16 pt-32 md:pt-44">
        <SectionHeading
          eyebrow="Services"
          title="Every capability your brand system needs."
          description="From first landing page to full internal dashboards — Brandbird covers the full stack of a growing brand."
        />
      </section>

      <section className="container-bb pb-20 md:pb-28">
        <AnimatedSection className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </AnimatedSection>
      </section>

      <CTASection />
    </>
  );
}
