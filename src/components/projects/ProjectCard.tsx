"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { getProjectDetailRoute } from "@/lib/navigation";
import { EASE_CINEMATIC } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PATTERN_CLASSES: Record<Project["visual"]["pattern"], string> = {
  grid: "pattern-grid",
  radar: "pattern-radar",
  horizon: "pattern-horizon",
  botanical: "pattern-botanical",
};

interface ProjectCardProps {
  project: Project;
  index?: number;
  variant?: "carousel" | "grid";
}

export function ProjectCard({
  project,
  index = 0,
  variant = "grid",
}: ProjectCardProps) {
  const reducedMotion = useReducedMotion();
  const patternClass = PATTERN_CLASSES[project.visual.pattern];

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: reducedMotion ? 0 : index * 0.08,
        ease: EASE_CINEMATIC,
      }}
      className={
        variant === "carousel"
          ? "w-[82vw] max-w-[360px] shrink-0 snap-start sm:w-[340px] lg:w-[360px]"
          : "w-full"
      }
    >
      <Link
        href={getProjectDetailRoute(project.slug)}
        className="card-depth group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-md border border-white/10 bg-[#141414] p-6 focus-visible:outline-none"
      >
        {/* Custom CSS-generated abstract background */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 opacity-80 transition-opacity duration-300 group-hover:opacity-100 ${patternClass}`}
          style={{
            backgroundColor: project.visual.secondaryHex,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
          style={{ backgroundColor: project.visual.accentHex }}
        />

        {/* Top Row: Badge + Index */}
        <div className="relative z-10 flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5E5E5]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.visual.accentHex }}
            />
            {project.category}
          </span>
          <span className="font-display text-3xl leading-none text-white/25 transition-colors duration-300 group-hover:text-white/50">
            {project.number}
          </span>
        </div>

        {/* Bottom Content */}
        <div className="relative z-10 mt-10 space-y-2.5">
          <h3 className="text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-white">
            {project.title}
          </h3>
          <p className="text-xs font-medium uppercase tracking-wider text-[#E50914]">
            {project.subtitle}
          </p>
          <p className="line-clamp-3 text-sm text-[#B3B3B3] leading-relaxed">
            {project.overview}
          </p>

          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <span className="text-xs text-[#8C8C8C]">
              {project.features.length} key capabilities
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-white transition-transform duration-300 group-hover:translate-x-0.5">
              <span>Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E50914]" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
