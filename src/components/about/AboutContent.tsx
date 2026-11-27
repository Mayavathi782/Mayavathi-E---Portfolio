"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, Compass, GraduationCap, Briefcase } from "lucide-react";
import { profileData } from "@/data/profile";
import { educationHistory } from "@/data/education";
import { ROUTES } from "@/lib/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";

export function AboutContent() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-portrait-frame", {
        clipPath: "inset(0% 0% 100% 0%)",
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "clipPath",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const college = educationHistory[0];

  return (
    <main
      ref={containerRef}
      className="min-h-[100dvh] bg-[#090909] px-4 pb-20 pt-28 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-6xl space-y-16">
        <SectionHeader
          eyebrow="About Me · My Story"
          title="Building With Purpose"
          description={profileData.tagline}
        />

        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          {/* Portrait with masked reveal */}
          <div className="about-portrait-frame relative mx-auto w-full max-w-[340px] overflow-hidden rounded-md border border-white/15 bg-black">
            <div className="relative aspect-[9/16] w-full">
              <Image
                src={profileData.assets.portraitImage}
                alt={`${profileData.fullName} portrait`}
                fill
                sizes="(max-width: 1024px) 340px, 380px"
                className="object-contain object-top bg-black"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090909] to-transparent"
              />
            </div>
            <div className="border-t border-white/10 bg-[#141414] px-5 py-4">
              <p className="text-sm font-semibold text-white">
                {profileData.fullName}
              </p>
              <p className="text-xs text-[#B3B3B3]">
                {profileData.headlineRole} · {profileData.contact.location}
              </p>
            </div>
          </div>

          {/* Story & Interests */}
          <div className="space-y-8">
            <Reveal className="space-y-4 rounded-md border border-white/10 bg-[#141414] p-6 sm:p-8">
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
                My Story
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#D4D4D4] leading-relaxed">
                {profileData.aboutStory.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <Compass className="h-4 w-4 text-[#E50914]" />
                <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B3B3B3]">
                  My Interests & Direction
                </h2>
              </div>

              <StaggerGroup className="grid gap-3 sm:grid-cols-2">
                {profileData.aboutInterests.map((interest) => (
                  <StaggerItem key={interest}>
                    <div className="rounded-md border border-white/10 bg-[#141414] px-5 py-4 text-sm font-medium text-white transition-colors hover:border-white/25">
                      {interest}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            {/* Academic & Internship Snapshot */}
            <Reveal
              delay={0.1}
              className="grid gap-4 sm:grid-cols-2"
            >
              <Link
                href={ROUTES.EDUCATION}
                className="card-depth group rounded-md border border-white/10 bg-[#141414] p-5"
              >
                <div className="flex items-center justify-between">
                  <GraduationCap className="h-5 w-5 text-[#E50914]" />
                  <ArrowRight className="h-4 w-4 text-[#8C8C8C] transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </div>
                <p className="mt-3 text-sm font-semibold text-white">
                  {college.institution}
                </p>
                <p className="mt-1 text-xs text-[#B3B3B3]">
                  {college.program} ({college.period})
                </p>
              </Link>

              <Link
                href={ROUTES.EXPERIENCE}
                className="card-depth group rounded-md border border-white/10 bg-[#141414] p-5"
              >
                <div className="flex items-center justify-between">
                  <Briefcase className="h-5 w-5 text-[#E50914]" />
                  <ArrowRight className="h-4 w-4 text-[#8C8C8C] transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </div>
                <p className="mt-3 text-sm font-semibold text-white">
                  Internship Experience
                </p>
                <p className="mt-1 text-xs text-[#B3B3B3]">
                  Full-Stack & Web Development Internships
                </p>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </main>
  );
}
