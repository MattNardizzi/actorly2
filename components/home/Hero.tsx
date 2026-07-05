"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import { EASE } from "@/lib/motion";
import { SITE } from "@/lib/content";

// WebGL depth layer — client-only (Three.js has no server render).
const HeroScene = dynamic(() => import("@/components/home/HeroScene"), { ssr: false });

const PLATES = [
  { name: "A. BRENNAN", role: "LEAD · F", tc: "00:14:22", grad: "from-[#d8d6cf] to-[#b7b5ac]", x: "-30vw", y: "-14vh", r: -7, d: 6 },
  { name: "C. DOYLE", role: "SUPPORT · M", tc: "00:02:09", grad: "from-[#cfcdc6] to-[#a9a79e]", x: "32vw", y: "-18vh", r: 6, d: 9 },
  { name: "N. KELLY", role: "VOICE", tc: "00:41:57", grad: "from-[#dedcd4] to-[#bcbab1]", x: "-34vw", y: "20vh", r: 5, d: 12 },
  { name: "S. Ó RIAIN", role: "LEAD · M", tc: "00:07:33", grad: "from-[#d2d0c8] to-[#b0aea5]", x: "34vw", y: "18vh", r: -6, d: 8 },
];

export default function Hero({ introDone }: { introDone: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // pointer parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20 });
  const py = useSpring(my, { stiffness: 60, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    mx.set(nx);
    my.set(ny);
  };

  const show = introDone;

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="stage relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-[var(--gutter)] pt-[var(--nav-h)]"
    >
      {/* WebGL film-cell depth field */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* soft spotlight wash */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: "radial-gradient(60% 55% at 50% 42%, rgba(246,245,241,0.86), rgba(246,245,241,0) 70%)" }}
      />

      {/* floating casting-slate plates (parallax depth) */}
      {PLATES.map((p, i) => (
        <Plate key={p.name} plate={p} px={px} py={py} show={show} index={i} />
      ))}

      {/* headline */}
      <motion.div style={{ y: yTitle, opacity }} className="relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={show ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="label mb-6"
        >
          {SITE.region}&rsquo;s Casting Register · {SITE.established}
        </motion.p>

        <h1 className="font-display text-ink" style={{ fontSize: "var(--text-h1)", lineHeight: 0.92 }}>
          <Line show={show} delay={0.15}>Where actors</Line>
          <Line show={show} delay={0.28}>
            are <span className="italic">seen.</span>
          </Line>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={show ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE.film, delay: 0.6 }}
          className="mt-8 max-w-[46ch] text-lead text-graphite"
        >
          Ireland&rsquo;s subscription casting platform. Build your register entry, be found by
          casting directors, and self-tape from home with Instacast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={show ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE.film, delay: 0.72 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/join?role=actor"
            data-cursor
            className="rounded-[var(--radius)] bg-ink px-7 py-3.5 text-[0.9rem] font-medium text-paper transition-colors duration-500 hover:bg-signal"
          >
            Join as an Actor
          </Link>
          <Link
            href="/for-casting-directors"
            data-cursor
            className="rounded-[var(--radius)] border border-ink/20 px-7 py-3.5 text-[0.9rem] font-medium text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-paper"
          >
            I&rsquo;m Casting
          </Link>
        </motion.div>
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
            className="block h-6 w-px bg-ink/40"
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

type PlateT = (typeof PLATES)[number];

function Plate({
  plate,
  px,
  py,
  show,
  index,
}: {
  plate: PlateT;
  px: ReturnType<typeof useSpring>;
  py: ReturnType<typeof useSpring>;
  show: boolean;
  index: number;
}) {
  const depth = plate.d;
  const tx = useTransform(px, (v) => v * depth * 10);
  const ty = useTransform(py, (v) => v * depth * 10);

  return (
    <motion.div
      className="pointer-events-none absolute z-[5] hidden md:block"
      style={{ left: `calc(50% + ${plate.x})`, top: `calc(50% + ${plate.y})`, x: tx, y: ty }}
      initial={{ opacity: 0, scale: 0.8, rotate: plate.r }}
      animate={show ? { opacity: 1, scale: 1, rotate: plate.r } : {}}
      transition={{ duration: 1.4, ease: EASE.film, delay: 0.4 + index * 0.12 }}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
        className="w-[clamp(120px,11vw,180px)] -translate-x-1/2 -translate-y-1/2 border border-ink/10 bg-paper-pure p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)]"
      >
        <div className={`aspect-[3/4] w-full bg-gradient-to-br ${plate.grad}`} />
        <div className="flex items-center justify-between pt-2 font-mono text-[0.5rem] uppercase tracking-[0.15em] text-ash">
          <span>{plate.name}</span>
          <span>{plate.tc}</span>
        </div>
        <div className="font-mono text-[0.5rem] uppercase tracking-[0.15em] text-ash">{plate.role}</div>
      </motion.div>
    </motion.div>
  );
}
