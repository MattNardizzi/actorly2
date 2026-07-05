"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/lib/motion";

/** Minimal film-slate accordion, used for FAQ sections. */
export default function Accordion({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="border-b border-line">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              data-cursor
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-[0.72rem] text-ash">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[clamp(1.05rem,1.6vw,1.35rem)] font-medium tracking-tight text-ink">
                  {it.q}
                </span>
              </span>
              <span className="relative h-4 w-4 shrink-0">
                <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-ink" />
                <motion.span
                  animate={{ rotate: isOpen ? 0 : 90 }}
                  transition={{ duration: 0.4, ease: EASE.film }}
                  className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-ink"
                />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE.film }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[60ch] pb-7 pl-9 text-body text-graphite">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
