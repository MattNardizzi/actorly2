"use client";

import { CASTING_ROSTER } from "@/lib/content";

/**
 * A continuous strip of film running horizontally — sprocket holes top and
 * bottom, frames of the register scrolling through the gate. Used as a
 * cinematic divider between sections. Seamless loop via a duplicated track.
 */
export default function FilmStripBand({
  speed = 60,
  reverse = false,
  label = "NOW CASTING",
}: {
  speed?: number;
  reverse?: boolean;
  label?: string;
}) {
  const cells = [...CASTING_ROSTER, ...CASTING_ROSTER.slice(0, 4)];

  const Track = () => (
    <div className="flex shrink-0">
      {cells.map((c, i) => (
        <FilmCell key={i} seed={i + 1} name={c.name} role={c.role} tc={c.tc} />
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden bg-ink py-3">
      {/* floating label */}
      <div className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2">
        <span className="flex items-center gap-2 bg-ink/80 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.25em] text-paper/70 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          {label}
        </span>
      </div>
      <div
        className="flex w-max"
        style={{
          animation: `film-run-x ${speed}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <Track />
        <Track />
      </div>
    </div>
  );
}

function FilmCell({ seed, name, role, tc }: { seed: number; name: string; role: string; tc: string }) {
  const type = seed % 5;
  const hairR = type === 1 ? 14 : type === 2 ? 12 : 11;
  const hairDy = type === 1 ? -3 : -2;
  return (
    <div className="mx-[3px] flex w-[132px] shrink-0 flex-col gap-1.5 px-1">
      <Holes />
      <div className="relative overflow-hidden border border-paper/10 bg-[#151517]">
        <svg viewBox="0 0 100 120" className="h-[92px] w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="100" height="120" fill="#1e1e22" />
          <g fill="#4a4a52">
            <path d="M8 120 Q50 88 92 120 Z" />
            <rect x="43" y="72" width="14" height="18" rx="6" />
            <ellipse cx="50" cy={50 + hairDy} rx={hairR + 5} ry={hairR + 6} />
            <ellipse cx="50" cy="52" rx="15" ry="18" />
          </g>
        </svg>
        <div className="flex items-center justify-between border-t border-paper/10 px-1.5 py-1 font-mono text-[0.45rem] uppercase tracking-[0.12em] text-paper/55">
          <span className="truncate">{name}</span>
          <span className="shrink-0 pl-1 text-paper/35">{role}</span>
        </div>
      </div>
      <Holes />
    </div>
  );
}

function Holes() {
  return (
    <div className="flex items-center justify-between px-0.5">
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className="h-1.5 w-2 rounded-[1px] bg-paper/15" />
      ))}
    </div>
  );
}
