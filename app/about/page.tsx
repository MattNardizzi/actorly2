"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal, MaskLines, RevealStagger } from "@/components/cinematic/Reveal";
import Marquee from "@/components/cinematic/Marquee";
import HeroCamera from "@/components/home/HeroCamera";
import PortraitFrame from "@/components/cinematic/PortraitFrame";
import FilmStripBand from "@/components/cinematic/FilmStripBand";
import { EASE, inView } from "@/lib/motion";
import { SITE, STATS, TESTIMONIALS, JOB_CATEGORIES, CASTING_ROSTER } from "@/lib/content";

/* — The founding principles of the register — */
const VALUES = [
  {
    n: "I",
    t: "Talent first",
    d: "Every decision serves the performer on screen. A profile is a title card, not a spreadsheet row — reels, résumé and range presented with the weight the work deserves.",
  },
  {
    n: "II",
    t: "Clarity over clutter",
    d: "One clean register. No noise, no dead ends. Casting directors find exactly who they need; actors see only the roles they actually fit.",
  },
  {
    n: "III",
    t: "Made in Ireland",
    d: "Built for the Irish screen — its accents, its agents, its way of working. Not a foreign platform bolted on, but a home register, from Dublin outward.",
  },
  {
    n: "IV",
    t: "Fair & transparent",
    d: "Honest pricing. Casting joins free; actors pay for a real entry. You control your number, your privacy, and who reaches you.",
  },
] as const;

export default function AboutPage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const driftY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <>
      {/* (a) — Opener — */}
      <PageHeader
        scene="SCENE 07 — THE STUDIO"
        kicker="About"
        titleLines={["A new register", "for a new", "Irish screen."]}
        lead="Actorly gives Ireland's actors and casting directors a platform worthy of their work — the country's casting database, torn down and rebuilt from the ground up, so talent is presented properly and found in an instant."
        meta={[
          { k: "Home", v: SITE.region },
          { k: "Register", v: SITE.established.replace("EST. ", "") },
          { k: "Domain", v: SITE.domain },
          { k: "Contact", v: SITE.email },
        ]}
      />

      {/* — Ticker: the formats we serve — */}
      <div className="border-y border-line py-5 font-display text-[clamp(1.1rem,2.2vw,1.8rem)] text-ink/80">
        <Marquee items={[...JOB_CATEGORIES]} speed={44} />
      </div>

      {/* (b) — Manifesto — the craft motif runs beside the mission — */}
      <section className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">01 — The Mission</p>
        </Reveal>
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* words */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-h2 leading-[1] tracking-tight">
              <MaskLines
                lines={[
                  "Ireland's talent",
                  "deserved better than",
                  "a database.",
                ]}
                lineClassName="block"
              />
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <Reveal delay={0.1}>
                <p className="text-lead text-graphite">
                  For years the Irish industry made do with a listing built for
                  another era — cast, hire, move on. Functional, but never
                  worthy of the faces inside it.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="text-body text-graphite/80">
                  So we rebuilt it. Not a refresh, a reimagining: a clean, fast,
                  beautiful register where an actor&rsquo;s entry reads like a
                  title card and a casting director&rsquo;s search collapses two
                  days into twenty minutes.
                </p>
                <p className="mt-6 text-body text-graphite/80">
                  Upload a résumé and the profile builds itself. Get approved.
                  Be matched to the roles you fit — and nothing else. Everything
                  here is made for one screen: Ireland&rsquo;s.
                </p>
              </Reveal>
            </div>
          </div>
          {/* the craft motif — the camera, running */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative flex items-center justify-center">
              <span className="pointer-events-none absolute left-6 top-2 font-mono text-[0.55rem] uppercase tracking-[0.24em] text-ash">
                Roll · A01
              </span>
              <HeroCamera className="h-auto w-full max-w-[460px]" />
              <span className="pointer-events-none absolute bottom-2 right-6 font-mono text-[0.55rem] uppercase tracking-[0.24em] text-ash">
                24 fps
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* — The pivot: from → to (editorial contrast band) — */}
      <section ref={stageRef} className="border-y border-line bg-paper-pure">
        <div className="shell grid gap-px py-24 md:grid-cols-2 md:py-32">
          <Reveal className="md:pr-16">
            <p className="label text-ash">The old register</p>
            <p className="mt-6 max-w-[30ch] font-display text-h3 leading-[1.05] tracking-tight text-mist">
              Cast. Hire. A list you tolerated.
            </p>
            <p className="mt-6 max-w-[40ch] text-body text-graphite/70">
              A directory that treated a performer as a line item — hard to
              search, harder to shine in, indifferent to the craft it held.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="border-t border-line pt-10 md:border-l md:border-t-0 md:pl-16 md:pt-0">
            <p className="label text-signal">The new register</p>
            <motion.p
              style={{ y: driftY }}
              className="mt-6 max-w-[30ch] font-display text-h3 leading-[1.05] tracking-tight text-ink"
            >
              A stage every actor steps onto.
            </motion.p>
            <p className="mt-6 max-w-[40ch] text-body text-graphite">
              Presented properly. Found instantly. Priced fairly. The same
              names, finally given the platform their work always warranted.
            </p>
          </Reveal>
        </div>
      </section>

      {/* — The faces of the register — a contact sheet of who this is for — */}
      <section className="shell py-28 md:py-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="label">The faces of the register</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 max-w-[18ch] font-display text-h2 leading-[1] tracking-tight">
                The names behind the mission.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="hidden max-w-[34ch] sm:block">
            <p className="text-body text-graphite">
              Every entry a title card — headshot, range and timecode, presented
              with the weight the work deserves.
            </p>
          </Reveal>
        </div>
        <RevealStagger
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4"
          stagger={0.05}
        >
          {CASTING_ROSTER.slice(0, 8).map((c, i) => (
            <div key={c.name}>
              <PortraitFrame
                name={c.name}
                role={c.role}
                age={c.age}
                tc={c.tc}
                seed={i + 3}
                index={i}
              />
            </div>
          ))}
        </RevealStagger>
      </section>

      {/* — Film-strip divider — the register, running through the gate — */}
      <FilmStripBand label="The Register · Ireland" speed={72} />

      {/* (c) — Values — */}
      <section className="shell py-28 md:py-40">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label">02 — What we hold to</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-[14ch] font-display text-h2 leading-[1] tracking-tight">
                Four principles, one register.
              </h2>
            </Reveal>
          </div>
          <ol className="space-y-px lg:col-span-8">
            {VALUES.map((v, i) => (
              <Reveal key={v.n} delay={i * 0.06}>
                <li className="group grid grid-cols-[auto_1fr] gap-6 border-t border-line py-8 transition-colors last:border-b hover:bg-paper-pure md:gap-10">
                  <span className="font-mono text-[0.8rem] text-ash transition-colors group-hover:text-signal">
                    {v.n}
                  </span>
                  <div>
                    <h3 className="font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-none tracking-tight">
                      {v.t}
                    </h3>
                    <p className="mt-3 max-w-[54ch] text-body text-graphite">
                      {v.d}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* (d) — By the numbers — */}
      <section className="border-y border-line">
        <div className="shell pt-14">
          <Reveal>
            <p className="label">03 — By the numbers</p>
          </Reveal>
        </div>
        <div className="shell mt-8 grid grid-cols-2 divide-x divide-line lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.figure} delay={i * 0.05} className="px-6 py-14 first:pl-0">
              <div className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-none tracking-tight">
                {s.figure}
              </div>
              <p className="mt-4 max-w-[22ch] text-[0.9rem] text-graphite">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* (e) — Testimonials — */}
      <section className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">04 — From the set</p>
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col">
                <blockquote className="font-display text-[clamp(1.3rem,2vw,1.7rem)] leading-snug tracking-tight text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <div className="text-[0.95rem] font-medium">{t.name}</div>
                  <div className="label mt-1">{t.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* (f) — Closing CTA → /join — */}
      <section className="border-t border-line bg-ink text-paper">
        <div className="shell flex flex-col items-start gap-12 py-28 md:py-40 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <p className="label !text-paper/50">05 — Take your place</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-[16ch] font-display text-h2 leading-[1] tracking-tight">
                <MaskLines
                  lines={["Be on the register", "worthy of the work."]}
                  lineClassName="block"
                />
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[46ch] text-lead text-paper/60">
                {SITE.tagline} Join as an actor or a casting director — and
                help build the platform the Irish screen has been missing.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="flex flex-wrap items-center gap-4">
            <Link
              href="/join"
              data-cursor
              className="inline-flex rounded-[var(--radius)] bg-paper px-8 py-4 text-[0.9rem] font-medium text-ink transition-colors duration-500 hover:bg-signal hover:text-paper"
            >
              Join the register
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              data-cursor
              className="group inline-flex items-center gap-2 text-[0.9rem] font-medium text-paper/70 transition-colors hover:text-paper"
            >
              {SITE.email}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
