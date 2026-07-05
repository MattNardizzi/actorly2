"use client";

import { useRef, useEffect, createElement, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Reveal primitives driven by GSAP ScrollTrigger (not IntersectionObserver).
 *
 * ScrollTrigger is wired to Lenis in SmoothScroll (lenis.on('scroll',
 * ScrollTrigger.update)), so it fires on every scroll frame — including
 * programmatic scrollTo — which makes reveals reliable with inertia scrolling
 * and testable in headless previews. Reduced-motion shows everything at once.
 */

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const START = "top 86%";
const prefersReduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduce()) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    gsap.set(el, { opacity: 0, y });
    const st = ScrollTrigger.create({
      trigger: el,
      start: START,
      once: true,
      onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay }),
    });
    return () => st.kill();
  }, [delay, y]);

  return createElement(as, { ref, className, style: { opacity: 0 } }, children);
}

/** Masked line reveal — each line rises from a clipped baseline, staggered. */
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = el.querySelectorAll<HTMLElement>(".ml-line");
    if (prefersReduce()) {
      gsap.set(spans, { yPercent: 0 });
      return;
    }
    gsap.set(spans, { yPercent: 118 });
    const st = ScrollTrigger.create({
      trigger: el,
      start: START,
      once: true,
      onEnter: () =>
        gsap.to(spans, { yPercent: 0, duration: 1.05, ease: "power4.out", stagger, delay }),
    });
    return () => st.kill();
  }, [delay, stagger, lines.length]);

  return (
    <span ref={ref} className={`block ${className ?? ""}`}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <span className={`ml-line block ${lineClassName ?? ""}`} style={{ display: "block", transform: "translateY(118%)" }}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * A staggered reveal container. Its DIRECT children animate up in sequence when
 * the container scrolls into view. Children are plain elements (no framer
 * variants needed).
 */
export function RevealStagger({
  children,
  className,
  stagger = 0.06,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const kids = el.children;
    if (prefersReduce()) {
      gsap.set(kids, { opacity: 1, y: 0 });
      return;
    }
    gsap.set(kids, { opacity: 0, y });
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 84%",
      once: true,
      onEnter: () => gsap.to(kids, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out", stagger }),
    });
    return () => st.kill();
  }, [stagger, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
