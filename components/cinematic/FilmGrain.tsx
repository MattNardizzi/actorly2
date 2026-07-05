"use client";

/**
 * Film grain overlay — fixed, non-interactive, sits above everything.
 * An SVG feTurbulence tile animated in 8 discrete "frames" to mimic the
 * 24fps shimmer of exposed film stock. On the warm-white paper it reads as
 * texture, not noise. Kept subtle (multiply blend, low opacity).
 */
export default function FilmGrain({ opacity = 0.32 }: { opacity?: number }) {
  const svg = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'>
      <filter id='n'>
        <feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/>
        <feColorMatrix type='saturate' values='0'/>
      </filter>
      <rect width='100%' height='100%' filter='url(#n)'/>
    </svg>`,
  );

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9998] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,${svg}")`,
          backgroundSize: "140px 140px",
          opacity,
          animation: "grain 0.55s steps(1) infinite",
          willChange: "transform",
        }}
      />
      <style>{`
        @keyframes grain {
          0%   { transform: translate(0,0); }
          12%  { transform: translate(-4%,3%); }
          25%  { transform: translate(3%,-5%); }
          37%  { transform: translate(-6%,2%); }
          50%  { transform: translate(5%,4%); }
          62%  { transform: translate(-3%,-4%); }
          75%  { transform: translate(4%,5%); }
          87%  { transform: translate(-5%,-2%); }
          100% { transform: translate(0,0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .grain-static { animation: none !important; }
        }
      `}</style>
    </>
  );
}
