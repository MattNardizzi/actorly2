"use client";

import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Reveal, MaskLines } from "@/components/cinematic/Reveal";
import FilmReel from "@/components/cinematic/Reel";
import PortraitFrame from "@/components/cinematic/PortraitFrame";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { SITE, CASTING_ROSTER } from "@/lib/content";

/* ============================================================================
   /login — "THE REGISTER DESK"
   Cinematic split screen. Left: a dark brand title-card (the one allowed dark
   band), REC dot + film metadata + a rotating clapper flourish. Right: the
   login form on stark paper. Non-functional: submit shows a pending state.
   ========================================================================== */

type Phase = "idle" | "checking";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (phase === "checking") return;
    setPhase("checking");
    // No backend — hold the "checking the register" beat, then release.
    window.setTimeout(() => setPhase("idle"), 2600);
  };

  return (
    <div className="grid min-h-[100svh] lg:grid-cols-[1.05fr_1fr]">
      <TitleCard />
      <FormPanel
        email={email}
        password={password}
        remember={remember}
        phase={phase}
        onEmail={setEmail}
        onPassword={setPassword}
        onRemember={setRemember}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

/* ---------------------------------------------------------------------------
   LEFT — the dark brand title-card
   -------------------------------------------------------------------------- */

function TitleCard() {
  return (
    <aside className="relative flex min-h-[52vh] flex-col justify-between overflow-hidden bg-ink px-[var(--gutter)] py-14 text-paper lg:min-h-0 lg:py-16">
      {/* faint film grid + vignette */}
      <FilmBackdrop />

      {/* large slow-turning reels ghosted into the backdrop */}
      <GhostReels />

      {/* a column of register faces drifting up the far edge — the "photos" */}
      <PortraitColumn />

      {/* top row — REC + reel metadata */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <RecDot />
          <span className="label !text-paper/55">REC · The Register</span>
        </div>
        <span className="label !text-paper/40">{SITE.established}</span>
      </div>

      {/* center — the wordmark title card */}
      <div className="relative z-10 my-16 lg:my-0">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE.film, delay: 0.1 }}
          className="label !text-paper/45"
        >
          Scene 00 — Sign In
        </motion.p>

        <h1 className="mt-6 font-display leading-[0.9] tracking-tight" style={{ fontSize: "var(--text-h1)" }}>
          <MaskLines lines={["Welcome", "back to the", "register."]} lineClassName="block" delay={0.15} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE.film, delay: 0.55 }}
          className="mt-8 max-w-[38ch] text-lead text-paper/55"
        >
          One entrance for every professional Irish actor and every casting
          director searching for them. Sign in to pick up where the reel left off.
        </motion.p>

        <div className="mt-12">
          <Clapper />
        </div>
      </div>

      {/* bottom — a slim running credits strip + timecode / frame metadata */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="relative z-10"
      >
        <CreditsStrip />

        <dl className="mt-6 grid grid-cols-3 gap-px border-t border-paper/15 pt-6">
          <MetaCell k="Format" v="Log In" />
          <MetaCell k="Roll" v={SITE.region} />
          <MetaCell k="Frame" v={<LiveTimecode />} />
        </dl>
      </motion.div>
    </aside>
  );
}

function MetaCell({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <dt className="label !text-paper/40">{k}</dt>
      <dd className="mt-2 font-display text-[1.35rem] leading-none tracking-tight text-paper tabular-nums">{v}</dd>
    </div>
  );
}

/** The signature live-REC pulse. */
function RecDot() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <motion.span
        aria-hidden
        className="absolute inline-flex h-full w-full rounded-full bg-signal"
        animate={{ scale: [1, 2.4, 1], opacity: [0.6, 0, 0] }}
        transition={{ duration: 1.8, ease: "easeOut", repeat: Infinity }}
      />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-signal" />
    </span>
  );
}

/** A rotating clapperboard mark — the animated flourish. */
function Clapper() {
  return (
    <div className="flex items-center gap-4">
      <svg
        viewBox="0 0 64 64"
        className="h-11 w-11 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden
      >
        <rect x="6" y="26" width="52" height="30" rx="1.5" className="text-paper/70" />
        <motion.g
          className="text-paper/70"
          style={{ transformOrigin: "8px 26px" }}
          animate={{ rotate: [0, -22, 0] }}
          transition={{ duration: 4.2, ease: EASE.shutter, repeat: Infinity, repeatDelay: 1.4 }}
        >
          <path d="M6 26 L58 20 L56 10 L4 16 Z" />
          <path d="M14 24.5 L18 14.5" />
          <path d="M24 23.2 L28 13.2" />
          <path d="M34 21.9 L38 11.9" />
          <path d="M44 20.6 L48 10.6" />
        </motion.g>
      </svg>
      <div>
        <div className="label !text-paper/45">Take one</div>
        <div className="mt-1 font-display text-[1.15rem] leading-none tracking-tight text-paper/85">
          Roll sound, roll camera.
        </div>
      </div>
    </div>
  );
}

/** A running frame timecode — cinematic chrome, ticks like a film counter. */
function LiveTimecode() {
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setFrame((f) => (f + 1) % 24), 1000 / 12);
    return () => window.clearInterval(id);
  }, []);
  const t = frame;
  return <span>00:00:{String(t).padStart(2, "0")}</span>;
}

/** Faint film-grid + soft red gleam behind the title card. */
function FilmBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-1/4 top-1/3 h-[60vh] w-[60vh] rounded-full"
        style={{
          background: "radial-gradient(closest-side, rgba(230,51,41,0.20), transparent)",
          filter: "blur(20px)",
        }}
        animate={{ opacity: [0.5, 0.85, 0.5], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 180px 40px rgba(0,0,0,0.55)" }}
      />
    </>
  );
}

/**
 * Two large film reels turning slowly behind the title card — one bleeding off
 * the top-right, one off the bottom-left. Ghosted to near-nothing so the
 * wordmark always reads first. Uses the shared Reel (white stroke for the dark
 * panel), never the tiny button spinner.
 */
function GhostReels() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden text-paper">
      <FilmReel
        size={520}
        duration={64}
        stroke="currentColor"
        className="absolute -right-40 -top-40 opacity-[0.07]"
      />
      <FilmReel
        size={320}
        duration={46}
        reverse
        stroke="currentColor"
        className="absolute -bottom-28 -left-28 opacity-[0.06]"
      />
    </div>
  );
}

/**
 * A slow vertical marquee of register headshots running up the far right edge —
 * the "contact sheet" texture behind the wordmark. Real PortraitFrames, dimmed
 * and masked so they sit under the copy without competing with it. Hidden on
 * narrow panels where there's no room. Seamless loop via a duplicated track.
 */
function PortraitColumn() {
  const faces = [...CASTING_ROSTER.slice(0, 6)];
  const Track = ({ tag }: { tag: string }) => (
    <div className="flex shrink-0 flex-col gap-3">
      {faces.map((c, i) => (
        <PortraitFrame
          key={`${tag}-${c.name}`}
          name={c.name}
          role={c.role}
          age={c.age}
          tc={c.tc}
          seed={i + 3}
          index={i}
          className="w-full"
        />
      ))}
    </div>
  );
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[184px] overflow-hidden opacity-[0.14] mix-blend-luminosity lg:block"
      style={{
        maskImage: "linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)",
      }}
    >
      <div
        className="flex flex-col gap-3 px-3"
        style={{ animation: "film-run-y 60s linear infinite" }}
      >
        {/* three identical tracks: film-run-y shifts by -33.333% for a seamless loop */}
        <Track tag="a" />
        <Track tag="b" />
        <Track tag="c" />
      </div>
    </div>
  );
}

/** A running credits strip — production slate lines that build the film feel. */
function CreditsStrip() {
  const credits = [
    { k: "Production", v: "The Register" },
    { k: "Scene", v: "00 · Sign In" },
    { k: "Take", v: "01" },
    { k: "Camera", v: "A" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      {credits.map((c) => (
        <span key={c.k} className="inline-flex items-baseline gap-2">
          <span className="label !text-paper/35">{c.k}</span>
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-paper/70">{c.v}</span>
        </span>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   RIGHT — the login form on paper
   -------------------------------------------------------------------------- */

function FormPanel({
  email,
  password,
  remember,
  phase,
  onEmail,
  onPassword,
  onRemember,
  onSubmit,
}: {
  email: string;
  password: string;
  remember: boolean;
  phase: Phase;
  onEmail: (v: string) => void;
  onPassword: (v: string) => void;
  onRemember: (v: boolean) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}) {
  const checking = phase === "checking";

  return (
    <section className="relative flex items-center justify-center bg-paper px-[var(--gutter)] py-16 lg:py-20">
      <div className="w-full max-w-[27rem]">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="label">Actorly</span>
            <span className="h-px w-8 bg-line" />
            <span className="label">{SITE.domain}</span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-7 font-display text-h3 leading-[1.02] tracking-tight text-ink">
            Sign in to your entry.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-3 text-body text-graphite">
            Enter the register and step back onto the set.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={onSubmit} className="mt-10 space-y-6" noValidate>
            <Field
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@studio.ie"
              value={email}
              onChange={onEmail}
              disabled={checking}
            />

            <Field
              id="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="Your password"
              value={password}
              onChange={onPassword}
              disabled={checking}
              trailing={
                <Link
                  href="/login"
                  data-cursor
                  className="label !normal-case !tracking-normal text-graphite underline-offset-4 transition-colors hover:text-signal"
                >
                  Forgot password?
                </Link>
              }
            />

            <label
              className="flex cursor-pointer select-none items-center gap-3 text-[0.9rem] text-graphite"
              data-cursor
            >
              <span className="relative inline-flex h-4 w-4">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => onRemember(e.target.checked)}
                  disabled={checking}
                  className="peer absolute inset-0 h-4 w-4 cursor-pointer appearance-none rounded-[1px] border border-ink/30 bg-paper-pure transition-colors checked:border-ink checked:bg-ink disabled:opacity-50"
                  data-cursor
                />
                <svg
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute inset-0 h-4 w-4 scale-90 text-paper opacity-0 transition-all peer-checked:scale-100 peer-checked:opacity-100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  aria-hidden
                >
                  <path d="M3.5 8.5 L6.5 11.5 L12.5 4.5" />
                </svg>
              </span>
              Remember me on this reel
            </label>

            <button
              type="submit"
              data-cursor
              disabled={checking}
              className={cn(
                "group relative flex h-[3.25rem] w-full items-center justify-center overflow-hidden rounded-[var(--radius)] bg-ink text-[0.95rem] font-medium tracking-tight text-paper",
                "transition-colors duration-500 hover:bg-signal disabled:cursor-progress disabled:hover:bg-ink",
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {checking ? (
                  <motion.span
                    key="checking"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE.film }}
                    className="inline-flex items-center gap-3"
                  >
                    <Reel />
                    Checking the register…
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE.film }}
                    className="inline-flex items-center gap-2"
                  >
                    Log in
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <p className="flex items-start gap-2 text-[0.82rem] leading-relaxed text-ash">
              <span className="mt-[0.15rem] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
              New actors must verify their email before their first login.
            </p>
          </form>
        </Reveal>

        {/* — join routes — */}
        <Reveal delay={0.2}>
          <div className="mt-12 border-t border-line pt-8">
            <p className="label">No entry yet?</p>
            <div className="mt-4 grid gap-px overflow-hidden rounded-[var(--radius)] border border-line sm:grid-cols-2">
              <JoinCard
                href="/join?role=actor"
                kicker="As an actor"
                title="Build your register entry"
              />
              <JoinCard
                href="/join?role=casting"
                kicker="As casting"
                title="Search & cast free"
              />
            </div>
          </div>
        </Reveal>
      </div>

      {/* checking-the-register scan line */}
      <ScanLine active={checking} />
    </section>
  );
}

function Field({
  id,
  label,
  type,
  placeholder,
  value,
  autoComplete,
  disabled,
  onChange,
  trailing,
}: {
  id: string;
  label: string;
  type: "email" | "password";
  placeholder: string;
  value: string;
  autoComplete: string;
  disabled: boolean;
  onChange: (v: string) => void;
  trailing?: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="label">
          {label}
        </label>
        {trailing}
      </div>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        data-cursor
        className={cn(
          "mt-2.5 w-full border-0 border-b border-ink/20 bg-transparent pb-2.5 text-[1.05rem] text-ink",
          "placeholder:text-mist focus:border-ink focus:outline-none focus-visible:outline-none",
          "transition-colors duration-300 disabled:opacity-50",
        )}
      />
    </div>
  );
}

function JoinCard({ href, kicker, title }: { href: string; kicker: string; title: string }) {
  return (
    <Link
      href={href}
      data-cursor
      className="group flex flex-col justify-between gap-6 bg-paper-pure p-5 transition-colors duration-300 hover:bg-ink hover:text-paper"
    >
      <span className="label transition-colors group-hover:!text-paper/55">{kicker}</span>
      <span className="flex items-end justify-between gap-3">
        <span className="text-[1rem] font-medium leading-tight tracking-tight">{title}</span>
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

/** A tiny spinning reel for the pending state. */
function Reel() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden
      animate={{ rotate: 360 }}
      transition={{ duration: 1.4, ease: "linear", repeat: Infinity }}
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="6" r="1.4" />
      <circle cx="12" cy="18" r="1.4" />
      <circle cx="6" cy="12" r="1.4" />
      <circle cx="18" cy="12" r="1.4" />
    </motion.svg>
  );
}

/** A red scan line that sweeps the panel while the register is being checked. */
function ScanLine({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal to-transparent"
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: "100vh", opacity: [0, 0.9, 0.9, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.4, ease: EASE.shutter, repeat: Infinity }}
        />
      )}
    </AnimatePresence>
  );
}
