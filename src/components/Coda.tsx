import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { easeExpo, inView } from "@/lib/motion";

/**
 * The closing statement: MODEL → SYSTEM → CONTAINER → DEPLOYMENT,
 * resolving into "THINK IN SYSTEMS." — the last thing the visitor reads
 * before the footer.
 */

const CHAIN = ["Model", "System", "Container", "Deployment"];

export function Coda() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lift = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const glow = useTransform(scrollYProgress, [0.2, 0.55, 0.9], [0, 0.5, 0]);

  return (
    <section
      ref={ref}
      aria-labelledby="coda-heading"
      className="relative overflow-hidden py-28 sm:py-40"
    >
      {/* a single soft pool of signal light behind the statement */}
      {!reduced ? (
        <motion.div
          aria-hidden
          style={{ opacity: glow }}
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--color-signal) 8%, transparent) 0%, transparent 65%)",
            }}
          />
        </motion.div>
      ) : null}

      <div className="shell">
        {/* the chain */}
        <motion.ol
          style={reduced ? undefined : { y: lift }}
          className="mx-auto flex max-w-2xl flex-col items-center"
        >
          {CHAIN.map((step, i) => (
            <li key={step} className="flex flex-col items-center">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView.viewport}
                transition={{
                  duration: 0.85,
                  delay: i * 0.12,
                  ease: easeExpo,
                }}
                className="label-sm text-ash"
              >
                {step}
              </motion.span>

              {i < CHAIN.length - 1 ? (
                <motion.span
                  aria-hidden
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={inView.viewport}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + i * 0.12,
                    ease: easeExpo,
                  }}
                  className="my-4 block h-10 w-px origin-top"
                  style={{
                    background:
                      "linear-gradient(to bottom, var(--color-slate), color-mix(in oklab, var(--color-signal) 45%, transparent))",
                  }}
                />
              ) : null}
            </li>
          ))}
        </motion.ol>

        {/* the final statement */}
        <div className="mt-20 sm:mt-28">
          <h2 id="coda-heading" className="text-center">
            <span className="sr-only">Think in systems.</span>
            {/* trigger on the unclipped wrapper — see MaskLines */}
            <motion.span
              aria-hidden
              className="block overflow-hidden"
              initial="hidden"
              whileInView="show"
              viewport={inView.viewport}
            >
              <motion.span
                variants={{
                  hidden: reduced ? { opacity: 0 } : { y: "108%" },
                  show: reduced ? { opacity: 1 } : { y: "0%" },
                }}
                transition={{ duration: 1.3, ease: easeExpo }}
                className="display-lg block text-bone"
                style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}
              >
                Think in systems.
              </motion.span>
            </motion.span>
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={inView.viewport}
            transition={{ duration: 1.4, delay: 0.3, ease: easeExpo }}
            className="mx-auto mt-14 h-px w-full max-w-md origin-center"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--color-signal-dim), transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
