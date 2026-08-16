import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
import { MaskLines, Reveal } from "@/components/Primitives";
import { easeExpo, inView } from "@/lib/motion";

/**
 * 01 / CONTEXT
 *
 * Opens with a two-beat scroll-linked statement:
 *   "I don't just train models."  →  "I build systems around them."
 * The two lines cross-fade as the viewer scrolls, which gives the hero→about
 * transition an editorial, cinematic quality instead of a hard section break.
 */
export function Context() {
  const beatRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: beatRef,
    offset: ["start start", "end end"],
  });

  const aOpacity = useTransform(scrollYProgress, [0, 0.34, 0.46], [1, 1, 0]);
  const aY = useTransform(scrollYProgress, [0, 0.46], ["0%", "-14%"]);
  const bOpacity = useTransform(scrollYProgress, [0.42, 0.56, 1], [0, 1, 1]);
  const bY = useTransform(scrollYProgress, [0.42, 0.62], ["16%", "0%"]);
  const ruleScale = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  return (
    <section id="context" aria-labelledby="context-heading" className="relative">
      {/* ---------- the two-beat statement ---------- */}
      <div ref={beatRef} className="relative h-[210svh]">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
          <div className="shell w-full">
            <div className="mb-14 flex items-center gap-4">
              <span className="label-sm text-signal">01</span>
              <span aria-hidden className="h-px w-8 bg-slate sm:w-14" />
              <span className="label-sm text-ash-dim">Context</span>
            </div>

            <h2 id="context-heading" className="relative">
              <span className="sr-only">
                I don&rsquo;t just train models. I build systems around them.
              </span>

              {reduced ? (
                <span className="display-lg block space-y-3 text-bone">
                  <span className="block">I don&rsquo;t just train models.</span>
                  <span className="block text-ash">
                    I build systems around them.
                  </span>
                </span>
              ) : (
                <span aria-hidden className="relative block">
                  <motion.span
                    style={{ opacity: aOpacity, y: aY }}
                    className="display-lg block text-bone"
                  >
                    I don&rsquo;t just <br className="hidden sm:block" />
                    train models.
                  </motion.span>

                  <motion.span
                    style={{ opacity: bOpacity, y: bY }}
                    className="display-lg absolute inset-0 block text-bone"
                  >
                    I build systems <br className="hidden sm:block" />
                    around them.
                  </motion.span>
                </span>
              )}
            </h2>

            {/* progress rule for the beat */}
            <div className="mt-16 flex items-center gap-5">
              <div className="hairline relative h-px w-full max-w-xs">
                <motion.div
                  style={{ scaleX: reduced ? 1 : ruleScale }}
                  className="absolute inset-0 origin-left bg-signal-dim"
                />
              </div>
              <span className="label-xs shrink-0 text-faint">
                Model → System
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- editorial body ---------- */}
      <div className="shell relative pt-8 pb-32 sm:pb-44">
        <div className="hairline mb-16 h-px w-full sm:mb-24" />

        <div className="grid gap-y-16 lg:grid-cols-12 lg:gap-x-16">
          {/* left rail annotation */}
          <div className="lg:col-span-3">
            <Reveal className="space-y-8">
              <div className="space-y-2">
                <p className="label-xs text-faint">Discipline</p>
                <p className="label-sm text-bone-dim">Applied ML</p>
              </div>
              <div className="space-y-2">
                <p className="label-xs text-faint">Focus</p>
                <p className="label-sm text-bone-dim">
                  Models in production
                </p>
              </div>
              <div className="space-y-2">
                <p className="label-xs text-faint">Based</p>
                <p className="label-sm text-bone-dim">Karachi, Pakistan</p>
              </div>
            </Reveal>
          </div>

          {/* statement + explanation */}
          <div className="lg:col-span-9">
            <MaskLines
              ariaHidden
              className="display-md block max-w-4xl text-bone"
              delay={0.05}
              lines={[
                <>Machine learning becomes</>,
                <>
                  meaningful when it{" "}
                  <span className="editorial-italic text-signal">leaves</span>
                </>,
                <>the notebook.</>,
              ]}
            />

            <div className="mt-14 grid gap-12 sm:mt-20 md:grid-cols-2 md:gap-16">
              <Reveal delay={0.05}>
                <p className="body-lead">
                  I am {site.name}, an AI/ML Engineer interested in building
                  practical machine-learning systems that connect models, APIs,
                  applications, and deployment.
                </p>
              </Reveal>

              <Reveal delay={0.12} className="space-y-8">
                <p className="body-base max-w-md">
                  A trained model is an artefact. What makes it useful is
                  everything placed around it — the data it reads, the interface
                  it answers through, and the environment it runs inside.
                </p>

                {/* the four-stage spine, stated quietly */}
                <ol className="space-y-0">
                  {["Signals", "Systems", "Intelligence", "Deployment"].map(
                    (s, i) => (
                      <motion.li
                        key={s}
                        variants={{
                          hidden: { opacity: 0, x: -8 },
                          show: { opacity: 1, x: 0 },
                        }}
                        initial="hidden"
                        whileInView="show"
                        viewport={inView.viewport}
                        transition={{
                          duration: 0.7,
                          delay: i * 0.08,
                          ease: easeExpo,
                        }}
                        className="flex items-center gap-4 border-b border-charcoal py-3 last:border-b-0"
                      >
                        <span className="label-xs w-5 text-faint">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="label-sm text-ash">{s}</span>
                      </motion.li>
                    ),
                  )}
                </ol>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
