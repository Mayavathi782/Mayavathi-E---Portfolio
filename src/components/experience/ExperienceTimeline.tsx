"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Briefcase, Calendar, Globe, ArrowRight } from "lucide-react";
import { experiences } from "@/data/experience";
import { ROUTES } from "@/lib/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";

export function ExperienceTimeline() {
  const reducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !timelineRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".exp-line", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 0.75,
      }).from(
        ".exp-card",
        {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.14,
          clearProps: "transform",
        },
        "-=0.45"
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <main className="min-h-[100dvh] bg-[#090909] px-4 pb-20 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl space-y-14">
        <SectionHeader
          eyebrow="Experience · Professional Journey"
          title="Internship History"
          description="Practical industry exposure building full-stack and web applications."
        />

        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="exp-line absolute bottom-2 left-2 top-2 w-0.5 bg-gradient-to-b from-[#E50914] via-white/25 to-transparent sm:left-3.5"
          />

          <div className="space-y-8">
            {experiences.map((item) => (
              <article
                key={item.id}
                className="exp-card card-depth relative rounded-md border border-white/10 bg-[#141414] p-6 sm:p-8"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#E50914] bg-[#090909] sm:-left-[31px]"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#E50914]">
                    {item.orderLabel}
                  </span>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#B3B3B3]">
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#090909] px-3 py-1">
                      <Calendar className="h-3.5 w-3.5 text-[#E50914]" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#090909] px-3 py-1">
                      <Globe className="h-3.5 w-3.5 text-[#E50914]" />
                      {item.mode}
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5">
                  <h2 className="text-xl sm:text-2xl font-semibold text-white">
                    {item.company}
                  </h2>
                  <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#D4D4D4]">
                    <Briefcase className="h-4 w-4 text-[#E50914]" />
                    <span>{item.role}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <Reveal className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-white/10 bg-[#141414] p-6">
          <div>
            <p className="text-sm font-semibold text-white">
              Academic Foundation
            </p>
            <p className="text-xs sm:text-sm text-[#8C8C8C]">
              Explore Maya&apos;s undergraduate B.Tech IT and schooling credentials.
            </p>
          </div>
          <Link
            href={ROUTES.EDUCATION}
            className="inline-flex items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-white/85"
          >
            <span>View Education</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
