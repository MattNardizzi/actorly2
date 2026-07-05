"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { EASE } from "@/lib/motion";

/**
 * Reveal primitives driven by the `useInView` hook rather than `whileInView`.
 *
 * `whileInView` sets up its IntersectionObserver during render, which can miss
 * the initial observation for elements already on-screen at hydration (a known
 * framer-motion SSR race) — leaving above-the-fold headings stuck in their
 * hidden state. `useInView` creates the observer in an effect after mount, so
 * it reliably reports elements that are already visible.
 */

const VIEWPORT = { once: true, amount: 0.2 } as const;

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
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, VIEWPORT);
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.9, ease: EASE.film, delay }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Masked line reveal — each line rises from a clipped baseline once its wrapper
 * enters view. Pass an array of lines; they stagger in order.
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
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, VIEWPORT);
  return (
    <span ref={ref} className={`block ${className ?? ""}`}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            initial={{ y: "118%" }}
            animate={inView ? { y: "0%" } : { y: "118%" }}
            transition={{ duration: 1.05, ease: EASE.film, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
