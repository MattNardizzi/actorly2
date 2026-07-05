"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { gsap } from "gsap";

/**
 * THE ENTRANCE — a vintage movie-camera boot sequence.
 *
 * We look through the lens of an old hand-cranked camera. The magazines spin,
 * the crank turns, an Academy leader counts 3·2·1 inside the aperture, then the
 * iris blades open and a white disc floods out of the lens to fill the screen —
 * seamlessly becoming the stark-white homepage.
 *
 * Robustness: the "played" flag is written on COMPLETION (so a StrictMode-killed
 * first run doesn't skip the real one), the timeline runs from a plain effect +
 * gsap.context, and a safety timeout guarantees onDone always fires.
 */
export default function CameraIntro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const finished = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    try {
      sessionStorage.setItem("actorly:intro", "1");
    } catch {}
    setGone(true);
    onDoneRef.current();
    // Hand the frame off to the persistent HUD so its timecode picks up exactly
    // where the intro's 0000-counter left off (see components/cinematic/FilmHUD).
    try {
      window.dispatchEvent(new CustomEvent("actorly:introdone"));
    } catch {}
  }, []);

  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const force = new URLSearchParams(window.location.search).has("intro");
    const seen = (() => {
      try {
        return sessionStorage.getItem("actorly:intro");
      } catch {
        return null;
      }
    })();
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;

    if (!force && (reduce || seen)) {
      finish();
      return;
    }

    lenis?.stop();
    let safety = 0;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);

      // continuous mechanics
      gsap.to(q(".reel"), { rotation: 360, transformOrigin: "50% 50%", duration: 2.4, ease: "none", repeat: -1 });
      gsap.to(q(".crank"), { rotation: 360, transformOrigin: "50% 50%", duration: 1.1, ease: "none", repeat: -1 });
      gsap.to(q(".sweep"), { rotation: 360, transformOrigin: "50% 50%", duration: 1, ease: "none", repeat: -1 });

      const weave = gsap.to(q(".gate"), {
        x: () => gsap.utils.random(-3, 3),
        y: () => gsap.utils.random(-3, 3),
        duration: 0.08,
        repeat: -1,
        repeatRefresh: true,
        ease: "none",
      });

      const counter = { v: 0 };
      const counterEl = q(".counter")[0] as HTMLElement | undefined;
      gsap.to(counter, {
        v: 96,
        duration: 3.4,
        ease: "none",
        onUpdate: () => {
          if (counterEl) counterEl.textContent = String(Math.floor(counter.v)).padStart(4, "0");
        },
      });

      const done = () => {
        weave.kill();
        lenis?.start();
        finish();
      };

      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" }, onComplete: done });

      tl.from(q(".scene"), { autoAlpha: 0, duration: 0.5 })
        .from(q(".camera"), { scale: 0.82, autoAlpha: 0, duration: 0.9, ease: "power4.out" }, "<")
        .from(q(".hud"), { autoAlpha: 0, duration: 0.6 }, "-=0.4");

      const nums = q(".num");
      nums.forEach((n, i) => {
        tl.fromTo(
          n,
          { autoAlpha: 0, scale: 1.6, filter: "blur(8px)" },
          { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.28, ease: "power2.out" },
          0.7 + i * 0.72,
        ).to(n, { autoAlpha: 0, scale: 0.7, duration: 0.28, ease: "power2.in" }, 0.7 + i * 0.72 + 0.44);
      });

      tl.to(q(".vignette"), { opacity: 0.55, duration: 0.06, repeat: 9, yoyo: true, ease: "none" }, 0.9);

      tl.addLabel("open", 2.95)
        .to(q(".flash"), { opacity: 1, duration: 0.09, ease: "power2.in" }, "open")
        .to(q(".camera"), { scale: 1.35, duration: 1.2, ease: "power2.in" }, "open")
        .to(q(".blade"), { rotation: (i) => (i % 2 ? 46 : -46), transformOrigin: "50% 100%", duration: 0.7, ease: "power3.inOut" }, "open+=0.04")
        .to(q(".flash"), { opacity: 0, duration: 0.4 }, "open+=0.16")
        .fromTo(q(".iris"), { scale: 0 }, { scale: 46, duration: 0.95, ease: "power3.inOut" }, "open+=0.12")
        .to(q(".hud, .camera"), { autoAlpha: 0, duration: 0.4 }, "open+=0.4")
        .to(q(".scene"), { backgroundColor: "#ffffff", duration: 0.3 }, "open+=0.7");

      skipRef.current = () => {
        tl.pause();
        gsap.to(q(".iris"), { scale: 46, duration: 0.5, ease: "power3.inOut", onComplete: done });
      };
    }, root);

    safety = window.setTimeout(() => {
      lenis?.start();
      finish();
    }, 7000);

    return () => {
      ctx.revert();
      if (safety) clearTimeout(safety);
    };
  }, [finish]);

  if (gone) return null;

  const blades = Array.from({ length: 7 });

  return (
    <div ref={root} className="fixed inset-0 z-[10000] overflow-hidden" aria-hidden>
      <div className="scene absolute inset-0 flex items-center justify-center bg-[#0b0b0c] text-[#ffffff]">
        <FilmStrip side="left" />
        <FilmStrip side="right" />

        <div className="hud pointer-events-none absolute inset-0 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-[#ffffff]/70">
          <div className="absolute left-6 top-6">Actorly · Reel 01</div>
          <div className="absolute right-6 top-6">Dublin · 24 FPS</div>
          <div className="absolute bottom-6 left-6 flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#e63329]" /> REC
          </div>
          <div className="absolute bottom-6 right-6">
            FRAME <span className="counter">0000</span>
          </div>
        </div>

        <div className="gate relative">
          <div className="camera relative">
            <VintageCamera />
            <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[168px] w-[168px] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <svg className="sweep absolute h-[168px] w-[168px]" viewBox="0 0 168 168">
                <line x1="84" y1="84" x2="84" y2="8" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
              </svg>
              <svg className="absolute h-[168px] w-[168px]" viewBox="0 0 168 168">
                <line x1="84" y1="0" x2="84" y2="168" stroke="#ffffff" strokeWidth="0.75" opacity="0.25" />
                <line x1="0" y1="84" x2="168" y2="84" stroke="#ffffff" strokeWidth="0.75" opacity="0.25" />
                <circle cx="84" cy="84" r="60" fill="none" stroke="#ffffff" strokeWidth="0.75" opacity="0.35" />
              </svg>
              {["3", "2", "1"].map((n) => (
                <div key={n} className="num absolute font-display text-[5.5rem] leading-none" style={{ opacity: 0 }}>
                  {n}
                </div>
              ))}
              <svg className="absolute h-[168px] w-[168px]" viewBox="0 0 168 168">
                {blades.map((_, i) => (
                  <polygon
                    key={i}
                    className="blade"
                    points="84,84 60,10 108,10"
                    fill="#0b0b0c"
                    opacity="0.9"
                    transform={`rotate(${(360 / 7) * i} 84 84)`}
                  />
                ))}
              </svg>
              <div className="iris absolute h-10 w-10 rounded-full bg-[#ffffff]" style={{ transform: "scale(0)" }} />
            </div>
          </div>
        </div>

        <div className="flash pointer-events-none absolute inset-0 bg-[#ffffff]" style={{ opacity: 0 }} />
        <div
          className="vignette pointer-events-none absolute inset-0"
          style={{ opacity: 0.35, boxShadow: "inset 0 0 240px 80px rgba(0,0,0,0.9)" }}
        />
      </div>

      <button
        onClick={() => skipRef.current()}
        className="absolute bottom-6 left-1/2 z-[10001] -translate-x-1/2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#ffffff]/50 transition-colors hover:text-[#ffffff]"
      >
        Skip →
      </button>
    </div>
  );
}

function FilmStrip({ side }: { side: "left" | "right" }) {
  return (
    <div className={`absolute top-0 h-full w-14 ${side === "left" ? "left-0" : "right-0"} overflow-hidden opacity-70`}>
      <div className="absolute inset-x-0 -top-1/2 flex flex-col gap-4" style={{ animation: "sprocket 1.4s linear infinite" }}>
        {Array.from({ length: 40 }).map((_, i) => (
          <span key={i} className="mx-auto h-6 w-6 rounded-[3px] border border-[#ffffff]/25 bg-[#ffffff]/[0.06]" />
        ))}
      </div>
      <style>{`@keyframes sprocket { to { transform: translateY(40px); } }`}</style>
    </div>
  );
}

function VintageCamera() {
  return (
    <svg width="340" height="300" viewBox="0 0 340 300" fill="none" className="drop-shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      <g>
        <circle cx="120" cy="52" r="46" fill="#151517" stroke="#3a3a40" strokeWidth="2" />
        <circle cx="220" cy="52" r="46" fill="#151517" stroke="#3a3a40" strokeWidth="2" />
        <g className="reel">
          <ReelHoles cx={120} cy={52} />
        </g>
        <g className="reel">
          <ReelHoles cx={220} cy={52} />
        </g>
      </g>
      <rect x="86" y="86" width="168" height="150" rx="8" fill="#1b1b1f" stroke="#3a3a40" strokeWidth="2" />
      <circle cx="170" cy="161" r="86" fill="#101012" stroke="#43434a" strokeWidth="3" />
      <circle cx="170" cy="161" r="74" fill="#0b0b0c" stroke="#2a2a30" strokeWidth="2" />
      <g className="crank" style={{ transformOrigin: "286px 170px" }}>
        <line x1="286" y1="170" x2="286" y2="130" stroke="#5a5a62" strokeWidth="6" strokeLinecap="round" />
        <circle cx="286" cy="126" r="9" fill="#6a6a72" />
      </g>
      <rect x="278" y="150" width="16" height="40" rx="4" fill="#242429" stroke="#3a3a40" strokeWidth="1.5" />
    </svg>
  );
}

function ReelHoles({ cx, cy }: { cx: number; cy: number }) {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (Math.PI * 2 * i) / 5;
        return (
          <circle
            key={i}
            cx={cx + Math.cos(a) * 24}
            cy={cy + Math.sin(a) * 24}
            r="7"
            fill="#0b0b0c"
            stroke="#3a3a40"
            strokeWidth="1.5"
          />
        );
      })}
      <circle cx={cx} cy={cy} r="7" fill="#2a2a30" />
    </>
  );
}
