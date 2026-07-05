"use client";

import { motion } from "motion/react";

// Roster data now lives in lib/content (safe to import from server components).
export { CASTING_ROSTER, rosterCard } from "@/lib/content";

/** Seeded silhouette geometry so every headshot looks like a different person. */
function silhouette(seed: number) {
  const type = seed % 5;
  const hair =
    type === 0 ? { rx: 20, ry: 21, dy: -4 } // short
    : type === 1 ? { rx: 27, ry: 27, dy: -7 } // curly / afro
    : type === 2 ? { rx: 22, ry: 31, dy: -2 } // long
    : type === 3 ? { rx: 18, ry: 18, dy: -1 } // cropped
    : { rx: 19, ry: 20, dy: -5 }; // updo
  const shoulder = 40 + (seed % 3) * 3;
  const bun = type === 4;
  const sideHair = type === 2; // long hair falls to shoulders
  return { hair, shoulder, bun, sideHair };
}

export default function PortraitFrame({
  name,
  role,
  age,
  tc,
  seed = 0,
  index,
  className,
}: {
  name: string;
  role: string;
  age?: string;
  tc?: string;
  seed?: number;
  index?: number;
  className?: string;
}) {
  const s = silhouette(seed || (index ?? 0) + 1);
  const g0 = 236 - (seed % 4) * 8;
  const g1 = 205 - (seed % 3) * 12;
  const idBg = `pf-bg-${seed}-${index ?? 0}`;
  const idSil = `pf-sil-${seed}-${index ?? 0}`;

  return (
    <motion.figure
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className={`group relative overflow-hidden border border-ink/12 bg-paper-pure ${className ?? ""}`}
      data-cursor
    >
      {/* portrait */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <svg viewBox="0 0 100 130" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={idBg} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={`rgb(${g0},${g0},${g0 - 4})`} />
              <stop offset="1" stopColor={`rgb(${g1},${g1},${g1 - 6})`} />
            </linearGradient>
            <linearGradient id={idSil} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a3a40" />
              <stop offset="1" stopColor="#17171b" />
            </linearGradient>
          </defs>
          <rect width="100" height="130" fill={`url(#${idBg})`} />
          <g
            fill={`url(#${idSil})`}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            style={{ transformOrigin: "50% 40%" }}
          >
            {/* shoulders */}
            <path d={`M${50 - s.shoulder} 130 Q50 ${96} ${50 + s.shoulder} 130 Z`} />
            {/* neck */}
            <rect x="43" y="78" width="14" height="20" rx="6" />
            {/* hair mass */}
            <ellipse cx="50" cy={54 + s.hair.dy} rx={s.hair.rx} ry={s.hair.ry} />
            {s.bun && <circle cx="50" cy="26" r="7.5" />}
            {s.sideHair && <path d="M28 55 Q26 92 40 100 L40 60 Z M72 55 Q74 92 60 100 L60 60 Z" />}
            {/* head */}
            <ellipse cx="50" cy="55" rx="17" ry="21" />
          </g>
          {/* soft vignette */}
          <rect width="100" height="130" fill="url(#pf-vig)" opacity="0.0" />
        </svg>

        {/* film sprockets on edges */}
        <Sprockets side="left" />
        <Sprockets side="right" />

        {/* corner registration marks */}
        <span className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-white/50" />
        <span className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-white/50" />

        {/* REC dot on hover */}
        <span className="absolute right-2 bottom-2 flex items-center gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          <span className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-white/80">reel</span>
        </span>
      </div>

      {/* slate caption */}
      <figcaption className="flex items-center justify-between gap-2 border-t border-ink/10 px-3 py-2.5">
        <div className="min-w-0">
          <div className="truncate text-[0.82rem] font-medium tracking-tight text-ink">{name}</div>
          <div className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-ash">
            {role}
            {age ? ` · ${age}` : ""}
          </div>
        </div>
        <span className="shrink-0 font-mono text-[0.55rem] tracking-[0.12em] text-mist">{tc ?? "—"}</span>
      </figcaption>
    </motion.figure>
  );
}

function Sprockets({ side }: { side: "left" | "right" }) {
  return (
    <div className={`pointer-events-none absolute top-0 h-full w-3 ${side === "left" ? "left-0" : "right-0"} flex flex-col items-center justify-around py-2`}>
      {Array.from({ length: 8 }).map((_, i) => (
        <span key={i} className="h-2 w-1.5 rounded-[1px] bg-black/15" />
      ))}
    </div>
  );
}
