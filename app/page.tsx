"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import CameraIntro from "@/components/cinematic/CameraIntro";
import Hero from "@/components/home/Hero";
import HeroCamera from "@/components/home/HeroCamera";
import MegaTitleCard from "@/components/home/MegaTitleCard";
import Marquee from "@/components/cinematic/Marquee";
import FilmStripBand from "@/components/cinematic/FilmStripBand";
import PortraitFrame from "@/components/cinematic/PortraitFrame";
import { Reveal, MaskLines, RevealStagger } from "@/components/cinematic/Reveal";
import SlateLabel from "@/components/cinematic/SlateLabel";
import MagneticButton from "@/components/cinematic/MagneticButton";
import ClosingTitle from "@/components/cinematic/ClosingTitle";
import { CASTING_ROSTER } from "@/lib/content";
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
          <SlateLabel index={1}>The Register</SlateLabel>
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

      {/* — The Mega Cut: the iris opens onto one colossal word — */}
      <MegaTitleCard word="SEEN." />

      {/* — The Register: a contact sheet of real faces — */}
      <section className="shell pb-8 md:pb-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="label">The Register</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 max-w-[20ch] font-display text-h2 leading-[1] tracking-tight">
                Ireland&rsquo;s actors, on the record.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="hidden sm:block">
            <Link href="/for-casting-directors" data-cursor className="group inline-flex items-center gap-2 text-[0.9rem] font-medium text-ink">
              Browse the register
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>
        <RevealStagger className="rv-claw mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" stagger={0.055}>
          {CASTING_ROSTER.map((c, i) => (
            <div key={c.name}>
              <PortraitFrame name={c.name} role={c.role} age={c.age} tc={c.tc} seed={i + 1} index={i} />
            </div>
          ))}
        </RevealStagger>
      </section>

      {/* — Roll camera: the old-school camera, running — */}
      <section className="relative overflow-hidden border-y border-line">
        <div className="shell grid items-center gap-8 py-20 md:py-28 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="label">Roll Camera</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 max-w-[16ch] font-display text-h2 leading-[1] tracking-tight">
                Made by people who love the craft.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[44ch] text-lead text-graphite">
                Actorly is built for the Irish screen — a tool that treats a headshot like a title
                card and a self-tape like a scene. Lights, camera, cast.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
              <MagneticButton href="/join?role=actor" variant="solid" framed className="px-7 py-3.5">
                Join the register
              </MagneticButton>
              <MagneticButton href="/instacast" variant="outline" framed className="px-7 py-3.5">
                See Instacast
              </MagneticButton>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="flex items-center justify-center">
            <HeroCamera className="h-auto w-full max-w-[520px]" />
          </Reveal>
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
              <SlateLabel index={4} className="!text-paper/50">
                {INSTACAST.name}
              </SlateLabel>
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
            <Reveal delay={0.15} className="mt-10">
              <MagneticButton
                href="/instacast"
                variant="solid"
                framed
                frameTone="paper"
                className="bg-paper px-7 py-3.5 text-ink hover:bg-signal hover:text-paper"
              >
                How Instacast works
              </MagneticButton>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <PriceCard price={INSTACAST.single.price} unit={INSTACAST.single.unit} note={INSTACAST.single.note} />
            <PriceCard price={INSTACAST.unlimited.price} unit={INSTACAST.unlimited.unit} note={INSTACAST.unlimited.note} featured />
          </div>
        </div>
      </section>

      {/* — Film-strip divider — */}
      <FilmStripBand label="Now Casting · Ireland" speed={70} />

      {/* — Searchable by (cosmos-style grid) — */}
      <section className="shell py-28 md:py-40">
        <Reveal>
          <SlateLabel index={5}>Searchable by</SlateLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-[18ch] font-display text-h2 leading-[1] tracking-tight">
            Every actor, filtered to the one you need.
          </h2>
        </Reveal>
        <RevealStagger className="mt-14 flex flex-wrap gap-2.5" stagger={0.03}>
          {SEARCH_ATTRIBUTES.map((a) => (
            <span
              key={a.label}
              className="group inline-flex cursor-default rounded-full border border-line px-5 py-2.5 text-[0.95rem] text-graphite transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
              data-cursor
            >
              {a.label}
            </span>
          ))}
        </RevealStagger>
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
          <SlateLabel index={6}>From the set</SlateLabel>
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col">
                <blockquote className="font-display text-[clamp(1.3rem,2vw,1.7rem)] leading-snug tracking-tight text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                {/* a film credit: role slated left, name set right, leader-dotted */}
                <figcaption className="mt-6 flex items-baseline gap-3 border-t border-line pt-4">
                  <span className="label shrink-0">{t.role}</span>
                  <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-line" />
                  <span className="shrink-0 font-display text-[1.05rem] tracking-tight text-ink">{t.name}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* — The reel finishes: a title card develops in, and the lens winks — */}
        <ClosingTitle kicker="Roll Credits" lines={["Actorly", "Now Casting · Ireland"]} />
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
          <SlateLabel index={Number(index)}>{kicker}</SlateLabel>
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
