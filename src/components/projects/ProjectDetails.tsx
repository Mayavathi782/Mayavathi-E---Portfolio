"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github, Layers } from "lucide-react";
import type { Project } from "@/types";
import { ROUTES, getProjectDetailRoute } from "@/lib/navigation";
import { EASE_CINEMATIC, STAGGER_CONTAINER, STAGGER_ITEM } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PATTERN_CLASSES: Record<Project["visual"]["pattern"], string> = {
  grid: "pattern-grid",
  radar: "pattern-radar",
  horizon: "pattern-horizon",
  botanical: "pattern-botanical",
};

interface ProjectDetailsProps {
  project: Project;
  previousProject?: Project;
  nextProject?: Project;
}

export function ProjectDetails({
  project,
  previousProject,
  nextProject,
}: ProjectDetailsProps) {
  const reducedMotion = useReducedMotion();
  const patternClass = PATTERN_CLASSES[project.visual.pattern];

  return (
    <main className="min-h-[100dvh] bg-[#090909] pb-20 pt-24">
      {/* Cinematic Project Banner */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 opacity-75 ${patternClass}`}
          style={{ backgroundColor: project.visual.secondaryHex }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/80 to-[#090909]/40"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-8 lg:px-12">
          <Link
            href={ROUTES.PROJECTS}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B3B3B3] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 text-[#E50914]" />
            <span>Back to Project Library</span>
          </Link>

          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
            className="mt-8 space-y-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: project.visual.accentHex }}
                />
                {project.visual.genreBadge}
              </span>
              <span className="text-xs font-medium uppercase tracking-widest text-[#B3B3B3]">
                {project.category}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl tracking-wide text-white leading-[0.98]">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-[#E50914]">
              {project.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Content Body */}
      <div className="mx-auto mt-12 max-w-5xl space-y-12 px-4 sm:px-8 lg:px-12">
        {/* Overview */}
        <motion.section
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: reducedMotion ? 0 : 0.1, ease: EASE_CINEMATIC }}
          className="rounded-md border border-white/10 bg-[#141414] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5">
            <Layers className="h-4 w-4 text-[#E50914]" />
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B3B3B3]">
              Project Overview
            </h2>
          </div>
          <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
            {project.overview}
          </p>
        </motion.section>

        {/* Problem Statement & Proposed Solution (rendered only when verified data exists) */}
        {project.problemStatement || project.proposedSolution ? (
          <section className="grid gap-6 md:grid-cols-2">
            {project.problemStatement ? (
              <div className="rounded-md border border-white/10 bg-[#141414] p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                  Problem Statement
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>
            ) : null}
            {project.proposedSolution ? (
              <div className="rounded-md border border-white/10 bg-[#141414] p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                  Proposed Solution
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
                  {project.proposedSolution}
                </p>
              </div>
            ) : null}
          </section>
        ) : null}

        {/* Key Features */}
        <section className="space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-4 w-1 rounded-full bg-[#E50914]" aria-hidden="true" />
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Key Features & Capabilities
            </h2>
          </div>

          <motion.ul
            variants={reducedMotion ? undefined : STAGGER_CONTAINER}
            initial={reducedMotion ? undefined : "hidden"}
            animate={reducedMotion ? undefined : "visible"}
            className="grid gap-3.5 sm:grid-cols-2"
          >
            {project.features.map((feature, index) => (
              <motion.li
                key={feature}
                variants={reducedMotion ? undefined : STAGGER_ITEM}
                className="flex items-start gap-3.5 rounded-md border border-white/10 bg-[#141414] p-4 transition-colors hover:border-white/25"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: project.visual.accentHex }}
                />
                <div>
                  <span className="block font-mono-tech text-[11px] text-[#7A7A7A]">
                    CAPABILITY 0{index + 1}
                  </span>
                  <span className="mt-0.5 block text-sm sm:text-base font-medium text-white">
                    {feature}
                  </span>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </section>

        {/* Verified Technologies & Contribution (rendered only when populated) */}
        {project.technologies && project.technologies.length > 0 ? (
          <section className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B3B3B3]">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-white/15 bg-[#141414] px-3.5 py-1.5 font-mono-tech text-xs text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        {project.contribution ? (
          <section className="rounded-md border border-white/10 bg-[#141414] p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B3B3B3]">
              My Contribution
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
              {project.contribution}
            </p>
          </section>
        ) : null}

        {/* Verified External Links (rendered only when real URLs exist) */}
        {project.githubUrl || project.liveUrl ? (
          <section className="flex flex-wrap gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/20 bg-[#141414] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-[#1f1f1f]"
              >
                <Github className="h-4 w-4" />
                <span>View Repository</span>
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#E50914] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#f40612]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Live Demo</span>
              </a>
            ) : null}
          </section>
        ) : null}

        {/* Sequential Project Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
        >
          {previousProject ? (
            <Link
              href={getProjectDetailRoute(previousProject.slug)}
              className="group flex flex-col justify-between rounded-md border border-white/10 bg-[#141414] p-5 transition-colors hover:border-white/30"
            >
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#8C8C8C]">
                <ArrowLeft className="h-3.5 w-3.5 text-[#E50914] transition-transform group-hover:-translate-x-1" />
                Previous Project
              </span>
              <span className="mt-2 text-base font-semibold text-white">
                {previousProject.number}. {previousProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={getProjectDetailRoute(nextProject.slug)}
              className="group flex flex-col items-end justify-between rounded-md border border-white/10 bg-[#141414] p-5 text-right transition-colors hover:border-white/30"
            >
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#8C8C8C]">
                Next Project
                <ArrowRight className="h-3.5 w-3.5 text-[#E50914] transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-2 text-base font-semibold text-white">
                {nextProject.number}. {nextProject.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </div>
    </main>
  );
}
