"use client";

import { cn } from "@/lib/utils";

/**
 * Seamless horizontal marquee. Renders two identical tracks and translates the
 * pair by -50%, so the loop is perfectly continuous. Pauses on hover.
 */
export default function Marquee({
  items,
  speed = 40,
  reverse = false,
  className,
  separator = "✦",
}: {
  items: string[];
  speed?: number;
  reverse?: boolean;
  className?: string;
  separator?: string;
}) {
  const Track = () => (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-10">
          <span className="whitespace-nowrap">{it}</span>
          <span className="text-signal/70">{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={cn("group flex overflow-hidden", className)}>
      <div
        className="flex min-w-max animate-[marquee_linear_infinite] group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        <Track />
        <Track />
      </div>
      <style>{`@keyframes marquee { to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}
