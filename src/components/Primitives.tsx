import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import type { ReactNode, ElementType } from "react";
import { useRef, useCallback } from "react";
import { easeExpo, inView, rise } from "@/lib/motion";
import { useFinePointer } from "@/lib/hooks";

/* ------------------------------------------------------------------ */
/* Reveal — the one reveal used across the site                        */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const MotionTag = motion[as as "div"] ?? motion.div;
  return (
    <MotionTag
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={inView.viewport}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * A headline whose lines rise out of a mask. Purely presentational —
 * with motion disabled the text simply sits in place.
 */
export function MaskLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  stagger = 0.085,
  ariaHidden = false,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /**
   * Set when an adjacent sr-only element already announces this text, so the
   * split lines are not read out a second time.
   */
  ariaHidden?: boolean;
}) {
  const reduced = useReducedMotion();

  /**
   * The in-view trigger lives on the *outer* element. The inner spans are
   * translated fully outside their overflow-hidden parent while hidden, so an
   * observer attached to them would see a clipped (never-intersecting) box and
   * the reveal would never fire. Variants propagate down from the parent.
   */
  return (
    <motion.span
      className={className}
      aria-hidden={ariaHidden || undefined}
      initial="hidden"
      whileInView="show"
      viewport={inView.viewport}
    >
      {lines.map((line, i) => (
        <span
          key={i}
          className={`block overflow-hidden ${lineClassName}`}
          style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}
        >
          <motion.span
            className="block"
            variants={{
              hidden: reduced ? { opacity: 0 } : { y: "108%" },
              show: reduced ? { opacity: 1 } : { y: "0%" },
            }}
            transition={{
              duration: reduced ? 0.4 : 1.15,
              ease: easeExpo,
              delay: delay + i * stagger,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Magnetic — subtle pull toward the pointer                           */
/* ------------------------------------------------------------------ */

export function Magnetic({
  children,
  strength = 0.28,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const fine = useFinePointer();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 180, damping: 18, mass: 0.4 });

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current || reduced || !fine) return;
      const r = ref.current.getBoundingClientRect();
      mx.set((e.clientX - (r.left + r.width / 2)) * strength);
      my.set((e.clientY - (r.top + r.height / 2)) * strength);
    },
    [mx, my, strength, reduced, fine],
  );

  const reset = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  return (
    <motion.span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x, y, display: "inline-block" }}
      className={className}
    >
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* ArrowLink — the site's only "button" pattern                        */
/* ------------------------------------------------------------------ */

export function ArrowLink({
  children,
  href,
  onClick,
  external = false,
  tone = "default",
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  tone?: "default" | "muted" | "signal";
  className?: string;
  ariaLabel?: string;
}) {
  const toneClass =
    tone === "signal"
      ? "text-signal"
      : tone === "muted"
        ? "text-ash hover:text-bone"
        : "text-bone";

  const inner = (
    <span className="group/link relative inline-flex items-center gap-[0.6em]">
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="absolute -bottom-[0.35em] left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-[620ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100"
        />
      </span>
      <span
        aria-hidden
        className="relative inline-block h-[0.85em] w-[0.85em] overflow-hidden"
      >
        <span className="absolute inset-0 grid place-items-center transition-transform duration-[520ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/link:translate-x-[130%] group-hover/link:-translate-y-[130%]">
          {external ? <Diagonal /> : <Rightward />}
        </span>
        <span className="absolute inset-0 grid -translate-x-[130%] translate-y-[130%] place-items-center transition-transform duration-[520ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/link:translate-x-0 group-hover/link:translate-y-0">
          {external ? <Diagonal /> : <Rightward />}
        </span>
      </span>
    </span>
  );

  const classes = `inline-flex items-center text-[0.94rem] tracking-[-0.01em] transition-colors duration-500 ${toneClass} ${className}`;

  if (href) {
    return (
      <Magnetic strength={0.2}>
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          {...(external
            ? { target: "_blank", rel: "noreferrer noopener" }
            : {})}
          data-cursor="link"
        >
          {inner}
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic strength={0.2}>
      <button
        type="button"
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        data-cursor="link"
      >
        {inner}
      </button>
    </Magnetic>
  );
}

const Diagonal = () => (
  <svg viewBox="0 0 10 10" className="h-full w-full" fill="none" aria-hidden>
    <path
      d="M2.5 7.5 7.5 2.5M7.5 2.5H3.6M7.5 2.5v3.9"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="square"
    />
  </svg>
);

const Rightward = () => (
  <svg viewBox="0 0 10 10" className="h-full w-full" fill="none" aria-hidden>
    <path
      d="M1.5 5h7M5.4 1.9 8.5 5 5.4 8.1"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="square"
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/* SectionMark — the "01 / CONTEXT" annotation                         */
/* ------------------------------------------------------------------ */

export function SectionMark({
  index,
  label,
  className = "",
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <Reveal className={`flex items-center gap-4 ${className}`}>
      <span className="label-sm text-signal">{index}</span>
      <span aria-hidden className="h-px w-8 bg-slate sm:w-14" />
      <span className="label-sm text-ash-dim">{label}</span>
    </Reveal>
  );
}

/** Small annotation used to caption diagrams and figures. */
export function Annotation({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`label-xs text-faint ${className}`}>{children}</span>
  );
}
