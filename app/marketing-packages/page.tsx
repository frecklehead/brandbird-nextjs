import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";
import PricingCard from "@/components/PricingCard";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import { marketingPackages } from "@/data/packages";

export const metadata: Metadata = {
  title: "Marketing & Branding Packages | Brandbird",
  description:
    "Marketing and branding packages from Brandbird — Brand Starter, Social Growth, Lead Generation, and Complete Brand Launch.",
};

const MARKETING_FAQS = [
  {
    q: "Do I need a website before starting a marketing package?",
    a: "Not necessarily — Brand Starter and Social Growth work independently. Lead Generation performs best paired with a landing page.",
  },
  {
    q: "How is ad spend handled?",
    a: "Ad spend is separate from the retainer and is set based on your goals and market.",
  },
  {
    q: "Can branding and marketing run together?",
    a: "Yes — Complete Brand Launch is designed exactly for that: one coordinated system instead of separate efforts.",
  },
];

export default function MarketingPackagesPage() {
  return (
    <>
      <section className="container-bb pb-16 pt-32 md:pt-44">
        <SectionHeading
          eyebrow="Marketing & Branding Packages"
          title="Systems that keep your brand growing."
          description="Structured retainers and one-time launches built around clarity, not guesswork."
          align="center"
        />
      </section>

      <section className="container-bb pb-20 md:pb-28">
        <AnimatedSection className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {marketingPackages.map((pkg) => (
            <PricingCard key={pkg.name} pkg={pkg} />
          ))}
        </AnimatedSection>
      </section>

      <section className="container-bb pb-20 md:pb-28">
        <SectionHeading eyebrow="FAQ" title="Common questions" align="center" />
        <div className="mx-auto mt-10 max-w-2xl">
          <FAQAccordion faqs={MARKETING_FAQS} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
