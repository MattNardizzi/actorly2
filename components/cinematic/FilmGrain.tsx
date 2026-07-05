"use client";

/**
 * Film grain overlay — fixed, non-interactive, whisper-subtle.
 * STATIC (no stepped flicker) so the stark-white field never "flashes".
 * Just enough texture to keep the white from feeling clinical.
 */
export default function FilmGrain({ opacity = 0.05 }: { opacity?: number }) {
  const svg = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
      <filter id='n'>
        <feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/>
        <feColorMatrix type='saturate' values='0'/>
      </filter>
      <rect width='100%' height='100%' filter='url(#n)'/>
    </svg>`,
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9998] mix-blend-multiply"
      style={{
        backgroundImage: `url("data:image/svg+xml,${svg}")`,
        backgroundSize: "160px 160px",
        opacity,
      }}
    />
  );
}
