"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { IRIS, IRIS_BLADE_INDICES, bladeBaseRotation } from "@/lib/iris";

/**
 * THE MEGA CUT — the film's centerpiece, dropped between the Manifesto and the
 * Register. One colossal word ("SEEN.", rhyming with the hero's "are seen.")
 * that the camera's IRIS OPENS ONTO mid-scroll: an aperture clip expands, the
 * word develops (blur→sharp), the ink lens-leaves swing outward and dissolve,
 * then the word drifts up and out as the next act arrives.
 *
 * The page opened by irising IN to white; this irises OPEN to a word — the loop
 * closed. Scroll-scrubbed via a PAUSED GSAP timeline whose progress is set from
 * getBoundingClientRect on Lenis' scroll (Lenis stays the sole scroll owner; no
 * rAF ticker, no gsap.ticker coupling). CSS `sticky` pins the frame — no JS pin.
 * Every animated property is a clip-path / filter / uniform group transform, so
 * there is no fragile per-blade transform-origin choreography. Reduced-motion
 * composes one open, sharp still. The word is visible by default, so it can
 * never end up stranded hidden.
 */
export default function MegaTitleCard({ word = "SEEN." }: { word?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const q = gsap.utils.selector(el);
    const wrap = q(".mega-clip")[0] as HTMLElement | undefined;
    const wordEl = q(".mega-word")[0] as HTMLElement | undefined;
    const blades = q(".mega-blades")[0]; // SVG <g> — GSAP accepts the Element as-is
    const sweep = q(".mega-sweep")[0];
    if (!wrap || !wordEl) return;

    let tl: gsap.core.Timeline;
    const ctx = gsap.context(() => {
      const state = { iris: 10, blur: 22 };
      const paint = () => {
        wrap.style.setProperty("--iris", `${state.iris}%`);
        wordEl.style.filter = `blur(${state.blur}px)`;
      };
      paint();

      tl = gsap.timeline({ paused: true });

      // 0.00→0.45 — the iris opens onto the word, which develops into focus
      tl.to(state, { iris: 145, blur: 0, duration: 0.45, ease: "power3.out", onUpdate: paint }, 0)
        .fromTo(wordEl, { scale: 0.9, opacity: 0.25, yPercent: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }, 0)
        // the ink lens-leaves swing outward and dissolve as the aperture clears
        .fromTo(blades ?? {}, { scale: 1, opacity: 0.92 }, { scale: 1.7, opacity: 0, duration: 0.5, ease: "power3.inOut", transformOrigin: "50% 50%" }, 0)
        // the academy sweep-hand ticks a quarter turn across the whole beat
        .fromTo(sweep ?? {}, { rotation: 0 }, { rotation: 90, duration: 1, ease: "none", transformOrigin: "50% 50%" }, 0)
        // 0.80→1.00 — hold, then the word drifts up and out as §5 arrives
        .to(wordEl, { yPercent: -16, opacity: 0, duration: 0.2, ease: "power2.in" }, 0.8);
    }, root);

    if (reduce) {
      tl!.progress(0.62); // a composed, open, in-focus still
      return () => ctx.revert();
    }

    const compute = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      tl.progress(p);
    };
    compute();

    const lenis = (window as unknown as { __lenis?: { on?: (e: string, cb: () => void) => void; off?: (e: string, cb: () => void) => void } }).__lenis;
    lenis?.on?.("scroll", compute);
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute, { passive: true });
    return () => {
      lenis?.off?.("scroll", compute);
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
      ctx.revert();
    };
  }, [word]);

  return (
    <section ref={root} aria-label={`Scene 04 — ${word.replace(/\.$/, "")}`} className="relative h-[175vh] bg-paper">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* corner slate — feeds the persistent HUD language */}
        <div className="pointer-events-none absolute left-[var(--gutter)] top-[calc(var(--nav-h)+1rem)] flex items-center gap-3">
          <span className="label">Scene 04</span>
          <span className="flex items-center gap-1.5">
            <span className="hud-rec inline-block h-1.5 w-1.5 rounded-full bg-signal" />
            <span className="label !text-signal/70">Take 01</span>
          </span>
        </div>

        {/* the aperture mechanism — ink lens-leaves on white */}
        <svg
          aria-hidden
          viewBox={`0 0 ${IRIS.viewBox} ${IRIS.viewBox}`}
          className="pointer-events-none absolute z-10 h-[min(78vmin,640px)] w-[min(78vmin,640px)]"
        >
          <g className="mega-blades">
            {IRIS_BLADE_INDICES.map((i) => (
              <polygon
                key={i}
                points={IRIS.bladePoints}
                fill="#0b0b0c"
                transform={`rotate(${bladeBaseRotation(i)} ${IRIS.center} ${IRIS.center})`}
              />
            ))}
          </g>
          {/* the academy sweep-hand, quarter-turning as the iris opens */}
          <g className="mega-sweep" style={{ transformOrigin: "50% 50%" }}>
            <line x1={IRIS.center} y1={IRIS.center} x2={IRIS.center} y2="14" stroke="#0b0b0c" strokeWidth="1.25" opacity="0.28" />
          </g>
        </svg>

        {/* the word, revealed through the expanding aperture. The fallback is OPEN
            (140%) so if JS never runs the word is fully visible — never stranded
            clipped; the effect closes it to 10% on mount to start the scrub. */}
        <div
          className="mega-clip relative z-0"
          style={{ clipPath: "circle(var(--iris, 140%) at 50% 50%)" }}
        >
          <h2 className="mega-word select-none px-6 text-center font-display leading-[0.82] tracking-[-0.03em] text-ink" style={{ fontSize: "var(--text-mega)" }}>
            {word}
          </h2>
        </div>
      </div>
    </section>
  );
}
