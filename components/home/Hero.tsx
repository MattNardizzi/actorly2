"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import Link from "next/link";
import { EASE } from "@/lib/motion";
import { SITE } from "@/lib/content";

// Smooth WebGL hero object — client-only (Three.js has no server render).
const HeroScene = dynamic(() => import("@/components/home/HeroScene"), { ssr: false });

export default function Hero({ introDone }: { introDone: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // Feed hero-scroll progress to the WebGL scene as a ref (no re-render) so the
  // camera can dolly/rotate as the section leaves — Lenis stays the sole scroll owner.
  const scrollRef = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    scrollRef.current = v;
  });

  const show = introDone;

  return (
    <section
      ref={ref}
      className="relative flex min-h-dvh flex-col overflow-hidden bg-ink"
    >
      {/* WebGL hero — the cinema camera revealed, right on desktop / lower on mobile */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <HeroScene scroll={scrollRef} introDone={introDone} />
      </div>

      {/* headline block (left) */}
      <motion.div
        style={{ y, opacity }}
        className="shell relative z-10 flex min-h-dvh flex-col justify-center pt-[var(--nav-h)]"
      >
        <div className="max-w-[42rem]">
          <motion.p
            initial={{ opacity: 0 }}
            animate={show ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.1 }}
            className="label mb-6"
          >
            {SITE.region}&rsquo;s Casting Register · {SITE.established}
          </motion.p>

          <h1 className="font-display text-paper" style={{ fontSize: "var(--text-h1)", lineHeight: 0.9 }}>
            <Line show={show} delay={0.15}>Where actors</Line>
            <Line show={show} delay={0.28}>
              are <span className="italic">seen.</span>
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={show ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE.film, delay: 0.6 }}
            className="mt-8 max-w-[42ch] text-lead text-paper/70"
          >
            Ireland&rsquo;s subscription casting platform. Build your register entry, be found by
            casting directors, and self-tape from home with Instacast.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={show ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE.film, delay: 0.72 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/join?role=actor"
              data-cursor
              className="rounded-[var(--radius)] bg-paper px-7 py-3.5 text-[0.9rem] font-medium text-ink transition-colors duration-500 hover:bg-signal hover:text-paper"
            >
              Join as an Actor
            </Link>
            <Link
              href="/for-casting-directors"
              data-cursor
              className="rounded-[var(--radius)] border border-paper/25 px-7 py-3.5 text-[0.9rem] font-medium text-paper transition-colors duration-500 hover:border-paper hover:bg-paper hover:text-ink"
            >
              I&rsquo;m Casting
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll cue + HUD */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={show ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-0 right-0 z-10 flex items-end justify-between px-[var(--gutter)]"
      >
        <span className="label hidden sm:block">Scene 01 — Opening</span>
        <div className="flex flex-col items-center gap-2">
          <span className="label !tracking-[0.35em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="block h-6 w-px bg-paper/40"
          />
        </div>
        <span className="label hidden sm:block">24 FPS · {SITE.domain}</span>
      </motion.div>
    </section>
  );
}

function Line({ children, show, delay }: { children: React.ReactNode; show: boolean; delay: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "120%" }}
        animate={show ? { y: "0%" } : {}}
        transition={{ duration: 1.15, ease: EASE.film, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
