"use client";

import { motion } from "motion/react";
import { MaskLines } from "@/components/cinematic/Reveal";
import { EASE } from "@/lib/motion";

/**
 * Shared interior-page hero. Consistent across every non-home page:
 * a scene slate (chapter no. + label), a big serif title that rises from a
 * mask, a lead paragraph, and an optional film-metadata meta row.
 */
export default function PageHeader({
  scene,
  kicker,
  titleLines,
  lead,
  meta,
}: {
  scene: string;
  kicker: string;
  titleLines: string[];
  lead?: string;
  meta?: { k: string; v: string }[];
}) {
  return (
    <header className="shell pt-[calc(var(--nav-h)+clamp(4rem,10vw,9rem))] pb-16 md:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE.film }}
        className="flex items-center gap-3"
      >
        <span className="label">{scene}</span>
        <span className="h-px w-8 bg-line" />
        <span className="label">{kicker}</span>
      </motion.div>

      <h1 className="mt-8 font-display leading-[0.95] tracking-tight" style={{ fontSize: "var(--text-h1)" }}>
        <MaskLines lines={titleLines} lineClassName="block" />
      </h1>

      {lead && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE.film, delay: 0.4 }}
          className="mt-8 max-w-[52ch] text-lead text-graphite"
        >
          {lead}
        </motion.p>
      )}

      {meta && meta.length > 0 && (
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-14 grid grid-cols-2 gap-px border-t border-line pt-6 sm:grid-cols-4"
        >
          {meta.map((m) => (
            <div key={m.k}>
              <dt className="label">{m.k}</dt>
              <dd className="mt-2 font-display text-[1.5rem] leading-none tracking-tight">{m.v}</dd>
            </div>
          ))}
        </motion.dl>
      )}
    </header>
  );
}
