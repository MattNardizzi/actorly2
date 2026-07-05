"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import CameraIntro from "@/components/cinematic/CameraIntro";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/cinematic/Marquee";
import { Reveal, MaskLines } from "@/components/cinematic/Reveal";
import { EASE, inView } from "@/lib/motion";
import {
  JOB_CATEGORIES,
  SEARCH_ATTRIBUTES,
  STATS,
  TESTIMONIALS,
  ACTOR_STEPS,
  CASTING_STEPS,
  INSTACAST,
} from "@/lib/content";

export default function Home() {
  const [introDone, setIntroDone] = useState(false);
  const handleIntroDone = useCallback(() => setIntroDone(true), []);

  // Safety net: reveal the hero even if the intro never signals completion.
  useEffect(() => {
    const t = setTimeout(() => setIntroDone(true), 5500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <CameraIntro onDone={handleIntroDone} />
      <Hero introDone={introDone} />

      {/* — Ticker: the eleven formats — */}
      <div className="border-y border-line py-5 font-display text-[clamp(1.1rem,2.2vw,1.8rem)] text-ink/80">
        <Marquee items={[...JOB_CATEGORIES]} speed={48} />
      </div>

      {/* — Manifesto — */}
      <section className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">01 — The Register</p>
        </Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <h2 className="font-display text-h2 leading-[1] tracking-tight lg:col-span-8">
            <MaskLines
              lines={["One register for every", "professional Irish actor —", "and every casting director", "searching for them."]}
              lineClassName="block"
            />
          </h2>
          <div className="lg:col-span-4 lg:pt-3">
            <Reveal delay={0.1}>
              <p className="text-lead text-graphite">
                Actorly rebuilds Ireland&rsquo;s casting database from the ground up: a clean,
                fast, beautiful place where talent is presented properly and found instantly.
              </p>
              <p className="mt-6 text-body text-graphite/80">
                Upload your résumé and your profile builds itself. Get approved. Be matched to the
                roles you actually fit — nothing else.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* — Audience split — */}
      <section className="border-t border-line">
        <AudiencePanel
          index="02"
          kicker="For Actors"
          title="Your entry on the register."
          body="Headshot, reels, résumé, training, skills, languages, accents — everything a casting director needs, presented like a title card. Control who reaches your number. Apply in one click."
          steps={ACTOR_STEPS}
          href="/for-actors"
          cta="Explore for actors"
        />
        <AudiencePanel
          index="03"
          kicker="For Casting Directors"
          title="Find anyone. Cast from one screen."
          body="Search the whole register by any attribute. Post a job and route it to the right actors. Copy agent BCC lists. Shortlist, rate, request self-tapes — all from your dashboard."
          steps={CASTING_STEPS}
          href="/for-casting-directors"
          cta="Explore for casting"
          flip
        />
      </section>

      {/* — Instacast teaser — */}
      <section className="border-t border-line bg-ink text-paper">
        <div className="shell grid gap-12 py-28 md:py-40 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal>
              <p className="label !text-paper/50">04 — {INSTACAST.name}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-h2 leading-[1] tracking-tight">
                {INSTACAST.line}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[46ch] text-lead text-paper/60">
                Record your self-tape at home and deliver it straight into the casting director&rsquo;s
                dashboard — attached to the exact role. No dropboxes. No chase.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <Link
                href="/instacast"
                data-cursor
                className="mt-10 inline-flex rounded-[var(--radius)] bg-paper px-7 py-3.5 text-[0.9rem] font-medium text-ink transition-colors duration-500 hover:bg-signal hover:text-paper"
              >
                How Instacast works
              </Link>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <PriceCard price={INSTACAST.single.price} unit={INSTACAST.single.unit} note={INSTACAST.single.note} />
            <PriceCard price={INSTACAST.unlimited.price} unit={INSTACAST.unlimited.unit} note={INSTACAST.unlimited.note} featured />
          </div>
        </div>
      </section>

      {/* — Searchable by (cosmos-style grid) — */}
      <section className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">05 — Searchable by</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-[18ch] font-display text-h2 leading-[1] tracking-tight">
            Every actor, filtered to the one you need.
          </h2>
        </Reveal>
        <motion.ul
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.03 } } }}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-14 flex flex-wrap gap-2.5"
        >
          {SEARCH_ATTRIBUTES.map((a) => (
            <motion.li
              key={a.label}
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE.film } } }}
              className="group cursor-default rounded-full border border-line px-5 py-2.5 text-[0.95rem] text-graphite transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
              data-cursor
            >
              {a.label}
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* — Stats — */}
      <section className="border-y border-line">
        <div className="shell grid grid-cols-2 divide-x divide-line lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.figure} delay={i * 0.05} className="px-6 py-14 first:pl-0">
              <div className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-none tracking-tight">{s.figure}</div>
              <p className="mt-4 max-w-[22ch] text-[0.9rem] text-graphite">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* — Testimonials — */}
      <section className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">06 — From the set</p>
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
    </>
  );
}

/* ---------- local section pieces ---------- */

function AudiencePanel({
  index,
  kicker,
  title,
  body,
  steps,
  href,
  cta,
  flip,
}: {
  index: string;
  kicker: string;
  title: string;
  body: string;
  steps: readonly { n: string; t: string; d: string }[];
  href: string;
  cta: string;
  flip?: boolean;
}) {
  return (
    <div className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-2 lg:items-start">
      <div className={flip ? "lg:order-2" : ""}>
        <Reveal>
          <p className="label">{index} — {kicker}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-[14ch] font-display text-h2 leading-[1] tracking-tight">{title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-[44ch] text-lead text-graphite">{body}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <Link
            href={href}
            data-cursor
            className="group mt-10 inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink"
          >
            {cta}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>
      </div>
      <ol className={`space-y-px ${flip ? "lg:order-1" : ""}`}>
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.06}>
            <li className="group grid grid-cols-[auto_1fr] gap-6 border-t border-line py-6 transition-colors last:border-b hover:bg-paper-pure">
              <span className="font-mono text-[0.75rem] text-ash">{s.n}</span>
              <div>
                <h3 className="text-[1.05rem] font-medium tracking-tight">{s.t}</h3>
                <p className="mt-1.5 text-[0.92rem] text-graphite">{s.d}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function PriceCard({ price, unit, note, featured }: { price: string; unit: string; note: string; featured?: boolean }) {
  return (
    <Reveal>
      <div
        className={`flex h-full flex-col justify-between rounded-[var(--radius)] border p-6 ${
          featured ? "border-signal/40 bg-signal/[0.06]" : "border-paper/15 bg-paper/[0.03]"
        }`}
      >
        <div className="flex items-baseline gap-2">
          <span className="font-display text-[3rem] leading-none">{price}</span>
          <span className="label !text-paper/50">{unit}</span>
        </div>
        <p className="mt-8 text-[0.9rem] text-paper/60">{note}</p>
      </div>
    </Reveal>
  );
}
