import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
} from "framer-motion";
import { MaskLines, Reveal, SectionMark } from "@/components/Primitives";
import { easeExpo, inView } from "@/lib/motion";

/**
 * 04 / CONTAINER
 *
 * Two movements:
 *  1. an abstract container that opens to reveal its layers on hover/focus
 *  2. a scroll-activated build pipeline: SOURCE → BUILD → IMAGE → CONTAINER → APPLICATION
 *
 * The point is the engineering narrative, not a Docker tutorial.
 */

const LAYERS = [
  { name: "Nginx", note: "Serves the built assets" },
  { name: "Configuration", note: "Environment and routing" },
  { name: "Application", note: "The compiled interface" },
  { name: "Dependencies", note: "Resolved and locked" },
  { name: "Runtime", note: "The base image" },
];

const STAGES = [
  { id: "source", label: "Source", note: "React · TypeScript · Vite" },
  { id: "build", label: "Build", note: "npm ci → npm run build" },
  { id: "image", label: "Image", note: "Multi-stage, Nginx base" },
  { id: "container", label: "Container", note: "Port 80 exposed" },
  { id: "application", label: "Application", note: "This website" },
];

export function ContainerSection() {
  return (
    <section
      id="container"
      aria-labelledby="container-heading"
      className="relative py-28 sm:py-36"
    >
      <div className="shell">
        <SectionMark index="04" label="Container" />

        <div className="mt-14 grid gap-y-12 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-7">
            <h2 id="container-heading">
              <span className="sr-only">From experiment to environment.</span>
              <MaskLines
                ariaHidden
                className="display-lg block text-bone"
                lines={[
                  <>From experiment</>,
                  <>
                    to{" "}
                    <span className="editorial-italic text-signal">
                      environment.
                    </span>
                  </>,
                ]}
              />
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pt-4">
            <Reveal delay={0.1}>
              <p className="body-lead max-w-md">
                A model is only one part of a machine-learning system.
                Containerization makes the surrounding environment
                reproducible and portable.
              </p>
            </Reveal>
          </div>
        </div>

        <OpeningContainer />
        <BuildPipeline />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* The container that opens                                            */
/* ------------------------------------------------------------------ */

function OpeningContainer() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div className="mt-24 sm:mt-32">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <p className="label-xs text-faint">Figure 04.1 — Image composition</p>
        <p className="label-xs text-ash-dim">
          {open ? "Layers separated" : "Hover to separate layers"}
        </p>
      </div>

      <div
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label="Reveal the container layers"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((v) => !v);
          }
        }}
        data-cursor="project"
        data-cursor-label={open ? "CLOSE" : "OPEN"}
        className="relative mx-auto grid min-h-[26rem] w-full max-w-3xl place-items-center border border-charcoal bg-surface px-5 py-16 sm:min-h-[32rem] sm:px-10"
      >
        {/* container walls */}
        <motion.div
          aria-hidden
          animate={{
            opacity: open ? 0.45 : 1,
            scale: open ? 1.02 : 1,
          }}
          transition={{ duration: 0.9, ease: easeExpo }}
          className="pointer-events-none absolute inset-6 border border-slate sm:inset-10"
        >
          <span className="label-xs absolute -top-2 left-4 bg-surface px-2 text-ash-dim">
            Docker container
          </span>
          {/* corner ticks */}
          {[
            "left-0 top-0",
            "right-0 top-0",
            "left-0 bottom-0",
            "right-0 bottom-0",
          ].map((c) => (
            <span
              key={c}
              className={`absolute h-2 w-2 border-signal-dim ${c} ${
                c.includes("left") ? "border-l" : "border-r"
              } ${c.includes("top") ? "border-t" : "border-b"}`}
            />
          ))}
        </motion.div>

        {/* the layers */}
        <div className="relative w-full max-w-md">
          {LAYERS.map((layer, i) => {
            const centre = (LAYERS.length - 1) / 2;
            const offset = (i - centre) * (open ? 54 : 30);
            return (
              <motion.div
                key={layer.name}
                initial={false}
                animate={{
                  y: reduced ? (i - centre) * 46 : offset,
                  opacity: 1,
                  rotateX: open && !reduced ? 0 : 0,
                }}
                transition={{
                  duration: 0.85,
                  ease: easeExpo,
                  delay: open ? i * 0.045 : (LAYERS.length - i) * 0.03,
                }}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2"
                style={{ zIndex: LAYERS.length - i }}
              >
                <div
                  className={`flex items-center justify-between gap-4 border px-5 py-3.5 transition-colors duration-700 ${
                    open
                      ? "border-slate bg-graphite"
                      : "border-charcoal bg-graphite"
                  }`}
                >
                  <span className="flex items-center gap-3.5">
                    <span
                      aria-hidden
                      className="h-[3px] w-[3px] rounded-full"
                      style={{
                        background:
                          i === 2
                            ? "var(--color-signal)"
                            : "var(--color-faint)",
                      }}
                    />
                    <span
                      className={`text-[0.95rem] tracking-[-0.015em] transition-colors duration-500 ${
                        i === 2 ? "text-bone" : "text-bone-dim"
                      }`}
                    >
                      {layer.name}
                    </span>
                  </span>

                  <motion.span
                    animate={{ opacity: open ? 1 : 0 }}
                    transition={{ duration: 0.5, delay: open ? 0.15 : 0 }}
                    className="label-xs hidden text-faint sm:block"
                  >
                    {layer.note}
                  </motion.span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <p className="label-xs mt-6 text-center text-faint">
        The layers above describe this website&rsquo;s own image.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll-activated build pipeline                                     */
/* ------------------------------------------------------------------ */

function BuildPipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(
      STAGES.length - 1,
      Math.max(0, Math.floor(v * STAGES.length)),
    );
    setStage(next);
  });

  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="mt-28 sm:mt-40">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <p className="label-xs text-faint">Figure 04.2 — Build pipeline</p>
        <p className="label-xs text-ash-dim">
          This site is served from its own container
        </p>
      </div>

      <div className="relative">
        {/* horizontal rail on desktop */}
        <div className="hairline absolute top-[7px] left-0 hidden h-px w-full lg:block">
          <motion.div
            style={{ scaleX: reduced ? 1 : railScale }}
            className="absolute inset-0 origin-left bg-signal-dim"
          />
        </div>

        {/* vertical rail on mobile */}
        <div className="hairline absolute top-0 left-[7px] h-full w-px lg:hidden">
          <motion.div
            style={{ scaleY: reduced ? 1 : railScale }}
            className="absolute inset-0 origin-top bg-signal-dim"
          />
        </div>

        <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
          {STAGES.map((s, i) => {
            const activated = reduced || i <= stage;
            return (
              <li key={s.id} className="relative pl-9 lg:pt-8 lg:pl-0">
                {/* node */}
                <motion.span
                  aria-hidden
                  animate={{
                    backgroundColor: activated
                      ? "var(--color-signal)"
                      : "var(--color-charcoal)",
                    scale: activated ? 1 : 0.8,
                  }}
                  transition={{ duration: 0.5, ease: easeExpo }}
                  className="absolute top-1 left-0 h-[15px] w-[15px] rounded-full border-[5px] border-obsidian lg:top-0 lg:left-0"
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView.viewport}
                  transition={{ duration: 0.8, delay: i * 0.05, ease: easeExpo }}
                  animate={{ opacity: activated ? 1 : 0.4 }}
                >
                  <p className="label-xs mb-2 text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p
                    className={`text-[1.05rem] tracking-[-0.02em] transition-colors duration-500 ${
                      activated ? "text-bone" : "text-ash-dim"
                    }`}
                  >
                    {s.label}
                  </p>
                  <p className="label-xs mt-2.5 leading-relaxed text-ash-dim">
                    {s.note}
                  </p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
