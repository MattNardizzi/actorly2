"use client";

import Link from "next/link";
import { motion } from "motion/react";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal, MaskLines, RevealStagger } from "@/components/cinematic/Reveal";
import Marquee from "@/components/cinematic/Marquee";
import MagneticButton from "@/components/cinematic/MagneticButton";
import PortraitFrame from "@/components/cinematic/PortraitFrame";
import FilmStripBand from "@/components/cinematic/FilmStripBand";
import Reel from "@/components/cinematic/Reel";
import { EASE, inView } from "@/lib/motion";
import {
  ACTOR_STEPS,
  PROFILE_FIELDS,
  APPROVAL_STEPS,
  JOB_CATEGORIES,
  INSTACAST,
  CASTING_ROSTER,
} from "@/lib/content";

export default function ForActorsPage() {
  return (
    <>
      {/* ── Opener ─────────────────────────────────────────────── */}
      <PageHeader
        scene="SCENE 02 — THE TALENT"
        kicker="For Actors"
        titleLines={["Your entry", "on the register."]}
        lead="One professional page, seen by every casting director working in Ireland. Upload your résumé and it builds itself — then be found for the roles you actually fit, and apply in a single click."
        meta={[
          { k: "Membership", v: "€12 / month" },
          { k: "Résumé", v: "PDF import" },
          { k: "Formats", v: "11 formats" },
          { k: "Apply", v: "1-click" },
        ]}
      />

      {/* ── Format ticker ──────────────────────────────────────── */}
      <div className="border-y border-line py-5 font-display text-[clamp(1.1rem,2.2vw,1.8rem)] text-ink/80">
        <Marquee items={[...JOB_CATEGORIES]} speed={52} />
      </div>

      {/* ── Hero: your entry, previewed — profile-card mock ─────── */}
      <section className="shell py-20 md:py-28">
        <Reveal>
          <p className="label">Your entry, previewed</p>
        </Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Large portrait — the headshot / title card */}
          <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:mx-0">
            <Reveal>
              <PortraitFrame
                name="A. Brennan"
                role="Lead · Screen"
                age="20s"
                tc="00:14:22"
                seed={7}
                index={0}
              />
            </Reveal>
          </div>

          {/* Faux register entry beside it */}
          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 border-b border-line pb-5">
                <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.9rem)] leading-none tracking-tight text-ink">
                  Aoife Brennan
                </h2>
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-signal">
                  ● On the register
                </span>
                <span className="ml-auto font-mono text-[0.7rem] tracking-[0.12em] text-mist">
                  REG-2214
                </span>
              </div>
            </Reveal>

            {/* Reel + résumé + attribute chips */}
            <Reveal delay={0.08}>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {ENTRY_CHIPS.map((c) => (
                  <span
                    key={c.label}
                    data-cursor
                    className="group inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-[0.85rem] text-graphite transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ash transition-colors group-hover:text-paper/60">
                      {c.tag}
                    </span>
                    {c.label}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Two faux clips — reel + voice reel, film-frame styled */}
            <Reveal delay={0.14}>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <ClipFrame kind="Show Reel" length="02:14" seed={3} />
                <ClipFrame kind="Voice Reel" length="01:38" seed={4} />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ash">
                <span>Dublin · Ireland</span>
                <span>Accents: RP, Cork, US-GenAm</span>
                <span>Languages: EN, Gaeilge</span>
                <span className="ml-auto text-signal">1-click apply</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── The journey ────────────────────────────────────────── */}
      <section className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">01 — The journey</p>
        </Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <h2 className="font-display text-h2 leading-[1] tracking-tight lg:col-span-7">
            <MaskLines
              lines={["Four steps from", "sign-up to set."]}
              lineClassName="block"
            />
          </h2>
          <div className="lg:col-span-5 lg:pt-3">
            <Reveal delay={0.1}>
              <p className="text-lead text-graphite">
                No agent required, no gatekeeper. Build your page, meet the
                register standard, and let matched work come to you.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-16 space-y-px">
          {ACTOR_STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05}>
              <li className="group grid grid-cols-[auto_1fr] items-baseline gap-6 border-t border-line py-8 transition-colors last:border-b hover:bg-paper-pure md:grid-cols-[6rem_1fr_auto] md:gap-10">
                <span className="font-mono text-[0.75rem] text-ash">{s.n}</span>
                <div className="md:flex md:items-baseline md:gap-12">
                  <h3 className="min-w-[16ch] font-display text-[clamp(1.4rem,2.6vw,2.2rem)] leading-[1.05] tracking-tight text-ink">
                    {s.t}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-body text-graphite md:mt-0">
                    {s.d}
                  </p>
                </div>
                <span className="hidden font-mono text-[0.7rem] text-mist transition-colors group-hover:text-signal md:block">
                  ●
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ── Everything on your page — PDF hero + profile grid ──── */}
      <section className="border-t border-line bg-paper-pure">
        <div className="shell py-28 md:py-40">
          <Reveal>
            <p className="label">02 — Everything on your page</p>
          </Reveal>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Hero point: the PDF import */}
            <div className="lg:col-span-6">
              <Reveal>
                <h2 className="max-w-[16ch] font-display text-h2 leading-[1] tracking-tight">
                  <MaskLines
                    lines={["Upload your", "résumé PDF —", "your profile", "builds itself."]}
                    lineClassName="block"
                  />
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 max-w-[42ch] text-lead text-graphite">
                  Drop in the PDF you already have. Actorly reads your credits,
                  training and skills and lays them out as a title card — no
                  retyping, no blank-form dread. You review, you refine, you
                  publish.
                </p>
              </Reveal>

              {/* Film-frame placeholder: the import moment */}
              <Reveal delay={0.15}>
                <ImportFrame />
              </Reveal>
            </div>

            {/* The wrap of profile fields — cosmos-style */}
            <div className="lg:col-span-6 lg:pt-2">
              <Reveal delay={0.1}>
                <p className="label">On the entry</p>
              </Reveal>
              <motion.ul
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035 } } }}
                initial="hidden"
                whileInView="show"
                viewport={inView}
                className="mt-6 flex flex-wrap gap-2.5"
              >
                {PROFILE_FIELDS.map((field) => (
                  <motion.li
                    key={field}
                    variants={{
                      hidden: { opacity: 0, y: 14 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE.film } },
                    }}
                    className="group cursor-default rounded-full border border-line bg-paper px-5 py-2.5 text-[0.95rem] text-graphite transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                    data-cursor
                  >
                    {field}
                  </motion.li>
                ))}
              </motion.ul>
              <Reveal delay={0.15}>
                <p className="mt-8 max-w-[40ch] text-body text-graphite/80">
                  Reels stream inline. Your gallery reads like contact sheets.
                  Every attribute a casting director can search is a field they
                  can find you by — so fill them all.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Your gallery — a contact sheet of the same face, staged */}
          <div className="mt-20 md:mt-28">
            <div className="flex items-end justify-between gap-4 border-t border-line pt-8">
              <Reveal>
                <p className="label">Your gallery</p>
              </Reveal>
              <Reveal delay={0.05}>
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-mist">
                  Contact sheet · 6 frames
                </span>
              </Reveal>
            </div>
            <RevealStagger
              className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
              stagger={0.05}
            >
              {CASTING_ROSTER.slice(0, 6).map((c, i) => (
                <div key={c.name}>
                  <PortraitFrame
                    name={c.name}
                    role={c.role}
                    age={c.age}
                    tc={c.tc}
                    seed={i + 2}
                    index={i}
                  />
                </div>
              ))}
            </RevealStagger>
          </div>
        </div>
      </section>

      {/* ── Film-strip divider ─────────────────────────────────── */}
      <FilmStripBand label="On the Register · Ireland" speed={72} />

      {/* ── The approval gate ──────────────────────────────────── */}
      <section className="shell py-28 md:py-40">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label">03 — The approval gate</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-[12ch] font-display text-h2 leading-[1] tracking-tight">
                A curated register, not a directory.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[40ch] text-lead text-graphite">
                The minimum for admin approval is small — but real. It keeps the
                register worth searching, which is what makes your entry worth
                having.
              </p>
            </Reveal>
          </div>

          <ol className="lg:col-span-8 lg:pl-8">
            {APPROVAL_STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.06}>
                <li className="group grid grid-cols-[auto_1fr] gap-6 border-t border-line py-7 last:border-b md:grid-cols-[auto_1fr_auto] md:items-center">
                  <span className="font-mono text-[0.9rem] text-ash">{step.n}</span>
                  <div>
                    <h3 className="text-[1.15rem] font-medium tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-[52ch] text-[0.95rem] text-graphite">
                      {step.body}
                    </p>
                  </div>
                  <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mist md:block">
                    {i < APPROVAL_STEPS.length - 1 ? "Required" : "Review"}
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Control & privacy — dark contrast band ─────────────── */}
      <section className="border-t border-line bg-ink text-paper">
        <div className="shell py-28 md:py-40">
          <Reveal>
            <p className="label !text-paper/50">04 — Control &amp; privacy</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-[18ch] font-display text-h2 leading-[1] tracking-tight">
              You decide who reaches you.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[50ch] text-lead text-paper/60">
              Being on the register never means being exposed. The controls sit
              with you — down to whether a casting director can ever see your
              number.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-px border-t border-paper/15 sm:grid-cols-2 lg:grid-cols-3">
            {PRIVACY_CONTROLS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <div className="flex h-full flex-col border-b border-paper/15 py-8 pr-8 sm:border-b-0 sm:border-l sm:border-paper/15 sm:pl-8 sm:first:border-l-0 sm:first:pl-0 lg:[&:nth-child(4)]:border-l-0 lg:[&:nth-child(4)]:pl-0">
                  <span className="label !text-paper/40">{c.tag}</span>
                  <h3 className="mt-4 font-display text-[clamp(1.3rem,2vw,1.7rem)] leading-tight tracking-tight text-paper">
                    {c.title}
                  </h3>
                  <p className="mt-3 max-w-[34ch] text-[0.92rem] text-paper/55">
                    {c.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Notification toggles — expressive, static state */}
          <Reveal delay={0.1}>
            <div className="mt-16 grid gap-4 border-t border-paper/15 pt-12 md:grid-cols-3">
              {NOTIFICATION_PREFS.map((p) => (
                <div
                  key={p.label}
                  className="flex items-center justify-between gap-6 rounded-[var(--radius)] border border-paper/12 bg-paper/[0.03] px-5 py-4"
                >
                  <div>
                    <div className="text-[0.95rem] font-medium text-paper">{p.label}</div>
                    <div className="mt-0.5 text-[0.8rem] text-paper/45">{p.note}</div>
                  </div>
                  <Toggle on={p.on} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Instacast line → /instacast ────────────────────────── */}
      <section className="shell py-24 md:py-32">
        <div className="grid items-end gap-8 border-t border-line pt-14 md:grid-cols-[1fr_auto]">
          <div>
            <Reveal>
              <p className="label">05 — {INSTACAST.name}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 max-w-[24ch] font-display text-[clamp(1.6rem,3.4vw,2.8rem)] leading-[1.05] tracking-tight text-ink">
                When the callback comes, record your self-tape at home and
                deliver it straight into the director&rsquo;s dashboard.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[46ch] text-body text-graphite">
                No dropboxes, no chase — {INSTACAST.single.price} a tape, or{" "}
                {INSTACAST.unlimited.price} for a full year of unlimited
                delivery.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="flex flex-col items-start gap-6 md:items-end">
              {/* Spinning reel accent — the tape rolling */}
              <div className="relative flex items-center gap-4 text-ink/80" aria-hidden>
                <Reel size={96} duration={10} stroke="currentColor" className="opacity-70" />
                <Reel size={64} duration={7} reverse stroke="currentColor" className="opacity-40" />
              </div>
              <Link
                href="/instacast"
                data-cursor
                className="group inline-flex items-center gap-2 whitespace-nowrap text-[0.95rem] font-medium text-ink"
              >
                How Instacast works
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Closing CTA → /join?role=actor ─────────────────────── */}
      <section className="border-t border-line">
        <div className="shell flex flex-col items-start gap-10 py-28 md:flex-row md:items-end md:justify-between md:py-40">
          <div>
            <Reveal>
              <p className="label">Ready when you are</p>
            </Reveal>
            <h2 className="mt-6 max-w-[16ch] font-display text-h1 leading-[0.95] tracking-tight">
              <MaskLines
                lines={["Take your place", "on the register."]}
                lineClassName="block"
              />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[44ch] text-lead text-graphite">
                €12 a month. Your résumé imports itself. Ireland&rsquo;s casting
                directors are already searching.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="shrink-0">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <MagneticButton href="/join?role=actor" variant="solid">
                Join as an actor →
              </MagneticButton>
              <MagneticButton href="/pricing" variant="ghost">
                See pricing
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ───────────────────────── local pieces ───────────────────────── */

/** The reel / résumé / attribute chips beside the hero profile card. */
const ENTRY_CHIPS: { tag: string; label: string }[] = [
  { tag: "Reel", label: "Show Reel" },
  { tag: "Voice", label: "Voice Reel" },
  { tag: "CV", label: "Résumé · 14 credits" },
  { tag: "Train", label: "Gaiety School" },
  { tag: "Skill", label: "Stage Combat" },
  { tag: "Height", label: "5′9″" },
];

/**
 * A small self-tape / reel clip frame — a video still with a play glyph,
 * sprocket edges and a runtime. Pure CSS + SVG, stark white.
 */
function ClipFrame({ kind, length, seed }: { kind: string; length: string; seed: number }) {
  const g0 = 234 - (seed % 4) * 7;
  const g1 = 208 - (seed % 3) * 10;
  return (
    <div className="group overflow-hidden rounded-[var(--radius)] border border-line bg-paper-pure">
      <div className="relative aspect-video overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(160deg, rgb(${g0},${g0},${g0 - 4}), rgb(${g1},${g1},${g1 - 6}))` }}
        />
        {/* sprocket rails */}
        <div className="absolute inset-y-0 left-0 flex w-2.5 flex-col items-center justify-around py-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1 rounded-[1px] bg-black/12" />
          ))}
        </div>
        <div className="absolute inset-y-0 right-0 flex w-2.5 flex-col items-center justify-around py-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1 rounded-[1px] bg-black/12" />
          ))}
        </div>
        {/* play glyph */}
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/20 bg-paper/70 backdrop-blur transition-transform duration-500 group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-[1px] fill-ink">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        {/* runtime badge */}
        <span className="absolute bottom-2 right-2 rounded-[3px] bg-ink/80 px-1.5 py-0.5 font-mono text-[0.6rem] tracking-[0.1em] text-paper">
          {length}
        </span>
      </div>
      <div className="flex items-center justify-between border-t border-line px-3 py-2">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ash">{kind}</span>
        <span className="font-mono text-[0.6rem] tracking-[0.12em] text-mist">STREAMS INLINE</span>
      </div>
    </div>
  );
}

/** Film-frame placeholder dramatising the résumé-PDF import moment. */
function ImportFrame() {
  return (
    <div className="mt-10 rounded-[var(--radius)] border border-line bg-paper p-4">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <span className="label">RÉSUMÉ.PDF</span>
        <span className="flex items-center gap-2 font-mono text-[0.7rem] text-signal">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          IMPORTING
        </span>
      </div>
      <div className="grid gap-4 pt-5 sm:grid-cols-2">
        {/* Left: the raw document */}
        <div className="rounded-[var(--radius)] border border-line bg-paper-pure p-4">
          <span className="label !text-mist">SOURCE</span>
          <div className="mt-3 space-y-2">
            {[92, 74, 84, 60].map((w, i) => (
              <div
                key={i}
                className="h-2 rounded-full bg-line"
                style={{ width: `${w}%` }}
              />
            ))}
          </div>
        </div>
        {/* Right: the parsed fields, developing in */}
        <div className="rounded-[var(--radius)] border border-ink/15 bg-paper-pure p-4">
          <span className="label !text-ash">PARSED</span>
          <ul className="mt-3 space-y-2">
            {["Credits", "Training", "Skills"].map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, x: -8, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={inView}
                transition={{ duration: 0.7, ease: EASE.film, delay: 0.2 + i * 0.12 }}
                className="flex items-center gap-2 text-[0.85rem] text-ink"
              >
                <span className="font-mono text-[0.65rem] text-signal">✓</span>
                {f}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
        <span className="font-mono text-[0.68rem] text-ash">00:00:02 · 11 FIELDS</span>
        <span className="font-mono text-[0.68rem] text-ash">PROFILE READY</span>
      </div>
    </div>
  );
}

/** Static, on-brand notification toggle (visual only). */
function Toggle({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
        on ? "bg-signal" : "bg-paper/20"
      }`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-paper transition-[left] duration-300 ${
          on ? "left-[1.125rem]" : "left-0.5"
        }`}
      />
    </span>
  );
}

const PRIVACY_CONTROLS: { tag: string; title: string; body: string }[] = [
  {
    tag: "Contact",
    title: "Your number, your call",
    body: "Decide whether casting directors can message your phone number, or reach you only through Actorly.",
  },
  {
    tag: "Visibility",
    title: "Seen only where it counts",
    body: "Your entry surfaces to casting for matched roles — never scraped, never sold, never public.",
  },
  {
    tag: "Agent",
    title: "Represented, flagged",
    body: "List an agent and messages to you are marked as also reaching them — your representation stays in the loop.",
  },
];

const NOTIFICATION_PREFS: { label: string; note: string; on: boolean }[] = [
  { label: "Job matches", note: "Roles that fit your casting type", on: true },
  { label: "Newsletter", note: "Occasional register news", on: false },
  { label: "Unsubscribe all", note: "One switch, total quiet", on: false },
];
