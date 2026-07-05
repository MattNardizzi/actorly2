"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * A cinematographer's reticle cursor — a focus-frame that tracks the pointer
 * and expands into a viewfinder bracket over interactive targets. Desktop /
 * fine-pointer only; falls back to the native cursor on touch.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.style.cursor = "none";

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      setActive(!!t.closest("a, button, [data-cursor], input, textarea, select"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.style.cursor = "";
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="relative flex items-center justify-center"
        animate={{ width: active ? 46 : 14, height: active ? 46 : 14 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        {/* center dot */}
        <motion.span
          className="absolute rounded-full bg-white"
          animate={{ scale: active ? 0 : 1 }}
          style={{ width: 5, height: 5 }}
        />
        {/* viewfinder brackets */}
        <motion.span
          className="absolute inset-0"
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "left-0 bottom-0 border-l border-b", "right-0 bottom-0 border-r border-b"].map(
            (pos) => (
              <span key={pos} className={`absolute h-2.5 w-2.5 border-white ${pos}`} />
            ),
          )}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
