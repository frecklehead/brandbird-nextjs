import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Innovation Capabilities | BrandBird",
  description:
    "BrandBird is an AI Innovation Studio that designs intelligent systems, builds AI-powered products, automates businesses, and creates scalable digital solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="container-bb pb-16 pt-32 md:pt-44">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technology that scales with your ambition."
          description="From custom AI solutions to enterprise automation, we build intelligent systems for modern organizations."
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
