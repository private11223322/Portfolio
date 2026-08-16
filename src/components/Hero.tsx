import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { site, stack } from "@/data/site";
import { easeExpo } from "@/lib/motion";
import { ArrowLink } from "@/components/Primitives";
import { useFinePointer } from "@/lib/hooks";

/**
 * HERO — "a scientific instrument coming online".
 *
 * Phases:
 *  0  empty field, SYSTEM / 001 + INITIALISING
 *  1  fragments appear and connect (DATA / MODEL / INFERENCE / API / CONTAINER)
 *  2  identity emerges
 *  3  full interface, pointer-reactive
 *
 * With reduced motion the hero jumps straight to phase 3.
 */

const FRAGMENTS = [
  { id: "data", label: "Data", x: 14, y: 26 },
  { id: "model", label: "Model", x: 40, y: 15 },
  { id: "inference", label: "Inference", x: 68, y: 30 },
  { id: "api", label: "API", x: 84, y: 62 },
  { id: "container", label: "Container", x: 27, y: 72 },
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [4, 3],
  [1, 4],
];

export function Hero() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const [phase, setPhase] = useState(reduced ? 3 : 0);
  const ref = useRef<HTMLElement>(null);

  /* ---- awakening sequence ---- */
  useEffect(() => {
    if (reduced) return;
    const timers = [
      setTimeout(() => setPhase(1), 900),
      setTimeout(() => setPhase(2), 2250),
      setTimeout(() => setPhase(3), 3300),
    ];
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  /* ---- pointer signal ---- */
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 60, damping: 20, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 60, damping: 20, mass: 0.7 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // desktop: follow the pointer
    if (fine && !reduced) {
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      };
      el.addEventListener("mousemove", onMove, { passive: true });
      return () => el.removeEventListener("mousemove", onMove);
    }

    // mobile / reduced: a slow, gentle drift instead
    if (reduced) return;
    let raf = 0;
    const start = performance.now();
    const loop = (t: number) => {
      const e = (t - start) / 1000;
      px.set(0.5 + Math.sin(e * 0.24) * 0.3);
      py.set(0.5 + Math.cos(e * 0.19) * 0.26);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [fine, reduced, px, py]);

  // typography drifts a couple of pixels — barely perceptible
  const titleX = useTransform(sx, [0, 1], [10, -10]);
  const titleY = useTransform(sy, [0, 1], [6, -6]);
  const fieldX = useTransform(sx, [0, 1], [-18, 18]);
  const fieldY = useTransform(sy, [0, 1], [-14, 14]);
  const signalX = useTransform(sx, [0, 1], ["12%", "88%"]);
  const signalY = useTransform(sy, [0, 1], ["16%", "84%"]);

  const readout = useMemo(
    () => [
      { k: "System", v: "AI / ML" },
      { k: "Mode", v: "Building" },
    ],
    [],
  );

  return (
    <section
      ref={ref}
      id="index"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-32"
    >
      {/* ---------- field layer ---------- */}
      <motion.div
        aria-hidden
        style={{ x: fieldX, y: fieldY }}
        className="pointer-events-none absolute inset-[-8%] -z-10"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 1 ? 1 : 0 }}
          transition={{ duration: 2, ease: easeExpo }}
          className="field-grid absolute inset-0"
          style={{
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 45%, black 20%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 45%, black 20%, transparent 78%)",
          }}
        />
      </motion.div>

      {/* the roaming signal — a soft pool of light, not a glow */}
      {!reduced ? (
        <motion.div
          aria-hidden
          style={{ left: signalX, top: signalY }}
          animate={{ opacity: phase >= 1 ? 1 : 0 }}
          transition={{ duration: 1.6 }}
          className="pointer-events-none absolute -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--color-signal) 7%, transparent) 0%, transparent 62%)",
            }}
          />
        </motion.div>
      ) : null}

      {/* ---------- fragment constellation ---------- */}
      <FragmentLayer phase={phase} sx={sx} sy={sy} />

      {/* ---------- top annotation row ---------- */}
      <div className="shell relative z-10">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-baseline gap-4">
            <span className="label-xs text-faint">System / 001</span>
            <AnimatePresence mode="wait">
              {phase === 0 ? (
                <motion.span
                  key="init"
                  exit={{ opacity: 0, filter: "blur(3px)" }}
                  transition={{ duration: 0.5 }}
                  className="label-xs caret text-signal"
                >
                  Initializing
                </motion.span>
              ) : (
                <motion.span
                  key="online"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="label-xs flex items-center gap-2 text-ash-dim"
                >
                  <span
                    aria-hidden
                    className="pulse-dot inline-block h-1 w-1 rounded-full bg-signal"
                  />
                  Online
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 2 ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="label-xs hidden text-faint sm:block"
          >
            Karachi, PK
          </motion.span>
        </div>
      </div>

      {/* ---------- identity ---------- */}
      <div className="shell relative z-10 flex flex-1 items-center py-14">
        <div className="w-full">
          <motion.h1
            style={reduced ? undefined : { x: titleX, y: titleY }}
            className="display-hero text-bone"
          >
            <span className="sr-only">
              {site.name} — {site.title}
            </span>
            <HeroWord word="Muhammad" show={phase >= 2} delay={0} />
            <HeroWord word="Mujtaba" show={phase >= 2} delay={0.11} indent />
          </motion.h1>

          <div className="mt-8 flex flex-col gap-8 sm:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: easeExpo }}
              className="max-w-xl space-y-6"
            >
              <div className="flex items-center gap-4">
                <span aria-hidden className="h-px w-10 bg-signal-dim" />
                <p className="label-sm text-bone-dim">{site.title}</p>
              </div>
              <p className="body-lead">
                I build intelligent systems that move from{" "}
                <span className="editorial-italic text-bone">models</span> to
                real applications.
              </p>

              <div className="flex flex-wrap items-center gap-x-9 gap-y-4 pt-2">
                <ArrowLink
                  onClick={() =>
                    document
                      .getElementById("work")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  Explore the Work
                </ArrowLink>
                <ArrowLink href={site.github} external tone="muted">
                  GitHub
                </ArrowLink>
              </div>
            </motion.div>

            {/* ---------- interface annotation (not a card) ---------- */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={phase >= 3 ? { opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.15 }}
              className="flex gap-6 lg:gap-8"
              aria-hidden
            >
              <div className="rule-v shrink-0" />
              <div className="grid grid-cols-2 gap-x-10 gap-y-6 lg:grid-cols-1 lg:gap-y-7">
                {readout.map((r) => (
                  <div key={r.k} className="space-y-2">
                    <p className="label-xs text-faint">{r.k}</p>
                    <p className="label-sm text-bone-dim">{r.v}</p>
                  </div>
                ))}
                <div className="col-span-2 space-y-2 lg:col-span-1">
                  <p className="label-xs text-faint">Stack</p>
                  <ul className="space-y-1.5">
                    {stack.map((s, i) => (
                      <motion.li
                        key={s}
                        initial={{ opacity: 0, x: -6 }}
                        animate={phase >= 3 ? { opacity: 1, x: 0 } : {}}
                        transition={{
                          duration: 0.7,
                          delay: 0.4 + i * 0.08,
                          ease: easeExpo,
                        }}
                        className="label-sm text-ash"
                      >
                        {s}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ---------- base rail ---------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={phase >= 3 ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
        className="shell relative z-10"
      >
        <div className="hairline mb-5 h-px w-full" />
        <div className="flex items-center justify-between">
          <span className="label-xs text-faint">
            Signals → Systems → Intelligence → Deployment
          </span>
          <span className="label-xs hidden text-faint sm:block">Scroll</span>
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function HeroWord({
  word,
  show,
  delay,
  indent = false,
}: {
  word: string;
  show: boolean;
  delay: number;
  indent?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <span
      aria-hidden
      className="block overflow-hidden"
      style={{
        paddingBottom: "0.06em",
        marginBottom: "-0.06em",
        paddingLeft: indent ? "clamp(0.5rem, 6vw, 6.5rem)" : undefined,
      }}
    >
      <motion.span
        className="block"
        initial={reduced ? { opacity: 0 } : { y: "106%" }}
        animate={show ? (reduced ? { opacity: 1 } : { y: "0%" }) : undefined}
        transition={{ duration: 1.35, ease: easeExpo, delay }}
      >
        {word}
      </motion.span>
    </span>
  );
}

/** The fragments that appear, connect, then recede behind the identity. */
function FragmentLayer({
  phase,
  sx,
  sy,
}: {
  phase: number;
  sx: ReturnType<typeof useSpring>;
  sy: ReturnType<typeof useSpring>;
}) {
  const reduced = useReducedMotion();
  const dx = useTransform(sx, [0, 1], [14, -14]);
  const dy = useTransform(sy, [0, 1], [10, -10]);

  // once the identity is present the constellation becomes background texture
  const settled = phase >= 2;

  return (
    <motion.div
      aria-hidden
      style={reduced ? undefined : { x: dx, y: dy }}
      animate={{ opacity: phase === 0 ? 0 : settled ? 0.5 : 1 }}
      transition={{ duration: 1.4, ease: easeExpo }}
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {EDGES.map(([a, b], i) => {
          const p = FRAGMENTS[a];
          const q = FRAGMENTS[b];
          return (
            <motion.line
              key={i}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              stroke="var(--color-slate)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              className={reduced ? "" : "stream-dash"}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                phase >= 1
                  ? { pathLength: 1, opacity: settled ? 0.5 : 1 }
                  : undefined
              }
              transition={{
                duration: 1.5,
                ease: easeExpo,
                delay: 0.1 + i * 0.09,
              }}
            />
          );
        })}
      </svg>

      {FRAGMENTS.map((f, i) => (
        <motion.div
          key={f.id}
          className="absolute flex items-center gap-2"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0, y: 8 }}
          animate={
            phase >= 1
              ? { opacity: settled ? 0.55 : 1, y: 0 }
              : undefined
          }
          transition={{ duration: 1, ease: easeExpo, delay: i * 0.11 }}
        >
          <span
            className="h-[3px] w-[3px] rounded-full bg-signal"
            style={{ opacity: 0.8 }}
          />
          <span className="label-xs text-ash-dim">{f.label}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}
