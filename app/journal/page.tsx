"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import PageHeader from "@/components/layout/PageHeader";
import FilmStripBand from "@/components/cinematic/FilmStripBand";
import Reel from "@/components/cinematic/Reel";
import { Reveal, MaskLines, RevealStagger } from "@/components/cinematic/Reveal";
import { EASE } from "@/lib/motion";
import { SITE } from "@/lib/content";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * SCENE 08 — THE JOURNAL
 * Editorial index: masterclass + craft notes. Every entry is a
 * "title card" — gradient cover frame, mono slate, serif headline.
 * ------------------------------------------------------------------ */

type Article = {
  no: string;
  title: string;
  category: string;
  read: string;
  date: string;
  excerpt: string;
  /** two-stop tonal wash for the cover frame */
  cover: [string, string];
};

const ARTICLES: readonly Article[] = [
  {
    no: "J—01",
    title: "Camera Blocking & Staging",
    category: "Masterclass",
    read: "9 min",
    date: "JUN 2026",
    excerpt:
      "Where you stand is a line of dialogue. How to hold a frame, hit a mark and let the lens find your eyes without ever chasing it.",
    cover: ["#12121a", "#3a3a46"],
  },
  {
    no: "J—02",
    title: "Self-Taping for Success",
    category: "Craft Note",
    read: "7 min",
    date: "JUN 2026",
    excerpt:
      "Light, sound, reader, wall. The four things a casting director notices before your first word — and the ones they forgive.",
    cover: ["#1a1620", "#4a3a42"],
  },
  {
    no: "J—03",
    title: "Making the Cut: An Editor's Eye",
    category: "Interview",
    read: "12 min",
    date: "MAY 2026",
    excerpt:
      "A feature editor on what survives the timeline: stillness, the half-beat before you speak, and why the take you hate is the one that prints.",
    cover: ["#161a18", "#3a463f"],
  },
  {
    no: "J—04",
    title: "Building a Reel that Casts You",
    category: "Masterclass",
    read: "8 min",
    date: "MAY 2026",
    excerpt:
      "Ninety seconds, three registers, no montage. Cut for the role you want next — not the résumé you already have.",
    cover: ["#181418", "#463a46"],
  },
  {
    no: "J—05",
    title: "The Irish Accent Map",
    category: "Craft Note",
    read: "11 min",
    date: "APR 2026",
    excerpt:
      "From Cork lilt to Belfast clip to a clean RTÉ neutral — placing an accent precisely, and knowing when a casting brief means all of them.",
    cover: ["#141a1a", "#3a4646"],
  },
  {
    no: "J—06",
    title: "Résumé to Register in 10 Minutes",
    category: "Platform",
    read: "5 min",
    date: "APR 2026",
    excerpt:
      "Upload the CV you already have. Watch Actorly parse credits, training and skills into a title card — then approve, and you're searchable.",
    cover: ["#1a1814", "#463f2f"],
  },
] as const;

const FEATURED = ARTICLES[0];
const GRID = ARTICLES.slice(1);

export default function JournalPage() {
  return (
    <>
      <PageHeader
        scene="SCENE 08 — THE JOURNAL"
        kicker="Journal"
        titleLines={["Craft notes", "from the industry."]}
        lead="Masterclasses, self-tape teardowns and interviews from the people who cast, cut and shape Irish screen work. Read between the takes."
        meta={[
          { k: "Format", v: "Longform" },
          { k: "Cadence", v: "Weekly" },
          { k: "Written by", v: "Practitioners" },
          { k: "Reading", v: "Free" },
        ]}
      />

      {/* — 01 · Featured masterclass — a full-bleed title card — */}
      <FeaturedBand article={FEATURED} />

      {/* — Film-strip divider — the reel runs between the feature and the archive — */}
      <FilmStripBand label="From the Journal · Ireland" speed={72} />

      {/* — 02 · The archive grid — */}
      <section className="shell py-24 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="label">02 — The archive</p>
            <h2 className="mt-6 max-w-[16ch] font-display text-h2 leading-[1] tracking-tight">
              <MaskLines lines={["Every note we've", "shot to date."]} lineClassName="block" />
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="hidden sm:block">
            <p className="label text-ash">{ARTICLES.length} entries · updated weekly</p>
          </Reveal>
        </div>

        <RevealStagger
          className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.09}
          y={28}
        >
          {GRID.map((a, i) => (
            <ArticleCard key={a.no} article={a} index={i} />
          ))}
        </RevealStagger>
      </section>

      {/* — 03 · Newsletter — the call sheet — */}
      <NewsletterStrip />

      {/* — 04 · Closing CTA — */}
      <ClosingCTA />
    </>
  );
}

/* ================================================================== *
 * Featured band — a wide cover frame with parallax, mono slate
 * ================================================================== */

function FeaturedBand({ article }: { article: Article }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section className="border-y border-line">
      <div className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-14">
        {/* Cover frame */}
        <div ref={ref} className="lg:col-span-7">
          <Reveal>
            <div className="group relative overflow-hidden rounded-[var(--radius)] border border-line">
              <div className="relative aspect-[16/10] w-full">
                <motion.div
                  aria-hidden
                  style={{
                    y,
                    background: `radial-gradient(120% 90% at 22% 18%, ${article.cover[1]} 0%, ${article.cover[0]} 62%)`,
                  }}
                  className="absolute inset-[-8%]"
                />
                {/* film grain + vignette */}
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(130% 110% at 50% 40%, transparent 42%, rgba(0,0,0,0.5) 100%)",
                  }}
                />
                {/* perforation rails + a reel turning through the gate */}
                <SprocketRail edge="top" />
                <SprocketRail edge="bottom" />
                <Reel
                  size={220}
                  duration={22}
                  stroke="currentColor"
                  className="pointer-events-none absolute -right-16 -top-16 text-paper/[0.06] transition-[color] duration-700 group-hover:text-paper/[0.13]"
                />
                {/* frame corner ticks */}
                <FrameTicks />
                {/* slate */}
                <div className="absolute inset-0 flex flex-col justify-between px-6 py-8 md:px-8 md:py-9">
                  <div className="flex items-center justify-between">
                    <span className="label !text-paper/70">{article.category}</span>
                    <span className="label !text-signal">● REC</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="font-mono text-[0.72rem] tracking-[0.2em] text-paper/60">
                      {article.no} · {article.date}
                    </span>
                    <span className="font-mono text-[0.72rem] tracking-[0.2em] text-paper/60">
                      00:00:14:08
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Editorial column */}
        <div className="lg:col-span-5">
          <Reveal delay={0.05}>
            <p className="label">01 — Featured masterclass</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-h2 leading-[1] tracking-tight">
              {article.title}
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-[42ch] text-lead text-graphite">{article.excerpt}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex items-center gap-3 text-ash">
              <span className="label">{article.read} read</span>
              <span className="h-px w-8 bg-line" />
              <span className="label">{article.date}</span>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <Link
              href="#"
              data-cursor
              className="group mt-9 inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink"
            >
              Read the masterclass
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== *
 * Article card — hover lifts the frame and reveals a read-cue
 * ================================================================== */

function ArticleCard({ article }: { article: Article; index: number }) {
  return (
    <div>
      <Link
        href="#"
        data-cursor
        className="group block outline-none"
        aria-label={`${article.title} — ${article.category}, ${article.read} read`}
      >
        {/* Cover frame — lifts on hover like a print picked off the desk */}
        <div className="relative overflow-hidden rounded-[var(--radius)] border border-line shadow-[0_1px_0_rgba(0,0,0,0)] transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:border-ink/25 group-hover:shadow-[0_22px_50px_-24px_rgba(0,0,0,0.55)]">
          <div className="relative aspect-[4/3] w-full">
            <div
              aria-hidden
              className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
              style={{
                background: `radial-gradient(115% 95% at 26% 20%, ${article.cover[1]} 0%, ${article.cover[0]} 66%)`,
              }}
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(130% 120% at 50% 44%, transparent 44%, rgba(0,0,0,0.42) 100%)",
              }}
            />
            {/* film-perf sprocket rails, top and bottom of the frame */}
            <SprocketRail edge="top" />
            <SprocketRail edge="bottom" />
            {/* a reel turns quietly in the gate — brightens on hover */}
            <Reel
              size={128}
              duration={16}
              stroke="currentColor"
              className="pointer-events-none absolute -bottom-8 -right-8 text-paper/[0.07] transition-[color] duration-500 group-hover:text-paper/20"
            />
            <FrameTicks />
            {/* top slate */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-6">
              <span className="label !text-paper/70">{article.category}</span>
              <span className="font-mono text-[0.66rem] tracking-[0.2em] text-paper/50">
                {article.no}
              </span>
            </div>
            {/* centre play/read glyph — irises in on hover */}
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center rounded-full border border-paper/50 bg-ink/25 opacity-0 backdrop-blur-[2px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100"
            >
              <span className="ml-[3px] h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-paper" />
            </span>
            {/* hover read-cue */}
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 px-4 pb-6">
              <span className="translate-y-3 text-[0.85rem] font-medium text-paper opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                Read
              </span>
              <span className="translate-y-3 text-paper opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-75">
                →
              </span>
            </div>
          </div>
        </div>

        {/* Meta line */}
        <div className="mt-5 flex items-center gap-2.5 text-ash">
          <span className="label">{article.date}</span>
          <span className="h-1 w-1 rounded-full bg-mist" />
          <span className="label">{article.read} read</span>
        </div>

        {/* Headline */}
        <h3 className="mt-3 font-display text-h3 leading-[1.05] tracking-tight text-ink">
          {article.title}
        </h3>
        <p className="mt-3 max-w-[38ch] text-[0.95rem] leading-relaxed text-graphite">
          {article.excerpt}
        </p>
      </Link>
    </div>
  );
}

/** A row of film-perforation ticks pinned to the top or bottom of a cover. */
function SprocketRail({ edge }: { edge: "top" | "bottom" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 flex items-center justify-between px-3",
        edge === "top" ? "top-1.5" : "bottom-1.5",
      )}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <span key={i} className="h-1.5 w-2 rounded-[1px] bg-paper/20" />
      ))}
    </div>
  );
}

/** Four corner registration ticks — the "film frame" motif. */
function FrameTicks() {
  const base = "absolute h-4 w-4 border-paper/40";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-3">
      <span className={cn(base, "left-0 top-0 border-l border-t")} />
      <span className={cn(base, "right-0 top-0 border-r border-t")} />
      <span className={cn(base, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(base, "bottom-0 right-0 border-b border-r")} />
    </div>
  );
}

/* ================================================================== *
 * Newsletter strip — the dark "call sheet" band (allowed contrast)
 * ================================================================== */

function NewsletterStrip() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  }

  return (
    <section className="border-t border-line bg-ink text-paper">
      <div className="shell grid gap-12 py-24 md:py-36 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="label !text-paper/45">03 — The call sheet</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-h2 leading-[1] tracking-tight">
              <MaskLines lines={["One craft note,", "every Friday."]} lineClassName="block" />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[44ch] text-lead text-paper/55">
              No spam, no chase. Just the week&rsquo;s masterclass, a self-tape teardown and one
              casting call worth knowing about — straight to your inbox.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:pl-8">
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="w-full max-w-md lg:ml-auto">
              <label htmlFor="journal-email" className="label !text-paper/45">
                Your email
              </label>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                <input
                  id="journal-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.ie"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (sent) setSent(false);
                  }}
                  data-cursor
                  disabled={sent}
                  className="min-w-0 flex-1 rounded-[var(--radius)] border border-paper/20 bg-paper/[0.04] px-5 py-3.5 text-[0.95rem] text-paper placeholder:text-paper/35 outline-none transition-colors duration-300 focus:border-paper/50 disabled:opacity-60"
                />
                <button
                  type="submit"
                  data-cursor
                  disabled={sent}
                  className="shrink-0 rounded-[var(--radius)] bg-paper px-7 py-3.5 text-[0.9rem] font-medium text-ink transition-colors duration-500 hover:bg-signal hover:text-paper disabled:cursor-default disabled:bg-paper/20 disabled:text-paper/60 disabled:hover:bg-paper/20"
                >
                  {sent ? "Subscribed" : "Subscribe"}
                </button>
              </div>

              <div className="mt-4 min-h-[1.25rem]">
                {sent ? (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE.film }}
                    className="flex items-center gap-2 text-[0.85rem] text-paper/70"
                  >
                    <span className="text-signal">●</span>
                    You&rsquo;re on the call sheet. First note lands this Friday.
                  </motion.p>
                ) : (
                  <p className="text-[0.8rem] text-paper/35">
                    Unsubscribe anytime. We never share your address.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== *
 * Closing CTA — → /join
 * ================================================================== */

function ClosingCTA() {
  return (
    <section className="shell py-28 md:py-40">
      <Reveal>
        <p className="label">04 — Your first mark</p>
      </Reveal>
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
        <h2 className="font-display text-h1 leading-[0.95] tracking-tight lg:col-span-8">
          <MaskLines
            lines={["Reading is rehearsal.", "The register is the stage."]}
            lineClassName="block"
          />
        </h2>
        <div className="lg:col-span-4 lg:pb-2">
          <Reveal delay={0.1}>
            <p className="max-w-[36ch] text-lead text-graphite">
              Turn the notes into a career. Claim your entry on {SITE.name} and be found for the
              roles you actually fit.
            </p>
            <Link
              href="/join"
              data-cursor
              className="group mt-9 inline-flex items-center gap-3 rounded-[var(--radius)] bg-ink px-8 py-4 text-[0.95rem] font-medium text-paper transition-colors duration-500 hover:bg-signal"
            >
              Join the register
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
