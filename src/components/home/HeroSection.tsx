"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { Play, Download, Mail, MapPin, Linkedin, Github } from "lucide-react";
import { profileData } from "@/data/profile";
import { ROUTES } from "@/lib/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MayaLogo } from "@/components/common/MayaLogo";

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        clearProps: "transform",
      }).from(
        ".hero-portrait",
        {
          opacity: 0,
          scale: 0.96,
          duration: 0.75,
          clearProps: "transform",
        },
        "-=0.45"
      );
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={heroRef}
      aria-label="Featured developer introduction"
      className="relative flex min-h-[84dvh] items-center overflow-hidden border-b border-white/10 bg-[#090909] pt-24 pb-14"
    >
      {/* Subtle architectural dark red radial glow on left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[#E50914]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:px-12">
        {/* Left: Netflix Billboard Typography & CTAs */}
        <div className="space-y-6">
          <div className="hero-stagger flex items-center gap-3">
            <MayaLogo size="sm" />
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B3B3B3]">
              Developer Original
            </span>
          </div>

          <div className="hero-stagger space-y-2">
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-wide text-white leading-[0.94]">
              {profileData.fullName}
            </h1>
            <p className="text-lg sm:text-2xl font-semibold text-white">
              {profileData.headlineRole}{" "}
              <span className="text-[#E50914] px-1">|</span>{" "}
              <span className="text-[#B3B3B3] font-medium">
                {profileData.academicRole}
              </span>
            </p>
          </div>

          <p className="hero-stagger text-sm sm:text-base font-medium text-white/90">
            {profileData.tagline}
          </p>

          <div className="hero-stagger space-y-2.5 max-w-2xl text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
            {profileData.homeIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Metadata / Interests Row */}
          <div className="hero-stagger flex flex-wrap items-center gap-2.5 pt-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8C8C8C]">
              Currently interested in:
            </span>
            {profileData.currentInterests.map((interest) => (
              <span
                key={interest}
                className="rounded-sm border border-white/15 bg-[#141414] px-3 py-1 text-xs font-medium text-white"
              >
                {interest}
              </span>
            ))}
            <span className="inline-flex items-center gap-1 text-xs text-[#8C8C8C] sm:ml-2">
              <MapPin className="h-3.5 w-3.5 text-[#E50914]" />
              {profileData.contact.location}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href={ROUTES.PROJECTS}
              className="inline-flex items-center gap-2.5 rounded-sm bg-white px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-white/85"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Explore My Work</span>
            </Link>

            <a
              href={profileData.assets.resumePdf}
              download="Mayavathi-E-Resume.pdf"
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#232323] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2f2f2f]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <Link
              href={ROUTES.CONTACT}
              className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-transparent px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-[#E50914]" />
              <span>Let&apos;s Connect</span>
            </Link>

            {profileData.contact.linkedinUrl ? (
              <a
                href={profileData.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mayavathi E. LinkedIn Profile"
                title="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-[#141414] text-white transition-colors hover:border-[#E50914] hover:text-[#E50914]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : null}

            {profileData.contact.githubUrl ? (
              <a
                href={profileData.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mayavathi E. GitHub Profile"
                title="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-[#141414] text-white transition-colors hover:border-[#E50914] hover:text-[#E50914]"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>

        {/* Right: Supplied Animated Portrait of Maya */}
        <div className="hero-portrait flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[350px] overflow-hidden rounded-md border border-white/15 bg-black">
            <div className="relative aspect-[9/16] w-full">
              <Image
                src={profileData.assets.portraitImage}
                alt={`${profileData.fullName} — ${profileData.headlineRole}`}
                fill
                priority
                sizes="(max-width: 768px) 280px, 350px"
                className="object-contain object-top bg-black"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090909] via-[#090909]/50 to-transparent"
              />
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-white/10 bg-[#121212] px-4 py-3">
              <div>
                <p className="text-xs font-semibold text-white">
                  {profileData.profileName} · {profileData.profileRole}
                </p>
                <p className="text-[11px] text-[#8C8C8C]">
                  B.Tech IT (2024–2028)
                </p>
              </div>
              <span className="h-2 w-2 rounded-full bg-[#E50914]" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
