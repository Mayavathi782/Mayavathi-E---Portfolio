"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { ROUTES } from "@/lib/navigation";
import { ProjectCard } from "./ProjectCard";

interface ProjectCarouselProps {
  title: string;
  projects: Project[];
  showViewAll?: boolean;
}

export function ProjectCarousel({
  title,
  projects,
  showViewAll = true,
}: ProjectCarouselProps) {
  const railRef = useRef<HTMLDivElement | null>(null);

  const scrollRail = (direction: "prev" | "next") => {
    const rail = railRef.current;
    if (!rail) return;
    const distance = Math.min(rail.clientWidth * 0.85, 420);
    rail.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section aria-label={title} className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-block h-5 w-1 rounded-full bg-[#E50914]" aria-hidden="true" />
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollRail("prev")}
              aria-label="Scroll projects left"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-[#141414] text-[#B3B3B3] transition-colors hover:border-white/40 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("next")}
              aria-label="Scroll projects right"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-[#141414] text-[#B3B3B3] transition-colors hover:border-white/40 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {showViewAll ? (
            <Link
              href={ROUTES.PROJECTS}
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#B3B3B3] transition-colors hover:text-white ml-2"
            >
              <span>All Projects</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E50914]" />
            </Link>
          ) : null}
        </div>
      </div>

      <div
        ref={railRef}
        tabIndex={0}
        aria-label={`${title} horizontal list`}
        className="no-scrollbar flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            variant="carousel"
          />
        ))}
      </div>
    </section>
  );
}
