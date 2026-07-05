"use client";

import Link from "next/link";
import { FOOTER_NAV, SITE } from "@/lib/content";
import { Reveal } from "@/components/cinematic/Reveal";
import MagneticButton from "@/components/cinematic/MagneticButton";

export default function Footer() {
  return (
    <footer className="relative mt-px border-t border-line bg-ink text-paper">
      {/* CTA end-card */}
      <div className="shell py-24 md:py-36">
        <Reveal>
          <p className="label !text-paper/50">The last reel</p>
        </Reveal>
        <div className="mt-6 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <Reveal delay={0.05}>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
              Step into
              <br />
              the register.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3">
            <MagneticButton href="/join?role=actor" className="!bg-paper !text-ink hover:!bg-signal hover:!text-paper">
              Join as Actor
            </MagneticButton>
            <MagneticButton
              href="/join?role=casting"
              variant="outline"
              className="!border-paper/30 !text-paper hover:!bg-paper hover:!text-ink"
            >
              Join as Casting Director
            </MagneticButton>
          </Reveal>
        </div>
      </div>

      {/* link columns */}
      <div className="shell grid grid-cols-2 gap-x-8 gap-y-12 border-t border-paper/10 py-16 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" />
            <span className="text-[1.15rem] font-medium lowercase tracking-tight">{SITE.name.toLowerCase()}</span>
          </div>
          <p className="mt-4 max-w-[24ch] text-[0.9rem] text-paper/55">{SITE.tagline}</p>
        </div>
        {FOOTER_NAV.map((col) => (
          <nav key={col.title}>
            <p className="label !text-paper/40">{col.title}</p>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    data-cursor
                    className="text-[0.92rem] text-paper/70 transition-colors duration-300 hover:text-paper"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* giant end-title wordmark */}
      <div className="overflow-hidden border-t border-paper/10">
        <div className="shell py-8">
          <div className="select-none text-center font-display leading-none tracking-tight text-paper/[0.07]" style={{ fontSize: "clamp(4rem,20vw,20rem)" }}>
            actorly
          </div>
        </div>
      </div>

      {/* baseline */}
      <div className="shell flex flex-col items-center justify-between gap-3 border-t border-paper/10 py-6 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper/45 sm:flex-row">
        <span>© {new Date().getFullYear()} {SITE.name} · {SITE.region}</span>
        <span>Cast · Tape · Book</span>
        <span>{SITE.domain}</span>
      </div>
    </footer>
  );
}
