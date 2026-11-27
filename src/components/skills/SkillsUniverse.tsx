"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Code2 } from "lucide-react";
import { skillCategories, skillDomain } from "@/data/skills";
import { EASE_CINEMATIC, STAGGER_CONTAINER, STAGGER_ITEM } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "@/components/common/SectionHeader";

export function SkillsUniverse() {
  const reducedMotion = useReducedMotion();
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const visibleCategories =
    activeCategoryId === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategoryId);

  return (
    <main className="min-h-[100dvh] bg-[#090909] px-4 pb-20 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow={`Technical Skills · ${skillDomain}`}
            title="Technology Collection"
            description="Languages, frameworks, databases, build tooling, and collaborative skills developed through academic projects and internships."
          />

          <div className="inline-flex items-center gap-2 self-start rounded-sm border border-white/15 bg-[#141414] px-3.5 py-2 text-xs font-medium text-[#B3B3B3]">
            <Code2 className="h-4 w-4 text-[#E50914]" />
            <span>Domain: {skillDomain}</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="flex flex-wrap gap-2 border-b border-white/10 pb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategoryId === "all"}
            onClick={() => setActiveCategoryId("all")}
            className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeCategoryId === "all"
                ? "bg-[#E50914] text-white"
                : "border border-white/15 bg-[#141414] text-[#B3B3B3] hover:border-white/35 hover:text-white"
            }`}
          >
            All Categories
          </button>

          {skillCategories.map((category) => {
            const active = activeCategoryId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategoryId(category.id)}
                className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-[#E50914] text-white"
                    : "border border-white/15 bg-[#141414] text-[#B3B3B3] hover:border-white/35 hover:text-white"
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Category Grid with Crossfade Switching */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategoryId}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.28, ease: EASE_CINEMATIC }}
            className="grid gap-6 md:grid-cols-2"
          >
            {visibleCategories.map((category) => (
              <section
                key={category.id}
                aria-label={category.name}
                className="card-depth rounded-md border border-white/10 bg-[#141414] p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      {category.name}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-[#8C8C8C]">
                      {category.description}
                    </p>
                  </div>
                  <span className="font-mono-tech text-xs text-[#E50914]">
                    {category.skills.length}
                  </span>
                </div>

                <motion.ul
                  variants={reducedMotion ? undefined : STAGGER_CONTAINER}
                  initial={reducedMotion ? undefined : "hidden"}
                  animate={reducedMotion ? undefined : "visible"}
                  className="mt-5 flex flex-wrap gap-2.5"
                >
                  {category.skills.map((skill) => (
                    <motion.li
                      key={skill}
                      variants={reducedMotion ? undefined : STAGGER_ITEM}
                      className="rounded-sm border border-white/15 bg-[#090909] px-3.5 py-2 text-xs sm:text-sm font-medium text-white transition-colors hover:border-[#E50914]/70"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </motion.ul>
              </section>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
