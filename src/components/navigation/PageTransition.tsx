"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { getPageVariants, resolveRouteTransition } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { usePreviousPathname } from "@/components/animations/AnimationProvider";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const previousPathname = usePreviousPathname();
  const reducedMotion = useReducedMotion();

  const transitionKind = resolveRouteTransition(previousPathname, pathname);
  const variants = getPageVariants(transitionKind, reducedMotion);

  return (
    <motion.div
      key={pathname}
      variants={variants}
      initial="initial"
      animate="animate"
      className="min-h-[100dvh]"
    >
      {children}
    </motion.div>
  );
}
