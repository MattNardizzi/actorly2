"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { pad } from "@/lib/utils";

/**
 * THE TAKE KEEPS ROLLING — a persistent, whisper-quiet viewfinder over the
 * homepage. Four hairline corner reticles frame the page like a lens; a REC dot
 * and a live timecode prove the camera never stopped after the intro.
 *
 * Continuity: the intro's frame counter runs 0→96 (≈4s @ 24fps). This HUD MOUNTS
 * at frame 96 and keeps ticking as you scroll — the literal through-line from
 * frame 0 of the 3·2·1 to the footer. Idle holds (paused camera); scrolling runs.
 *
 * Discipline: the timecode is driven off Lenis' scroll event (Lenis owns scroll —
 * never a rAF ticker) and written straight to a text node (no re-render per
 * frame, exactly like the intro's counter). Homepage-only; reduced-motion freezes.
 */

const BASE_FRAMES = 96; // where the intro's 0000-counter left off
const FRAME_SPAN = 24 * 90; // a ~90-second reel across the full page scroll

function timecode(frames: number) {
  const f = Math.max(0, Math.floor(frames));
  const ff = f % 24;
  const totalSeconds = Math.floor(f / 24);
  const ss = totalSeconds % 60;
  const mm = Math.floor(totalSeconds / 60) % 60;
  const hh = Math.floor(totalSeconds / 3600);
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

type Lenisish = { on?: (e: string, cb: () => void) => void; off?: (e: string, cb: () => void) => void };

export default function FilmHUD() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [shown, setShown] = useState(false);
  const tcRef = useRef<HTMLSpanElement>(null);
  const reduce = useRef(false);

  // Reveal exactly as the intro's iris floods (or immediately if already seen).
  useEffect(() => {
    if (!isHome) return;
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveal = () => setShown(true);
    const seen = (() => {
      try {
        return sessionStorage.getItem("actorly:intro");
      } catch {
        return null;
      }
    })();

    // Closes a dispatch-before-listener race: CameraIntro's effect runs before this
    // one (earlier in the layout tree) and, on its fast-path, writes this key BEFORE
    // dispatching `actorly:introdone`. So if we ever miss the event, `seen` is already
    // set and we reveal immediately. The 7.2s timer is the last-resort backstop.
    if (seen) {
      reveal();
      return;
    }
    window.addEventListener("actorly:introdone", reveal);
    const t = window.setTimeout(reveal, 7200); // safety — never stay hidden
    return () => {
      window.removeEventListener("actorly:introdone", reveal);
      clearTimeout(t);
    };
  }, [isHome]);

  // Scroll → timecode. Lenis event + native scroll fallback; textContent only.
  useEffect(() => {
    if (!isHome) return;
    const el = tcRef.current;
    if (!el) return;

    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, (window.scrollY || doc.scrollTop) / max)) : 0;
      const frames = reduce.current ? BASE_FRAMES : BASE_FRAMES + p * FRAME_SPAN;
      el.textContent = timecode(frames);
    };
    update();

    const lenis = (window as unknown as { __lenis?: Lenisish }).__lenis;
    lenis?.on?.("scroll", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      lenis?.off?.("scroll", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  if (!isHome) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9997]"
      style={{ opacity: shown ? 1 : 0, transition: "opacity 0.8s var(--ease-film)" }}
    >
      {/* four hairline corner reticles — the frame of the lens */}
      <span className="absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-ink/20" />
      <span className="absolute right-3 top-3 h-3.5 w-3.5 border-r border-t border-ink/20" />
      <span className="absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-ink/20" />
      <span className="absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-ink/20" />

      {/* the running readout — bottom-right, clear of the nav */}
      <div className="absolute bottom-5 right-6 flex flex-col items-end gap-1 font-mono text-[0.58rem] uppercase leading-none tracking-[0.22em] text-ink/45">
        <span className="flex items-center gap-1.5">
          <span className="hud-rec inline-block h-1.5 w-1.5 rounded-full bg-signal" />
          <span ref={tcRef} className="tabular-nums text-ink/55">
            00:00:04:00
          </span>
        </span>
        <span className="text-ink/35">Reel 01 · 24 FPS</span>
      </div>
    </div>
  );
}
