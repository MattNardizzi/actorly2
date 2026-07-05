"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { armReveal } from "@/components/cinematic/Reveal";
import { cn, pad } from "@/lib/utils";

/**
 * SLATE — a numbered section kicker that "slates in" like a take being marked:
 * the number counts up (the intro's FRAME-counter mechanic, one-shot & self-
 * killing), then a 2px REC-red clapper hairline snaps in beside it.
 *
 * It is purely decorative chrome: the section's own headline reveals on its own
 * independent trigger, so a raced/slow slate can never strand a headline hidden.
 * Reduced-motion shows the final number + clapper instantly.
 */
export default function SlateLabel({
  index,
  children,
  className,
}: {
  index: number;
  children: ReactNode;
  className?: string;
}) {
  const pRef = useRef<HTMLParagraphElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const clapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const p = pRef.current;
    const numEl = numRef.current;
    if (!p || !numEl) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The count-up rAF loop is self-scheduling, so the effect owns its cancellation
    // (armReveal's teardown only unbinds the scroll listeners) — otherwise a mid-count
    // unmount would keep writing textContent to a detached node.
    let raf = 0;
    let cancelled = false;

    const teardown = armReveal(p, 0.95, () => {
      if (reduce) {
        numEl.textContent = pad(index);
        clapRef.current?.classList.add("slate-clap-in");
        return;
      }
      const dur = 520;
      let start = 0;
      const tick = (t: number) => {
        if (cancelled) return;
        if (!start) start = t;
        const prog = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - prog, 3); // ease-out cubic
        numEl.textContent = pad(Math.round(eased * index));
        if (prog < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          numEl.textContent = pad(index);
          clapRef.current?.classList.add("slate-clap-in");
        }
      };
      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      teardown();
    };
  }, [index]);

  return (
    <p ref={pRef} className={cn("label inline-flex items-center gap-2", className)}>
      <span ref={numRef} className="tabular-nums">
        {pad(index)}
      </span>
      <span className="opacity-50">—</span>
      <span>{children}</span>
      <span ref={clapRef} aria-hidden className="slate-clap ml-1 inline-block h-[2px] w-3 bg-signal" />
    </p>
  );
}
