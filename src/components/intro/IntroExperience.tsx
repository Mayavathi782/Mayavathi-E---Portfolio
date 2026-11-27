"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { Play, ArrowRight, Volume2, VolumeX } from "lucide-react";
import { profileData } from "@/data/profile";
import { ROUTES } from "@/lib/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIntroState } from "@/hooks/useIntroState";
import { MayaLogo } from "@/components/common/MayaLogo";
import { IntroVideo } from "./IntroVideo";
import { SoundControl } from "./SoundControl";

type IntroStage = "gate" | "playing" | "fading" | "fallback";

export function IntroExperience() {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const { markIntroCompleted } = useIntroState();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const transitionStartedRef = useRef(false);

  const [stage, setStage] = useState<IntroStage>("gate");
  const [muted, setMuted] = useState<boolean>(false);

  const navigateToProfiles = useCallback(() => {
    if (transitionStartedRef.current) return;
    transitionStartedRef.current = true;
    markIntroCompleted();

    const videoEl = videoRef.current;
    if (videoEl && !videoEl.paused) {
      videoEl.pause();
    }

    if (reducedMotion || !stageRef.current) {
      router.push(ROUTES.PROFILES);
      return;
    }

    setStage("fading");
    const tween = gsap.to(stageRef.current, {
      opacity: 0,
      duration: 0.55,
      ease: "power2.inOut",
      onComplete: () => {
        router.push(ROUTES.PROFILES);
      },
    });

    // Safety fallback in case GSAP callback is interrupted
    const safetyTimer = window.setTimeout(() => {
      tween.kill();
      router.push(ROUTES.PROFILES);
    }, 850);

    return () => {
      window.clearTimeout(safetyTimer);
      tween.kill();
    };
  }, [markIntroCompleted, reducedMotion, router]);

  const startPlayback = useCallback(async (withSound: boolean) => {
    const videoEl = videoRef.current;
    setMuted(!withSound);
    setStage("playing");

    if (!videoEl) {
      setStage("fallback");
      return;
    }

    try {
      videoEl.muted = !withSound;
      videoEl.currentTime = 0;
      await videoEl.play();
    } catch {
      // Browser blocked playback with sound; try muted playback before falling back
      try {
        videoEl.muted = true;
        setMuted(true);
        await videoEl.play();
      } catch {
        setStage("fallback");
      }
    }
  }, []);

  // Attempt automatic playback on mount only if reduced motion is off;
  // if browser blocks unmuted autoplay, remain cleanly at the Enter Experience gate.
  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    let cancelled = false;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const tryAutoplay = async () => {
      try {
        videoEl.muted = false;
        await videoEl.play();
        if (!cancelled) {
          setMuted(false);
          setStage("playing");
        }
      } catch {
        // Respect browser autoplay restriction: show Enter Experience interaction
        if (!cancelled) {
          setStage("gate");
        }
      }
    };

    const timer = window.setTimeout(() => {
      void tryAutoplay();
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reducedMotion]);

  // Clean up video & GSAP resources on unmount
  useEffect(() => {
    const videoEl = videoRef.current;
    const container = stageRef.current;
    return () => {
      if (videoEl && !videoEl.paused) {
        videoEl.pause();
      }
      if (container) {
        gsap.killTweensOf(container);
      }
    };
  }, []);

  const handleToggleSound = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  }, []);

  return (
    <main
      ref={stageRef}
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-black text-white"
    >
      {/* Video layer kept mounted with preload="metadata" to preserve original timing and audio */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          stage === "playing" || stage === "fading" ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <IntroVideo
          videoRef={videoRef}
          src={profileData.assets.introVideo}
          muted={muted}
          onEnded={navigateToProfiles}
          onError={() => setStage("fallback")}
        />
      </div>

      {/* Top Controls during active playback */}
      {stage === "playing" ? (
        <div className="fixed inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-10">
          <SoundControl muted={muted} onToggle={handleToggleSound} />
          <button
            type="button"
            onClick={navigateToProfiles}
            className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-black/75 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}

      {/* Enter Experience Gate (when audio requires user interaction or reduced motion is preferred) */}
      {stage === "gate" ? (
        <section
          aria-label="Enter MAYA Portfolio Experience"
          className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-6 text-center"
        >
          <div className="mb-6">
            <MayaLogo size="lg" withWordmark />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E50914]">
            Cinematic Developer Portfolio
          </p>

          <h1 className="mt-3 font-display text-5xl sm:text-6xl tracking-wider text-white">
            {profileData.fullName}
          </h1>

          <p className="mt-3 max-w-md text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
            {reducedMotion
              ? "Reduced motion preference detected. You can enter the portfolio directly or play the intro."
              : "Enable audio for the original cinematic opening, or enter silently."}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => void startPlayback(true)}
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#E50914] px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#f40612]"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Enter Experience</span>
              <Volume2 className="h-4 w-4 opacity-90" />
            </button>

            <button
              type="button"
              onClick={() => void startPlayback(false)}
              className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-[#141414] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-[#1f1f1f]"
            >
              <VolumeX className="h-4 w-4 text-[#B3B3B3]" />
              <span>Play Muted</span>
            </button>
          </div>

          <button
            type="button"
            onClick={navigateToProfiles}
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#B3B3B3] transition-colors hover:text-white"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </section>
      ) : null}

      {/* Graceful fallback if video fails to load/play */}
      {stage === "fallback" ? (
        <section className="relative z-10 mx-auto flex max-w-md flex-col items-center px-6 text-center">
          <MayaLogo size="lg" withWordmark />
          <p className="mt-5 text-sm text-[#B3B3B3]">
            Continue directly to profile selection.
          </p>
          <button
            type="button"
            onClick={navigateToProfiles}
            className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#E50914] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#f40612]"
          >
            <span>Continue to Profiles</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      ) : null}
    </main>
  );
}
