import type { Variants, Transition } from "motion/react";

/* Shared cinematic easing curves (mirror the CSS tokens) */
export const EASE = {
  film: [0.16, 1, 0.3, 1] as [number, number, number, number],
  shutter: [0.87, 0, 0.13, 1] as [number, number, number, number],
  drift: [0.33, 1, 0.68, 1] as [number, number, number, number],
};

export const springSoft: Transition = {
  type: "spring",
  stiffness: 120,
  damping: 20,
  mass: 0.9,
};

/** A line of text that rises from a masked baseline — the workhorse reveal. */
export const riseLine: Variants = {
  hidden: { y: "115%" },
  show: (i: number = 0) => ({
    y: "0%",
    transition: { duration: 1.05, ease: EASE.film, delay: 0.05 * i },
  }),
};

/** Fade + lift, for blocks/cards entering on scroll. */
export const liftIn: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE.film, delay: 0.06 * i },
  }),
};

/** Stagger container for grids/lists. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

/** Image "develops" — blur+scale settling into focus. */
export const developImg: Variants = {
  hidden: { opacity: 0, scale: 1.08, filter: "blur(18px)" },
  show: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 1.4, ease: EASE.film },
  },
};

/** Default viewport config for whileInView. */
export const inView = { once: true, margin: "-12% 0px -12% 0px" } as const;
