"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal, MaskLines } from "@/components/cinematic/Reveal";
import Marquee from "@/components/cinematic/Marquee";
import { EASE, inView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { INSTACAST, JOB_CATEGORIES } from "@/lib/content";

/* ---------------------------------------------------------------------------
   SCENE 04 — INSTACAST
   The flagship feature page: record a self-tape at home, pay a small
   processing fee, and it lands in the casting director's dashboard attached
   to the exact role. One dark contrast band for the "in the dark room" drama.
   --------------------------------------------------------------------------- */

const RECORD_STEPS: { n: string; t: string; d: string; tc: string }[] = [
  {
    n: "01",
    t: "Record at home",
    d: "Read to camera in your own room — phone, DSLR, whatever you have. No booking, no travel, no studio slot to chase.",
    tc: "00:00:00",
  },
  {
    n: "02",
    t: "Pay the processing fee",
    d: "€5 a tape, or go unlimited for €50 a year. One clean payment and Actorly handles the encode and delivery.",
    tc: "00:00:12",
  },
  {
    n: "03",
    t: "Lands in the dashboard",
    d: "The tape arrives in the casting director's dashboard, attached to the exact role you read for. No dropboxes. No chase.",
    tc: "00:00:31",
  },
];

export default function InstacastPage() {
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "end start"],
  });
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.15, 0.7, 0.15]);
  const slateY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <>
      {/* (a) — OPENER ------------------------------------------------------ */}
      <PageHeader
        scene="SCENE 04 — INSTACAST"
        kicker="Self-Tapes"
        titleLines={["Record at home.", "Deliver in a click."]}
        lead="Instacast is Actorly's self-tape pipeline. Record your read at home and send it straight into the casting director's dashboard — attached to the exact role. No dropboxes, no lost links, no chase."
        meta={[
          { k: "Per tape", v: "€5 / tape" },
          { k: "Unlimited", v: "€50 / year" },
          { k: "Delivery", v: "Per-role" },
          { k: "Shortlist", v: "Rated 1–6" },
        ]}
      />

      {/* — Ticker: the formats a tape can answer to — */}
      <div className="border-y border-line py-5 font-display text-[clamp(1.1rem,2.2vw,1.8rem)] text-ink/80">
        <Marquee items={[...JOB_CATEGORIES]} speed={52} separator="●" />
      </div>

      {/* (b) — HOW IT WORKS ----------------------------------------------- */}
      <section className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">01 — How it works</p>
        </Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <h2 className="font-display text-h2 leading-[1] tracking-tight lg:col-span-7">
            <MaskLines
              lines={["Three moves from", "your front room to", "the casting screen."]}
              lineClassName="block"
            />
          </h2>
          <div className="lg:col-span-5 lg:pt-3">
            <Reveal delay={0.1}>
              <p className="text-lead text-graphite">
                The whole self-tape ritual — the booking, the file transfer, the second-guessing —
                collapses into a single, tracked delivery. You read. You pay. It arrives, filed.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-16 space-y-px">
          {RECORD_STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <li className="group grid grid-cols-[auto_1fr] items-start gap-6 border-t border-line py-8 transition-colors last:border-b hover:bg-paper-pure md:grid-cols-[auto_1fr_auto] md:gap-10">
                <span className="font-mono text-[0.78rem] text-ash">{s.n}</span>
                <div>
                  <h3 className="text-h3 font-display leading-tight tracking-tight">{s.t}</h3>
                  <p className="mt-3 max-w-[52ch] text-body text-graphite">{s.d}</p>
                </div>
                <span className="label hidden self-center md:block">{s.tc}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* (e) — THE SELF-TAPE CARD (dark contrast band) --------------------- */}
      <section
        ref={bandRef}
        className="relative overflow-hidden border-y border-line bg-ink text-paper"
      >
        {/* soft REC-glow that breathes with scroll */}
        <motion.div
          aria-hidden
          style={{ opacity: glow }}
          className="pointer-events-none absolute -top-40 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-signal/25 blur-[120px]"
        />
        <div className="shell relative grid gap-14 py-28 md:py-40 lg:grid-cols-2 lg:items-center">
          <motion.div style={{ y: slateY }}>
            <Reveal>
              <p className="label !text-paper/50">02 — In the dashboard</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-h2 leading-[1] tracking-tight">
                Every tape, filed to its role.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[46ch] text-lead text-paper/60">
                This is the card a casting director sees — the video, your slate, and a 1–6 rating
                row to sort the shortlist. No email attachments to hunt for. No wondering if it
                landed.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 label !text-paper/40">{INSTACAST.ratings}</p>
            </Reveal>
          </motion.div>

          {/* — the mock card — */}
          <Reveal delay={0.1}>
            <SelfTapeCard />
          </Reveal>
        </div>
      </section>

      {/* (c) — PRICING ---------------------------------------------------- */}
      <section className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">03 — Pricing</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-[16ch] font-display text-h2 leading-[1] tracking-tight">
            Pay per tape. Or never think about it again.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <PlanCard
            label="Pay as you tape"
            price={INSTACAST.single.price}
            unit={INSTACAST.single.unit}
            note={INSTACAST.single.note}
            points={[
              "One tape, processed and delivered",
              "No commitment, no subscription",
              "Ideal for the occasional read",
            ]}
            href="/join?role=actor&plan=instacast"
            cta="Send a single tape"
          />
          <PlanCard
            featured
            label="For the working actor"
            price={INSTACAST.unlimited.price}
            unit={INSTACAST.unlimited.unit}
            note={INSTACAST.unlimited.note}
            points={[
              "Unlimited self-tapes for twelve months",
              "Replaces the €5 per-tape processing fee",
              "Priority delivery to casting dashboards",
              "One flat price — never count again",
            ]}
            href="/join?role=actor&plan=instacast"
            cta="Go unlimited"
          />
        </div>
      </section>

      {/* (d) — FOR CASTING DIRECTORS -------------------------------------- */}
      <section className="border-t border-line">
        <div className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label">04 — For casting directors</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-[12ch] font-display text-h2 leading-[1] tracking-tight">
                A tape inbox, per role.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[42ch] text-lead text-graphite">
                Instacast tapes arrive sorted — never a folder of loose files. Rate, shortlist,
                forward, and re-invite your favourites without leaving the dashboard.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <Link
                href="/for-casting-directors"
                data-cursor
                className="group mt-10 inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink"
              >
                Explore for casting
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Reveal>
          </div>

          <ol className="space-y-px lg:col-span-7">
            {INSTACAST.cdFeatures.map((f, i) => (
              <Reveal key={f} delay={i * 0.06}>
                <li className="group grid grid-cols-[auto_1fr] items-baseline gap-6 border-t border-line py-6 transition-colors last:border-b hover:bg-paper-pure">
                  <span className="font-mono text-[0.75rem] text-ash">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[1.05rem] leading-snug tracking-tight text-ink">{f}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* (f) — CLOSING CTA ------------------------------------------------ */}
      <section className="border-t border-line">
        <div className="shell grid gap-10 py-28 text-center md:py-40">
          <Reveal>
            <p className="label">Roll camera</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mx-auto max-w-[16ch] font-display text-h1 leading-[0.95] tracking-tight">
              <MaskLines
                lines={["Your next read", "is one click away."]}
                lineClassName="block"
              />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto max-w-[46ch] text-lead text-graphite">
              Add Instacast to your register entry and deliver self-tapes straight to the directors
              casting Ireland&rsquo;s screen.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mx-auto flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/join?role=actor&plan=instacast"
                data-cursor
                className="inline-flex rounded-[var(--radius)] bg-ink px-8 py-4 text-[0.95rem] font-medium text-paper transition-colors duration-500 hover:bg-signal"
              >
                Add Instacast — €50 / year
              </Link>
              <Link
                href="/pricing"
                data-cursor
                className="inline-flex rounded-[var(--radius)] border border-ink/20 px-8 py-4 text-[0.95rem] font-medium text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-paper"
              >
                See all pricing
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ---------- local section pieces ---------- */

/** A pricing plan card in the register idiom — featured one carries the signal. */
function PlanCard({
  label,
  price,
  unit,
  note,
  points,
  href,
  cta,
  featured,
}: {
  label: string;
  price: string;
  unit: string;
  note: string;
  points: string[];
  href: string;
  cta: string;
  featured?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-[var(--radius)] border p-8 md:p-10 transition-colors duration-500",
        featured
          ? "border-signal/40 bg-signal/[0.04]"
          : "border-line bg-paper-pure hover:border-ink/25",
      )}
    >
      <div className="flex items-center justify-between">
        <p className="label">{label}</p>
        {featured && (
          <span className="label !text-signal">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-signal align-middle" />
            Best value
          </span>
        )}
      </div>

      <div className="mt-8 flex items-baseline gap-2.5">
        <span className="font-display text-[clamp(3rem,6vw,4.5rem)] leading-none tracking-tight">
          {price}
        </span>
        <span className="label">{unit}</span>
      </div>
      <p className="mt-4 text-body text-graphite">{note}</p>

      <ul className="mt-8 space-y-px border-t border-line">
        {points.map((p) => (
          <li
            key={p}
            className="grid grid-cols-[auto_1fr] gap-4 border-b border-line py-3.5 text-[0.92rem] text-ink"
          >
            <span className={cn("font-mono text-[0.72rem]", featured ? "text-signal" : "text-ash")}>
              +
            </span>
            <span className="text-graphite">{p}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-10">
        <Link
          href={href}
          data-cursor
          className={cn(
            "inline-flex w-full items-center justify-center rounded-[var(--radius)] px-6 py-3.5 text-[0.92rem] font-medium transition-colors duration-500",
            featured
              ? "bg-signal text-paper hover:bg-signal-dim"
              : "bg-ink text-paper hover:bg-signal",
          )}
        >
          {cta}
        </Link>
      </div>
    </div>
  );
}

/** The dashboard self-tape card — pure CSS/SVG: video frame, play glyph,
 *  a role slate, and a 1–6 rating row. Rendered on the dark band. */
function SelfTapeCard() {
  return (
    <div className="mx-auto w-full max-w-[30rem] rounded-[var(--radius)] border border-paper/15 bg-paper/[0.03] p-3.5 backdrop-blur-sm">
      {/* video-frame placeholder */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius)] border border-paper/10 bg-gradient-to-br from-ink-2 to-ink">
        {/* faint subject silhouette */}
        <svg
          aria-hidden
          viewBox="0 0 200 150"
          className="absolute inset-0 h-full w-full text-paper/[0.06]"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="vign" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="currentColor" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="200" height="150" fill="url(#vign)" />
          <circle cx="100" cy="60" r="24" fill="currentColor" />
          <path d="M58 150c0-28 19-46 42-46s42 18 42 46z" fill="currentColor" />
        </svg>

        {/* corner ticks — a viewfinder */}
        <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-paper/25" />
        <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-paper/25" />
        <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-paper/25" />
        <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-paper/25" />

        {/* REC dot + timecode */}
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-paper/70">
            <motion.span
              className="inline-block h-2 w-2 rounded-full bg-signal"
              animate={{ opacity: [1, 0.25, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
            REC
          </span>
        </div>
        <span className="absolute right-4 top-4 font-mono text-[0.62rem] tracking-widest text-paper/55">
          00:00:47
        </span>

        {/* play glyph */}
        <div className="absolute inset-0 grid place-items-center">
          <div className="grid h-16 w-16 place-items-center rounded-full border border-paper/25 bg-paper/5 backdrop-blur-sm transition-colors">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-paper/90" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* scrub bar */}
        <div className="absolute inset-x-4 bottom-4">
          <div className="h-[3px] w-full rounded-full bg-paper/15">
            <div className="h-full w-1/3 rounded-full bg-signal" />
          </div>
        </div>
      </div>

      {/* role slate */}
      <div className="flex items-center justify-between px-1.5 pt-4">
        <div>
          <p className="text-[0.95rem] font-medium tracking-tight text-paper">
            Aoife Brennan
          </p>
          <p className="label !text-paper/40">Detective Moore · Sc. 12</p>
        </div>
        <span className="rounded-full border border-paper/15 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-paper/55">
          Self-tape
        </span>
      </div>

      {/* 1–6 rating row */}
      <div className="mt-4 flex items-center justify-between border-t border-paper/10 px-1.5 pt-4">
        <span className="label !text-paper/40">Rate</span>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((n) => {
            const on = n <= 4; // pre-marked shortlist score of 4/6
            return (
              <span
                key={n}
                className={cn(
                  "grid h-7 w-7 place-items-center rounded-[var(--radius)] border font-mono text-[0.72rem]",
                  on
                    ? "border-signal/50 bg-signal/15 text-paper"
                    : "border-paper/12 text-paper/35",
                )}
              >
                {n}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
