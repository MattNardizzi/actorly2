"use client";

import { useEffect, useRef } from "react";
import { armReveal } from "@/components/cinematic/Reveal";

/**
 * END CREDITS — the page bookends its own film. After the testimonials roll, a
 * final title card DEVELOPS onto the emulsion (blur→sharp), punctuated by a tiny
 * iris-WINK: the intro's lens flood reprised in miniature. The camera that
 * rolled on 3·2·1 stops rolling here.
 *
 * One-shot, armed by the shared in-view trigger; never an infinite crawl (that
 * would fight Lenis). Lines are visible under reduced-motion (CSS), so nothing
 * is ever stranded hidden.
 */
export default function ClosingTitle({ kicker, lines }: { kicker?: string; lines: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return armReveal(el, 0.92, () => {
      el.querySelectorAll<HTMLElement>(".develop-line").forEach((l) => l.classList.add("develop-in"));
      el.querySelector<HTMLElement>(".wink")?.classList.add("wink-run");
    });
  }, []);

  return (
    <div ref={ref} className="mt-24 flex flex-col items-center text-center md:mt-36">
      <span aria-hidden className="wink mb-8 block h-3 w-3 rounded-full bg-ink" />
      {kicker && (
        <p className="label develop-line mb-5" style={{ ["--dev-delay" as string]: "0s" }}>
          {kicker}
        </p>
      )}
      <div className="font-display leading-[0.95] tracking-tight text-ink">
        {lines.map((line, i) => (
          <span
            key={i}
            className="develop-line block text-[clamp(2.2rem,6vw,5rem)]"
            style={{ ["--dev-delay" as string]: `${0.12 + i * 0.14}s` }}
          >
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}
