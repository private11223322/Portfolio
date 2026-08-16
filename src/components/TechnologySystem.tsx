import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { technologies, layerLabel } from "@/data/technologies";
import type { TechNode } from "@/data/technologies";
import { Reveal, SectionMark } from "@/components/Primitives";
import { easeExpo, inView } from "@/lib/motion";
import { useIsDesktop } from "@/lib/hooks";

/**
 * 02 / SYSTEM STACK
 *
 * A living technology map rather than skill cards. Nodes orbit a central
 * word; hovering (or focusing, or tapping) a node activates its connection
 * and reveals a short factual descriptor. No proficiency scores anywhere.
 *
 * On small screens the constellation collapses into a legible indexed list —
 * the same data, an appropriate form.
 */
export function TechnologySystem() {
  const [active, setActive] = useState<string | null>(null);
  const isDesktop = useIsDesktop();
  const current = technologies.find((t) => t.id === active) ?? null;

  return (
    <section
      id="system"
      aria-labelledby="system-heading"
      className="relative py-28 sm:py-36"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionMark index="02" label="System Stack" />
          <Reveal delay={0.08}>
            <p className="label-xs max-w-xs text-faint sm:text-right">
              Eleven components. No scores, no percentages — only what each
              one is for.
            </p>
          </Reveal>
        </div>

        <h2 id="system-heading" className="sr-only">
          System stack
        </h2>

        {isDesktop ? (
          <Constellation
            active={active}
            setActive={setActive}
            current={current}
          />
        ) : (
          <TechList active={active} setActive={setActive} />
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop constellation                                               */
/* ------------------------------------------------------------------ */

function Constellation({
  active,
  setActive,
  current,
}: {
  active: string | null;
  setActive: (v: string | null) => void;
  current: TechNode | null;
}) {
  const reduced = useReducedMotion();

  // map normalised -1..1 coordinates into percentage space
  const pos = (n: TechNode) => ({
    left: `${50 + n.x * 31}%`,
    top: `${50 + n.y * 33}%`,
  });

  return (
    <div className="relative mt-20">
      <div
        className="relative mx-auto h-[38rem] w-full max-w-5xl"
        onMouseLeave={() => setActive(null)}
      >
        {/* connective lines */}
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {technologies.map((n) => {
            const isActive = active === n.id;
            const x = 50 + n.x * 31;
            const y = 50 + n.y * 33;
            return (
              <motion.line
                key={n.id}
                x1="50"
                y1="50"
                x2={x}
                y2={y}
                stroke={isActive ? "var(--color-signal)" : "var(--color-slate)"}
                strokeWidth={isActive ? 1.4 : 1}
                vectorEffect="non-scaling-stroke"
                className={isActive && !reduced ? "stream-dash" : ""}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={inView.viewport}
                transition={{ duration: 1.4, ease: easeExpo }}
                style={{
                  opacity: active && !isActive ? 0.35 : 1,
                  transition: "stroke 0.5s, opacity 0.5s, stroke-width 0.5s",
                }}
              />
            );
          })}
        </svg>

        {/* centre */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={inView.viewport}
            transition={{ duration: 1.2, ease: easeExpo }}
          >
            <motion.h3
              animate={{ opacity: active ? 0 : 1 }}
              transition={{ duration: 0.45 }}
              className="text-[clamp(1.9rem,4.4vw,3.4rem)] leading-none font-light tracking-[-0.045em] text-bone"
            >
              Intelligence
            </motion.h3>
            <motion.p
              animate={{ opacity: active ? 0 : 1 }}
              transition={{ duration: 0.5 }}
              className="label-xs mt-4 text-faint"
            >
              Centre of the system
            </motion.p>
          </motion.div>

          {/* the descriptor replaces the centre when a node is active */}
          <AnimatedDescriptor node={current} />
        </div>

        {/* nodes */}
        {technologies.map((n, i) => {
          const isActive = active === n.id;
          const dimmed = active !== null && !isActive;
          return (
            <motion.button
              key={n.id}
              type="button"
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-sm px-3 py-2"
              style={pos(n)}
              onMouseEnter={() => setActive(n.id)}
              onFocus={() => setActive(n.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(isActive ? null : n.id)}
              data-cursor="link"
              aria-pressed={isActive}
              aria-label={`${n.name} — ${n.lines.join(", ")}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView.viewport}
              transition={{
                duration: 0.9,
                ease: easeExpo,
                delay: 0.15 + i * 0.055,
              }}
              animate={{
                opacity: dimmed ? 0.32 : 1,
                scale: isActive ? 1.06 : 1,
              }}
            >
              <span className="flex items-center gap-2.5">
                <motion.span
                  aria-hidden
                  animate={{
                    backgroundColor: isActive
                      ? "var(--color-signal)"
                      : "var(--color-faint)",
                    scale: isActive ? 1.6 : 1,
                  }}
                  transition={{ duration: 0.4 }}
                  className="h-[3px] w-[3px] rounded-full"
                />
                <span
                  className={`text-[0.92rem] tracking-[-0.01em] whitespace-nowrap transition-colors duration-500 ${
                    isActive ? "text-bone" : "text-ash"
                  }`}
                >
                  {n.name}
                </span>
              </span>
              <span
                className={`label-xs mt-1.5 block text-left transition-colors duration-500 ${
                  isActive ? "text-signal-dim" : "text-transparent"
                }`}
              >
                {layerLabel[n.layer]}
              </span>
            </motion.button>
          );
        })}
      </div>

      <p className="label-xs mt-6 text-center text-faint">
        Hover or focus a component
      </p>
    </div>
  );
}

function AnimatedDescriptor({ node }: { node: TechNode | null }) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-1/2 w-[19rem] -translate-x-1/2 -translate-y-1/2"
      animate={{ opacity: node ? 1 : 0, y: node ? 0 : 6 }}
      transition={{ duration: 0.5, ease: easeExpo }}
    >
      {node ? (
        <div className="space-y-4">
          <p className="text-[clamp(1.6rem,3.4vw,2.5rem)] leading-none font-light tracking-[-0.04em] text-bone">
            {node.name}
          </p>
          <ul className="space-y-1">
            {node.lines.map((l) => (
              <li key={l} className="label-xs text-ash">
                {l}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile / tablet list                                                */
/* ------------------------------------------------------------------ */

function TechList({
  active,
  setActive,
}: {
  active: string | null;
  setActive: (v: string | null) => void;
}) {
  return (
    <div className="mt-16">
      <Reveal>
        <h3 className="display-md mb-2 text-bone">Intelligence</h3>
        <p className="label-xs mb-10 text-faint">Centre of the system</p>
      </Reveal>

      <ul className="border-t border-charcoal">
        {technologies.map((n, i) => {
          const isOpen = active === n.id;
          return (
            <motion.li
              key={n.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView.viewport}
              transition={{ duration: 0.7, delay: i * 0.035, ease: easeExpo }}
              className="border-b border-charcoal"
            >
              <button
                type="button"
                onClick={() => setActive(isOpen ? null : n.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span className="flex items-baseline gap-4">
                  <span className="label-xs w-5 text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`text-[1.05rem] tracking-[-0.015em] transition-colors ${
                      isOpen ? "text-bone" : "text-bone-dim"
                    }`}
                  >
                    {n.name}
                  </span>
                </span>
                <span className="label-xs shrink-0 text-faint">
                  {layerLabel[n.layer]}
                </span>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: isOpen ? "auto" : 0,
                  opacity: isOpen ? 1 : 0,
                }}
                transition={{ duration: 0.45, ease: easeExpo }}
                className="overflow-hidden"
              >
                <ul className="space-y-1 pt-1 pb-5 pl-9">
                  {n.lines.map((l) => (
                    <li key={l} className="label-xs text-ash">
                      {l}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
