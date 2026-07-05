"use client";

import { useRef, useEffect, createElement, type ReactNode } from "react";

/**
 * Reveal primitives — pure CSS transitions toggled by a class, triggered by a
 * manual in-view check. No IntersectionObserver (unreliable in headless/SSR
 * races) and no JS animation ticker (GSAP tweens don't tick reliably here) —
 * just getBoundingClientRect + scroll/resize listeners + a few settle retries.
 * The hidden state lives in CSS classes, so nothing ever gets stuck hidden and
 * reduced-motion shows everything instantly.
 */

type Lenisish = { on?: (e: string, cb: () => void) => void; off?: (e: string, cb: () => void) => void };

/** Watch `el`; when it scrolls into view, call `reveal()` once. Returns teardown. */
export function armReveal(el: HTMLElement, threshold: number, reveal: () => void) {
  let done = false;
  const inView = () => {
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight * threshold && r.bottom > -40;
  };
  const tryPlay = () => {
    if (done) return;
    if (inView()) {
      done = true;
      reveal();
      teardown();
    }
  };
  const lenis = (window as unknown as { __lenis?: Lenisish }).__lenis;
  window.addEventListener("scroll", tryPlay, { passive: true });
  window.addEventListener("resize", tryPlay, { passive: true });
  lenis?.on?.("scroll", tryPlay);
  const timers = [setTimeout(tryPlay, 60), setTimeout(tryPlay, 300), setTimeout(tryPlay, 1000)];
  function teardown() {
    window.removeEventListener("scroll", tryPlay);
    window.removeEventListener("resize", tryPlay);
    lenis?.off?.("scroll", tryPlay);
    timers.forEach(clearTimeout);
  }
  tryPlay();
  return teardown;
}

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
    el.style.setProperty("--rv-y", `${y}px`);
    if (delay) el.style.setProperty("--rv-delay", `${delay}s`);
    return armReveal(el, 0.92, () => el.classList.add("rv-in"));
  }, [delay, y]);
  return createElement(as, { ref, className: `rv-init ${className ?? ""}` }, children);
}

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
    return armReveal(el, 0.95, () => {
      el.querySelectorAll<HTMLElement>(".rvline").forEach((l) => l.classList.add("rvline-in"));
    });
  }, [lines.length]);

  return (
    <span ref={ref} className={`block ${className ?? ""}`}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <span
            className={`rvline block ${lineClassName ?? ""}`}
            style={{ ["--rvline-delay" as string]: `${delay + i * stagger}s` }}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

export function RevealStagger({
  children,
  className,
  stagger = 0.06,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    Array.from(el.children).forEach((k, i) => {
      (k as HTMLElement).style.transitionDelay = `${i * stagger}s`;
    });
    return armReveal(el, 0.9, () => el.classList.add("rv-in"));
  }, [stagger]);

  return (
    <div ref={ref} className={`rv-stagger ${className ?? ""}`}>
      {children}
    </div>
  );
}
