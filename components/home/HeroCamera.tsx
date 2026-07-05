"use client";

/**
 * The homepage hero visual — a vintage hand-cranked movie camera, drawn as a
 * bold charcoal graphic on stark white. Magazines spin, the crank turns, a soft
 * projected beam gently flickers (never flashes), and a film festoon sways.
 * Pure SVG + CSS keyframes, so it stays crisp at any size and respects
 * prefers-reduced-motion.
 */
export default function HeroCamera({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 480"
      className={className}
      fill="none"
      aria-hidden
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="hc-beam" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#0b0b0c" stopOpacity="0.14" />
          <stop offset="0.6" stopColor="#0b0b0c" stopOpacity="0.05" />
          <stop offset="1" stopColor="#0b0b0c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hc-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c1c22" />
          <stop offset="1" stopColor="#0b0b0c" />
        </linearGradient>
        <radialGradient id="hc-lens" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3a3a44" />
          <stop offset="0.7" stopColor="#111114" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
      </defs>

      {/* projected light beam (points left toward the headline) */}
      <polygon
        points="150,250 -220,90 -220,410"
        fill="url(#hc-beam)"
        style={{ animation: "light-flicker 4.2s ease-in-out infinite" }}
      />

      {/* tripod */}
      <g stroke="#0b0b0c" strokeWidth="6" strokeLinecap="round">
        <line x1="270" y1="330" x2="205" y2="470" />
        <line x1="290" y1="330" x2="360" y2="470" />
        <line x1="280" y1="335" x2="282" y2="452" />
        <line x1="240" y1="392" x2="322" y2="392" strokeWidth="4" opacity="0.5" />
      </g>
      <circle cx="280" cy="330" r="12" fill="#0b0b0c" />

      {/* film festoon hanging from the rear magazine */}
      <g style={{ transformBox: "fill-box", transformOrigin: "center top", animation: "float-soft 5s ease-in-out infinite" }}>
        <path d="M360 150 Q430 210 402 300 Q392 330 360 320" stroke="#0b0b0c" strokeWidth="14" fill="none" opacity="0.9" />
        <path d="M360 150 Q430 210 402 300 Q392 330 360 320" stroke="#fff" strokeWidth="2" strokeDasharray="2 10" fill="none" opacity="0.5" />
      </g>

      {/* camera body */}
      <rect x="150" y="165" width="230" height="165" rx="16" fill="url(#hc-body)" stroke="#0b0b0c" strokeWidth="2" />
      <rect x="168" y="188" width="120" height="80" rx="8" fill="none" stroke="#3a3a44" strokeWidth="2" opacity="0.6" />
      {/* REC light */}
      <circle cx="300" cy="205" r="7" fill="#e63329">
        <animate attributeName="opacity" values="1;0.35;1" dur="1.8s" repeatCount="indefinite" />
      </circle>
      <text x="315" y="210" fill="#fff" fontFamily="monospace" fontSize="12" opacity="0.55" letterSpacing="2">REC</text>

      {/* two magazines (spin) */}
      <Magazine cx={218} cy={128} r={66} dur={11} />
      <Magazine cx={330} cy={128} r={66} dur={9} reverse />

      {/* lens barrel (front, pointing left) */}
      <g>
        <rect x="96" y="212" width="58" height="66" rx="8" fill="#14141a" stroke="#0b0b0c" strokeWidth="2" />
        <ellipse cx="104" cy="245" rx="26" ry="40" fill="url(#hc-lens)" stroke="#0b0b0c" strokeWidth="2" />
        <ellipse cx="104" cy="245" rx="15" ry="26" fill="#000" />
        <ellipse cx="99" cy="236" rx="5" ry="9" fill="#4a4a55" opacity="0.7" />
      </g>

      {/* hand crank (spins) */}
      <g style={{ transformBox: "fill-box", transformOrigin: "center", animation: "reel-spin 2.2s linear infinite" }}>
        <circle cx="392" cy="250" r="30" fill="#14141a" stroke="#0b0b0c" strokeWidth="2" />
        <circle cx="392" cy="250" r="7" fill="#3a3a44" />
        <line x1="392" y1="250" x2="392" y2="226" stroke="#5a5a66" strokeWidth="6" strokeLinecap="round" />
        <circle cx="392" cy="222" r="8" fill="#6a6a76" stroke="#0b0b0c" strokeWidth="2" />
      </g>
    </svg>
  );
}

function Magazine({ cx, cy, r, dur, reverse }: { cx: number; cy: number; r: number; dur: number; reverse?: boolean }) {
  const holes = Array.from({ length: 6 });
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="url(#hc-body)" stroke="#0b0b0c" strokeWidth="2" />
      <g style={{ transformBox: "fill-box", transformOrigin: "center", animation: `${reverse ? "reel-spin-rev" : "reel-spin"} ${dur}s linear infinite` }}>
        {/* a group centered on the magazine so fill-box center == (cx,cy) */}
        <circle cx={cx} cy={cy} r={r - 10} fill="none" stroke="#3a3a44" strokeWidth="1.5" opacity="0.5" />
        <circle cx={cx} cy={cy} r="9" fill="#3a3a44" />
        {holes.map((_, i) => {
          const a = (Math.PI * 2 * i) / holes.length;
          const hx = Math.round((cx + Math.cos(a) * (r - 26)) * 100) / 100;
          const hy = Math.round((cy + Math.sin(a) * (r - 26)) * 100) / 100;
          return (
            <g key={i}>
              <line x1={cx} y1={cy} x2={hx} y2={hy} stroke="#3a3a44" strokeWidth="1.5" opacity="0.4" />
              <circle cx={hx} cy={hy} r="12" fill="#0b0b0c" stroke="#3a3a44" strokeWidth="1.5" />
            </g>
          );
        })}
      </g>
    </g>
  );
}
