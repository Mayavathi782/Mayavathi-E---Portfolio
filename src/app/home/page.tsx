import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap, Layers } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import { Reveal } from "@/components/animations/Reveal";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { experiences } from "@/data/experience";
import { educationHistory } from "@/data/education";
import { ROUTES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Mayavathi E. — Full-Stack Developer and third-year Information Technology undergraduate at National Engineering College.",
};

export default function HomePage() {
  const college = educationHistory[0];

  return (
    <main className="min-h-[100dvh] bg-[#090909] pb-20">
      <HeroSection />

      <div className="mx-auto mt-14 max-w-7xl space-y-16 px-4 sm:px-8 lg:px-12">
        {/* Netflix-style Featured Projects Carousel */}
        <ProjectCarousel title="Featured Collections" projects={projects} />

        {/* Technology Collection Row */}
        <Reveal>
          <section aria-label="Technical capabilities" className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-block h-5 w-1 rounded-full bg-[#E50914]" aria-hidden="true" />
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
                  Technology Collection
                </h2>
              </div>
              <Link
                href={ROUTES.SKILLS}
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#B3B3B3] transition-colors hover:text-white"
              >
                <span>Explore Skills</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E50914]" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillCategories.slice(0, 3).map((category) => (
                <Link
                  key={category.id}
                  href={ROUTES.SKILLS}
                  className="card-depth rounded-md border border-white/10 bg-[#141414] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      {category.name}
                    </span>
                    <Layers className="h-4 w-4 text-[#E50914]" />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-sm border border-white/10 bg-[#090909] px-2.5 py-1 text-xs text-[#D4D4D4]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Professional & Academic Journey Preview */}
        <Reveal>
          <section aria-label="Journey highlights" className="grid gap-5 md:grid-cols-2">
            <Link
              href={ROUTES.EXPERIENCE}
              className="card-depth group flex flex-col justify-between rounded-md border border-white/10 bg-[#141414] p-6"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                    <Briefcase className="h-4 w-4" />
                    <span>Experience</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#8C8C8C] transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {experiences[0].company}
                </h3>
                <p className="text-sm text-[#B3B3B3]">
                  {experiences[0].role} · {experiences[0].duration} ({experiences[0].mode})
                </p>
              </div>
              <p className="mt-5 text-xs text-[#8C8C8C]">
                + {experiences[1].company} ({experiences[1].role})
              </p>
            </Link>

            <Link
              href={ROUTES.EDUCATION}
              className="card-depth group flex flex-col justify-between rounded-md border border-white/10 bg-[#141414] p-6"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                    <GraduationCap className="h-4 w-4" />
                    <span>Education</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#8C8C8C] transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {college.institution}
                </h3>
                <p className="text-sm text-[#B3B3B3]">
                  {college.program} · {college.period}
                </p>
              </div>
              <p className="mt-5 text-xs text-[#8C8C8C]">
                {college.credentials[0].scoreLabel}: {college.credentials[0].scoreValue}
              </p>
            </Link>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
