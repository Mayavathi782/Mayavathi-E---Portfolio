import type { Transition, Variants } from "motion/react";

export const EASE_CINEMATIC: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const GSAP_EASE = "power3.out";

export const DURATION = {
  fast: 0.24,
  base: 0.42,
  cinematic: 0.68,
} as const;

export const TRANSITION_CINEMATIC: Transition = {
  duration: DURATION.base,
  ease: EASE_CINEMATIC,
};

export type RouteTransitionKind =
  | "crossfade"
  | "horizontal"
  | "vertical"
  | "expand"
  | "reverseExpand"
  | "softFade";

export function resolveRouteTransition(
  prevPath: string | null,
  nextPath: string
): RouteTransitionKind {
  if (nextPath === "/contact") return "softFade";
  if (prevPath === "/projects" && nextPath.startsWith("/projects/")) return "expand";
  if (prevPath?.startsWith("/projects/") && nextPath === "/projects") return "reverseExpand";
  if (nextPath.startsWith("/projects")) return "horizontal";
  if (
    (prevPath === "/experience" && nextPath === "/education") ||
    (prevPath === "/education" && nextPath === "/experience")
  ) {
    return "vertical";
  }
  return "crossfade";
}

export function getPageVariants(
  kind: RouteTransitionKind,
  reducedMotion: boolean
): Variants {
  if (reducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.15 } },
      exit: { opacity: 0, transition: { duration: 0.1 } },
    };
  }

  switch (kind) {
    case "horizontal":
      return {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0, transition: TRANSITION_CINEMATIC },
        exit: { opacity: 0, x: -16, transition: { duration: DURATION.fast, ease: EASE_CINEMATIC } },
      };
    case "vertical":
      return {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0, transition: TRANSITION_CINEMATIC },
        exit: { opacity: 0, y: -16, transition: { duration: DURATION.fast, ease: EASE_CINEMATIC } },
      };
    case "expand":
      return {
        initial: { opacity: 0, scale: 0.975 },
        animate: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE_CINEMATIC } },
        exit: { opacity: 0, scale: 1.01, transition: { duration: DURATION.fast, ease: EASE_CINEMATIC } },
      };
    case "reverseExpand":
      return {
        initial: { opacity: 0, scale: 1.02 },
        animate: { opacity: 1, scale: 1, transition: TRANSITION_CINEMATIC },
        exit: { opacity: 0, scale: 0.98, transition: { duration: DURATION.fast, ease: EASE_CINEMATIC } },
      };
    case "softFade":
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.5, ease: EASE_CINEMATIC } },
        exit: { opacity: 0, transition: { duration: DURATION.fast, ease: EASE_CINEMATIC } },
      };
    case "crossfade":
    default:
      return {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0, transition: TRANSITION_CINEMATIC },
        exit: { opacity: 0, y: -8, transition: { duration: DURATION.fast, ease: EASE_CINEMATIC } },
      };
  }
}

export const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const STAGGER_ITEM: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_CINEMATIC },
  },
};
