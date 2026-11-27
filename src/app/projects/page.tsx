import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Featured software projects by Mayavathi E., including DiveSync, RESCUEGRID, Air Pollution–Weather Coupled Forecasting System, and Farmers Consultation Portal.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-[100dvh] bg-[#090909] px-4 pb-20 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        <SectionHeader
          eyebrow="Projects · Featured Collections"
          title="Project Library"
          description="Practical digital platforms and software systems focused on mobility, disaster response, environmental forecasting, and farmer support."
        />

        <ProjectCarousel
          title="Spotlight Reel"
          projects={projects}
          showViewAll={false}
        />

        <section aria-label="Complete project catalog" className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="inline-block h-5 w-1 rounded-full bg-[#E50914]" aria-hidden="true" />
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
              All Projects ({projects.length})
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                variant="grid"
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
