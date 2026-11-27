"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { STAGGER_CONTAINER, STAGGER_ITEM } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface StaggerProps {
  children: ReactNode;
  className?: string;
}

export function StaggerGroup({ children, className }: StaggerProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={STAGGER_CONTAINER}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: StaggerProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={STAGGER_ITEM} className={className}>
      {children}
    </motion.div>
  );
}
