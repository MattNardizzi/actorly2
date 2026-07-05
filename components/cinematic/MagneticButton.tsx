"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * A button/link that leans toward the cursor (magnetic) with a spring return.
 * The signature interactive gesture — restrained, precise, never bouncy.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  className,
  variant = "solid",
  strength = 0.35,
  framed = false,
  frameTone = "ink",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "solid" | "outline" | "ghost";
  strength?: number;
  /** draw viewfinder brackets + a REC / TAKE mark in on hover — calling action on the shot */
  framed?: boolean;
  frameTone?: "ink" | "paper";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const styles = cn(
    "relative inline-flex items-center justify-center gap-2 select-none",
    "rounded-[var(--radius)] px-6 py-3 text-[0.9rem] font-medium tracking-tight",
    "transition-colors duration-500",
    variant === "solid" && "bg-ink text-paper hover:bg-signal",
    variant === "outline" &&
      "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
    variant === "ghost" && "text-ink hover:text-signal",
    className,
  );

  const inner = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>;

  const brack = frameTone === "paper" ? "border-paper/50" : "border-ink/45";
  const bracketBase =
    "absolute h-2.5 w-2.5 opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease-shutter)] group-hover:opacity-100";
  const frame = framed && (
    <span aria-hidden className="pointer-events-none absolute -inset-2 z-0">
      <span className={cn(bracketBase, "left-0 top-0 -translate-x-1 -translate-y-1 border-l border-t group-hover:translate-x-0 group-hover:translate-y-0", brack)} />
      <span className={cn(bracketBase, "right-0 top-0 translate-x-1 -translate-y-1 border-r border-t group-hover:translate-x-0 group-hover:translate-y-0", brack)} />
      <span className={cn(bracketBase, "bottom-0 left-0 -translate-x-1 translate-y-1 border-b border-l group-hover:translate-x-0 group-hover:translate-y-0", brack)} />
      <span className={cn(bracketBase, "bottom-0 right-0 translate-x-1 translate-y-1 border-b border-r group-hover:translate-x-0 group-hover:translate-y-0", brack)} />
      <span
        className={cn(
          "absolute -top-4 right-0 flex items-center gap-1 font-mono text-[0.5rem] uppercase tracking-[0.25em] opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          frameTone === "paper" ? "text-paper/60" : "text-ink/50",
        )}
      >
        <span className="hud-rec inline-block h-1 w-1 rounded-full bg-signal" />
        Take 01
      </span>
    </span>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={cn("group relative inline-block", framed && "isolate")}
    >
      {frame}
      {href ? (
        <Link href={href} className={styles}>
          {inner}
        </Link>
      ) : (
        <button type="button" onClick={onClick} className={styles}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
