"use client";

import type { ReactNode } from "react";

import { m } from "motion/react";

import {
  EASE_EDITORIAL,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_CONFIG,
} from "@/lib/motion";

export interface MotionPrimitiveProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollReveal({
  children,
  className,
  delay,
}: MotionPrimitiveProps) {
  return (
    <m.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      transition={
        delay !== undefined
          ? { duration: 0.45, ease: EASE_EDITORIAL, delay }
          : undefined
      }
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerGroup({
  children,
  className,
  delay,
}: MotionPrimitiveProps) {
  return (
    <m.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      transition={
        delay !== undefined
          ? { staggerChildren: 0.07, delayChildren: delay }
          : undefined
      }
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
  delay,
}: MotionPrimitiveProps) {
  return (
    <m.div
      variants={staggerItemVariants}
      transition={
        delay !== undefined
          ? { duration: 0.4, ease: EASE_EDITORIAL, delay }
          : undefined
      }
      className={className}
    >
      {children}
    </m.div>
  );
}
