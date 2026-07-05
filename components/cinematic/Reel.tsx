"use client";

/** A vintage film reel that spins continuously. Pure SVG, crisp at any size. */
export default function Reel({
  size = 120,
  duration = 9,
  reverse = false,
  className,
  stroke = "currentColor",
}: {
  size?: number;
  duration?: number;
  reverse?: boolean;
  className?: string;
  stroke?: string;
}) {
  const holes = Array.from({ length: 6 });
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      style={{
        animation: `${reverse ? "reel-spin-rev" : "reel-spin"} ${duration}s linear infinite`,
        transformOrigin: "50% 50%",
      }}
    >
      <circle cx="60" cy="60" r="56" fill="none" stroke={stroke} strokeWidth="2" opacity="0.9" />
      <circle cx="60" cy="60" r="44" fill="none" stroke={stroke} strokeWidth="1" opacity="0.35" />
      <circle cx="60" cy="60" r="9" fill="none" stroke={stroke} strokeWidth="3" />
      {holes.map((_, i) => {
        const a = (Math.PI * 2 * i) / holes.length;
        const cx = Math.round((60 + Math.cos(a) * 34) * 100) / 100;
        const cy = Math.round((60 + Math.sin(a) * 34) * 100) / 100;
        return (
          <g key={i}>
            <line x1="60" y1="60" x2={cx} y2={cy} stroke={stroke} strokeWidth="1" opacity="0.25" />
            <circle cx={cx} cy={cy} r="11" fill="none" stroke={stroke} strokeWidth="2" />
          </g>
        );
      })}
    </svg>
  );
}
