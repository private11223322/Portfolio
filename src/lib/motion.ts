import type { Variants, Transition } from "framer-motion";

/** Shared easing — a long, quiet decelerating curve. */
export const easeExpo = [0.16, 1, 0.3, 1] as const;
export const easeQuint = [0.83, 0, 0.17, 1] as const;

export const spring: Transition = {
  type: "spring",
  stiffness: 120,
  damping: 22,
  mass: 0.6,
};

/** Text/element rise. Used for nearly every reveal in the site. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.05, ease: easeExpo },
  },
};

export const riseSmall: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeExpo } },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.2, ease: easeExpo } },
};

/** Parent that staggers its children. */
export const stagger = (staggerChildren = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Standard in-view configuration: reveal once, slightly before centre. */
export const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, margin: "-12% 0px -12% 0px" },
} as const;

/** Clip-path reveal for headline lines. */
export const lineReveal: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 1.15, ease: easeExpo },
  },
};
