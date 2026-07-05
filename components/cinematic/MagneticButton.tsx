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
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "solid" | "outline" | "ghost";
  strength?: number;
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

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className="inline-block"
    >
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
