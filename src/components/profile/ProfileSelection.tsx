"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { profileData } from "@/data/profile";
import { ROUTES } from "@/lib/navigation";
import { EASE_CINEMATIC } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIntroState } from "@/hooks/useIntroState";
import { MayaLogo } from "@/components/common/MayaLogo";

export function ProfileSelection() {
  const reducedMotion = useReducedMotion();
  const { resetIntro } = useIntroState();

  return (
    <main className="relative flex min-h-[100dvh] flex-col justify-between bg-[#090909] px-6 py-8 sm:px-12">
      {/* Subtle Top Bar */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link
          href={ROUTES.HOME}
          aria-label="Go to portfolio home"
          className="inline-flex items-center"
        >
          <MayaLogo size="md" withWordmark />
        </Link>
        <Link
          href={ROUTES.INTRO}
          onClick={() => resetIntro()}
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#B3B3B3] transition-colors hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Replay Intro</span>
        </Link>
      </header>

      {/* Center Profile Selection */}
      <motion.section
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
        className="mx-auto flex w-full max-w-xl flex-col items-center py-12 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E50914]">
          Portfolio Access
        </p>
        <h1 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-white">
          Who&apos;s exploring?
        </h1>

        <div className="mt-10">
          <Link
            href={ROUTES.HOME}
            className="group flex flex-col items-center rounded-md p-3 focus-visible:outline-none"
          >
            <div className="relative h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-md border-2 border-white/15 bg-black transition-all duration-300 group-hover:scale-[1.03] group-hover:border-white group-focus-visible:border-[#E50914]">
              <Image
                src={profileData.assets.portraitImage}
                alt={`${profileData.fullName} — ${profileData.profileRole}`}
                fill
                priority
                sizes="(max-width: 640px) 176px, 208px"
                className="object-cover object-[center_6%] transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/75 to-transparent"
              />
            </div>

            <span className="mt-5 text-xl sm:text-2xl font-semibold text-white transition-colors group-hover:text-white">
              {profileData.profileName}
            </span>
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#B3B3B3] transition-colors group-hover:text-[#E50914]">
              <span>{profileData.profileRole}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>

        <p className="mt-6 max-w-md text-sm text-[#8C8C8C] leading-relaxed">
          {profileData.profileTagline}
        </p>
      </motion.section>

      <footer className="mx-auto w-full max-w-6xl text-center text-xs text-[#7A7A7A]">
        <span>{profileData.fullName}</span>
        <span className="mx-2">·</span>
        <span>{profileData.headlineRole}</span>
      </footer>
    </main>
  );
}
