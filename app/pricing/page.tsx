"use client";

import Link from "next/link";
import { motion } from "motion/react";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal, MaskLines, RevealStagger } from "@/components/cinematic/Reveal";
import Accordion from "@/components/cinematic/Accordion";
import Reel from "@/components/cinematic/Reel";
import FilmStripBand from "@/components/cinematic/FilmStripBand";
import PortraitFrame from "@/components/cinematic/PortraitFrame";
import { EASE, inView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { PRICING, FAQ, SITE, CASTING_ROSTER } from "@/lib/content";

/* — what every membership carries, regardless of tier — */
const INCLUDED = [
  { k: "A", label: "The register standard", note: "Every entry is reviewed and approved before it goes live." },
  { k: "B", label: "One Irish screen", note: "Actors and casting directors on the same clean surface." },
  { k: "C", label: "Instacast pipeline", note: "Self-tapes delivered straight into the dashboard, per role." },
  { k: "D", label: "Privacy by default", note: "You control your number, your messages, your notifications." },
] as const;

export default function PricingPage() {
  return (
    <>
      <PageHeader
        scene="SCENE 06 — THE TERMS"
        kicker="Pricing"
        titleLines={["Simple terms.", "Serious tools."]}
        lead="No auctions, no hidden reels, no pay-to-be-seen. Actors hold a professional register entry for a flat monthly fee. Casting directors join free. Instacast is priced per tape, or unlimited for a year."
        meta={[
          { k: "Actors", v: "€12 / mo" },
          { k: "Casting", v: "Free" },
          { k: "Instacast", v: "€50 / yr" },
          { k: "Region", v: SITE.region },
        ]}
      />

      {/* — 01 · The three tiers — */}
      <section className="shell pb-28 md:pb-40">
        <div className="flex items-start justify-between gap-6">
          <div>
            <Reveal>
              <p className="label">01 — Memberships</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-[16ch] font-display text-h2 leading-[1] tracking-tight">
                Three ways onto the register.
              </h2>
            </Reveal>
          </div>
          {/* small spinning reel motif — a quiet cinematic mark */}
          <Reveal delay={0.1} className="hidden shrink-0 pt-1 sm:block">
            <div className="flex items-center gap-3 text-ink/70">
              <Reel size={64} duration={14} stroke="currentColor" className="opacity-80" />
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-ash">
                Roll<br />camera
              </span>
            </div>
          </Reveal>
        </div>

        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-16 grid gap-4 lg:grid-cols-3"
        >
          {PRICING.map((tier) => (
            <PriceTier key={tier.id} tier={tier} />
          ))}
        </motion.div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-[60ch] text-[0.9rem] text-graphite">
            Prices in euro, VAT where applicable. Instacast Unlimited replaces the €5 per-tape
            processing fee for a full twelve months — built for actors taping every week.
          </p>
        </Reveal>
      </section>

      {/* — 02 · What every tier carries (dark contrast band) — */}
      <section className="border-y border-line bg-ink text-paper">
        <div className="shell grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label !text-paper/50">02 — What&rsquo;s included</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-h2 leading-[1] tracking-tight">
                <MaskLines lines={["One standard,", "held for", "everyone."]} lineClassName="block" />
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[40ch] text-lead text-paper/60">
                Whatever you pay — or don&rsquo;t — the register behaves the same. Reviewed entries,
                relevant matches, and control over who reaches you.
              </p>
            </Reveal>
          </div>

          <ol className="lg:col-span-8 lg:pt-2">
            {INCLUDED.map((row, i) => (
              <Reveal key={row.k} delay={i * 0.06}>
                <li className="grid grid-cols-[auto_1fr] gap-6 border-t border-paper/15 py-6 first:border-t-0 sm:grid-cols-[auto_18ch_1fr] sm:items-baseline">
                  <span className="font-mono text-[0.72rem] text-paper/40">{row.k}</span>
                  <h3 className="text-[1.05rem] font-medium tracking-tight text-paper">{row.label}</h3>
                  <p className="text-[0.92rem] text-paper/55">{row.note}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* — 03 · Comparison strip — */}
      <section className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">03 — At a glance</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-[18ch] font-display text-h2 leading-[1] tracking-tight">
            Read across, decide in a line.
          </h2>
        </Reveal>

        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-y border-line">
                <th className="py-5 pr-6 align-bottom">
                  <span className="label">Membership</span>
                </th>
                {PRICING.map((tier) => (
                  <th key={tier.id} className="py-5 pr-6 align-bottom">
                    <div className="font-display text-[1.4rem] leading-none tracking-tight text-ink">
                      {tier.name}
                    </div>
                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span
                        className={cn(
                          "font-display text-[1.6rem] leading-none",
                          tier.featured ? "text-signal" : "text-ink"
                        )}
                      >
                        {tier.price}
                      </span>
                      <span className="label">{tier.cadence}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row, i) => (
                <tr
                  key={row.label}
                  className={cn("border-b border-line", i % 2 === 1 && "bg-paper-pure")}
                >
                  <th scope="row" className="py-4 pr-6 text-[0.9rem] font-medium text-graphite">
                    {row.label}
                  </th>
                  {(["actor", "casting", "instacast"] as const).map((id) => (
                    <td key={id} className="py-4 pr-6 text-[0.92rem] text-ink">
                      <Cell value={row[id]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* — Film-strip divider between the tiers and the FAQ — */}
      <FilmStripBand label="On the register · Ireland" speed={78} />

      {/* — 04 · FAQ — */}
      <section className="border-t border-line">
        <div className="shell grid gap-12 py-28 md:py-40 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label">04 — Questions</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-[12ch] font-display text-h2 leading-[1] tracking-tight">
                The fine print, plainly.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[36ch] text-lead text-graphite">
                Everything about approval, self-tapes, agents and privacy — answered without the
                small type.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-8 lg:pt-2">
            <Reveal delay={0.1}>
              <Accordion items={FAQ} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* — 05 · Closing CTA → /join — */}
      <section className="border-t border-line bg-ink text-paper">
        <div className="shell flex flex-col items-start gap-10 py-28 text-left md:py-40">
          <Reveal>
            <p className="label !text-paper/50">05 — {SITE.established}</p>
          </Reveal>
          <h2 className="max-w-[16ch] font-display text-h1 leading-[0.95] tracking-tight">
            <MaskLines lines={["Take your place", "on the register."]} lineClassName="block" />
          </h2>
          <Reveal delay={0.1}>
            <p className="max-w-[46ch] text-lead text-paper/60">
              {SITE.descriptor} Join in minutes — actors and casting directors both start here.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/join"
                data-cursor
                className="inline-flex rounded-[var(--radius)] bg-paper px-8 py-4 text-[0.9rem] font-medium text-ink transition-colors duration-500 hover:bg-signal hover:text-paper"
              >
                Join Actorly
              </Link>
              <Link
                href="/instacast"
                data-cursor
                className="group inline-flex items-center gap-2 text-[0.9rem] font-medium text-paper/70 transition-colors duration-300 hover:text-paper"
              >
                See Instacast
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Reveal>

          {/* — a thin contact-sheet row: the faces you join — */}
          <div className="w-full">
            <Reveal delay={0.2}>
              <p className="label !text-paper/50">Join the register</p>
            </Reveal>
            <RevealStagger
              className="mt-6 grid w-full grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-[560px]"
              stagger={0.06}
            >
              {CASTING_ROSTER.slice(0, 4).map((c, i) => (
                <div key={c.name}>
                  <PortraitFrame name={c.name} role={c.role} age={c.age} tc={c.tc} seed={i + 3} index={i} />
                </div>
              ))}
            </RevealStagger>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- local section pieces ---------- */

type Tier = (typeof PRICING)[number];

function PriceTier({ tier }: { tier: Tier }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 34 },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE.film } },
      }}
      className={cn(
        "flex h-full flex-col rounded-[var(--radius)] border p-8 transition-colors duration-500 md:p-10",
        tier.featured
          ? "border-signal/40 bg-signal/[0.05]"
          : "border-line bg-paper-pure hover:border-ink"
      )}
    >
      <div className="flex items-center justify-between">
        <span className="label">{tier.name}</span>
        {tier.featured && (
          <span className="inline-flex items-center gap-2 rounded-full border border-signal/40 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            No fee
          </span>
        )}
      </div>

      <div className="mt-8 flex items-baseline gap-2">
        <span
          className={cn(
            "font-display text-[clamp(2.8rem,5vw,3.6rem)] leading-none tracking-tight",
            tier.featured ? "text-signal" : "text-ink"
          )}
        >
          {tier.price}
        </span>
        <span className="label">{tier.cadence}</span>
      </div>

      <p className="mt-6 max-w-[34ch] text-[0.95rem] text-graphite">{tier.blurb}</p>

      <ul className="mt-8 flex-1 space-y-px border-t border-line">
        {tier.features.map((f) => (
          <li key={f} className="grid grid-cols-[auto_1fr] gap-3 border-b border-line py-3.5">
            <span
              aria-hidden
              className={cn(
                "mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full",
                tier.featured ? "bg-signal" : "bg-ink"
              )}
            />
            <span className="text-[0.9rem] leading-snug text-ink">{f}</span>
          </li>
        ))}
      </ul>

      <Link
        href={tier.href}
        data-cursor
        className={cn(
          "mt-8 inline-flex justify-center rounded-[var(--radius)] px-7 py-3.5 text-[0.9rem] font-medium transition-colors duration-500",
          tier.featured
            ? "bg-signal text-paper hover:bg-signal-dim"
            : "bg-ink text-paper hover:bg-signal"
        )}
      >
        {tier.cta}
      </Link>
    </motion.div>
  );
}

/* — comparison rows: a boolean/text value per tier — */
type CellValue = true | false | string;

const COMPARISON: {
  label: string;
  actor: CellValue;
  casting: CellValue;
  instacast: CellValue;
}[] = [
  { label: "Register profile", actor: true, casting: false, instacast: true },
  { label: "Search the register", actor: false, casting: true, instacast: false },
  { label: "Apply to matched jobs", actor: true, casting: false, instacast: true },
  { label: "Post jobs & route to talent", actor: false, casting: true, instacast: false },
  { label: "Agent BCC copy-lists", actor: false, casting: true, instacast: false },
  { label: "Self-tape delivery", actor: "€5 / tape", casting: true, instacast: "Unlimited" },
  { label: "Rate & shortlist 1–6", actor: false, casting: true, instacast: false },
  { label: "Billing", actor: "Monthly", casting: "Free", instacast: "Yearly" },
];

function Cell({ value }: { value: CellValue }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-2 text-ink">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-signal" />
        Yes
      </span>
    );
  }
  if (value === false) {
    return (
      <span aria-hidden className="inline-block h-px w-5 bg-mist align-middle">
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className="text-ink">{value}</span>;
}
