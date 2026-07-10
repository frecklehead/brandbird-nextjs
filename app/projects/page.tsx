import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Completed Projects | Brandbird",
  description:
    "Browse Brandbird's completed projects across website design, automation, and platform development.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="container-bb pb-16 pt-32 md:pt-44">
        <SectionHeading
          eyebrow="Completed Projects"
          title="Real systems, built and shipped."
          description="A selection of platforms, brand websites, and internal tools Brandbird has designed and built end to end."
        />
      </section>

      <section className="container-bb pb-20 md:pb-28">
        <AnimatedSection className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </AnimatedSection>
      </section>

      <CTASection />
    </>
  );
}
