"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE, inView } from "@/lib/motion";

/** Fade + lift a block into view once, on scroll. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 34,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "span";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.9, ease: EASE.film, delay }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Masked line reveal — text rises from a clipped baseline.
 * Pass an array of lines; each gets its own overflow-clip mask and stagger.
 */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            initial={{ y: "118%" }}
            whileInView={{ y: "0%" }}
            viewport={inView}
            transition={{ duration: 1.05, ease: EASE.film, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
