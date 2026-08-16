import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisuals";
import { Reveal, SectionMark } from "@/components/Primitives";
import { easeExpo, inView } from "@/lib/motion";

/**
 * 03 / SELECTED WORK
 *
 * An asymmetric editorial grid — deliberately not seven identical cards.
 * Wide tiles use a split interior (large numeral + technology rail beside the
 * diagram); narrow tiles centre the diagram. Rows alternate weight so the
 * page reads as a spread rather than a list.
 */
export function ProjectGallery() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative py-28 sm:py-36"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionMark index="03" label="Selected Work" />
          <Reveal delay={0.08}>
            <p className="label-xs text-faint">Seven systems · 001—007</p>
          </Reveal>
        </div>

        <h2 id="work-heading" className="sr-only">
          Selected work
        </h2>

        <div className="mt-16 space-y-5 sm:mt-24 sm:space-y-7">
          {/* row 1 — wide opener */}
          <ProjectTile project={projects[0]} variant="wide" />

          {/* row 2 — paired */}
          <div className="grid gap-5 sm:gap-7 lg:grid-cols-2">
            <ProjectTile project={projects[1]} variant="centred" />
            <ProjectTile project={projects[2]} variant="centred" />
          </div>

          {/* row 3 — wide + narrow */}
          <div className="grid gap-5 sm:gap-7 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ProjectTile project={projects[3]} variant="wide" />
            </div>
            <div className="lg:col-span-4">
              <ProjectTile project={projects[4]} variant="centred" />
            </div>
          </div>

          {/* row 4 — narrow study, offset with a marginal note */}
          <div className="grid gap-5 sm:gap-7 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ProjectTile project={projects[5]} variant="centred" />
            </div>
            <div className="hidden lg:col-span-6 lg:col-start-7 lg:flex lg:items-end">
              <FigureNote />
            </div>
          </div>

          {/* row 5 — the featured system */}
          <FeaturedTile project={projects[6]} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function ProjectTile({
  project,
  variant,
}: {
  project: Project;
  variant: "wide" | "centred";
}) {
  const [hover, setHover] = useState(false);
  const wide = variant === "wide";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView.viewport}
      transition={{ duration: 1, ease: easeExpo }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group relative h-full"
    >
      <Link
        to={`/work/${project.slug}`}
        data-cursor="project"
        data-cursor-label="OPEN"
        aria-label={`${project.title} — open case study`}
        className="flex h-full flex-col"
      >
        <div
          className={`relative overflow-hidden border border-charcoal bg-surface transition-colors duration-700 group-hover:border-slate ${
            wide ? "h-[21rem] sm:h-[25rem]" : "h-[19rem] sm:h-[23rem]"
          }`}
        >
          {/* index */}
          <span className="label-xs absolute top-5 left-5 z-10 text-faint">
            {project.num}
          </span>
          <span className="label-xs absolute top-5 right-5 z-10 text-faint opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            Case study
          </span>

          {wide ? (
            /* split interior: typographic rail + diagram */
            <div className="absolute inset-0 grid grid-cols-12 items-center gap-4 px-6 pt-16 pb-14 sm:px-10">
              <div className="col-span-4 hidden flex-col justify-between self-stretch pt-2 pb-1 sm:flex">
                {/* decorative watermark numeral — drawn with CSS content so it
                    is never a text node (it repeats the visible index label) */}
                <span
                  aria-hidden="true"
                  role="presentation"
                  className="tile-numeral"
                  data-numeral={project.num}
                />
                <ul className="space-y-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <li key={t} className="label-xs text-faint">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`col-span-12 h-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:col-span-8 ${
                  hover ? "scale-[1.015]" : "scale-100"
                }`}
              >
                <ProjectVisual kind={project.visual} active={hover} wide />
              </div>
            </div>
          ) : (
            <div
              className={`absolute inset-0 flex items-center justify-center px-7 pt-16 pb-14 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                hover ? "scale-[1.015]" : "scale-100"
              }`}
            >
              <div className="h-full w-full">
                <ProjectVisual kind={project.visual} active={hover} />
              </div>
            </div>
          )}

          {/* hover wash */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 50% 100%, color-mix(in oklab, var(--color-signal) 5%, transparent), transparent 70%)",
            }}
          />

          {/* flow annotation */}
          <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center gap-x-2 gap-y-1">
            {project.flow.map((f, i) => (
              <span key={f} className="flex items-center gap-2">
                {i > 0 ? (
                  <span aria-hidden className="label-xs text-slate">
                    →
                  </span>
                ) : null}
                <span
                  className={`label-xs transition-colors duration-500 ${
                    i === project.flow.length - 1 && hover
                      ? "text-signal-dim"
                      : "text-faint"
                  }`}
                >
                  {f}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* caption below the frame */}
        <div className="mt-5 flex flex-1 items-start justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-[clamp(1.15rem,2.1vw,1.6rem)] leading-tight tracking-[-0.028em] text-bone">
              {project.title}
            </h3>
            <p className="body-base max-w-md !text-[0.9rem]">
              {project.summary}
            </p>
          </div>
          <span className="label-xs hidden shrink-0 pt-1 text-faint lg:block">
            {project.domain}
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

/* ---------------- the featured system ---------------- */

function FeaturedTile({ project }: { project: Project }) {
  const [hover, setHover] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView.viewport}
      transition={{ duration: 1.1, ease: easeExpo }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group relative pt-12 sm:pt-20"
    >
      <div className="hairline mb-10 h-px w-full sm:mb-14" />

      <div className="mb-8 flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <span className="label-xs text-ember">Featured system</span>
        <span aria-hidden className="h-px w-10 bg-charcoal" />
        <span className="label-xs text-faint">{project.num} / 07</span>
      </div>

      <Link
        to={`/work/${project.slug}`}
        data-cursor="project"
        data-cursor-label="OPEN"
        aria-label={`${project.title} — open case study`}
        className="block"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:pt-6">
            <h3 className="display-md max-w-md text-bone">{project.title}</h3>
            <p className="body-lead mt-7 max-w-md">{project.description}</p>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2">
              {project.tech.map((t) => (
                <li key={t} className="label-xs text-ash-dim">
                  {t}
                </li>
              ))}
            </ul>

            <span className="mt-10 inline-flex items-center gap-3 text-[0.94rem] text-bone">
              <span className="relative">
                Open case study
                <span
                  aria-hidden
                  className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
              </span>
              <span aria-hidden className="text-signal">
                →
              </span>
            </span>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-[28rem] overflow-hidden border border-charcoal bg-surface transition-colors duration-700 group-hover:border-slate sm:h-[34rem]">
              <span className="label-xs absolute top-5 left-5 z-10 text-faint">
                Orchestration graph
              </span>
              <div className="absolute inset-0 flex items-center justify-center px-6 pt-16 pb-10">
                <div className="h-full w-full max-w-[30rem]">
                  <ProjectVisual kind="agents" active={hover} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

/** A quiet marginal note that fills the offset column. */
function FigureNote() {
  return (
    <Reveal className="max-w-sm pb-8">
      <div className="flex gap-5">
        <div className="rule-v shrink-0" />
        <div className="space-y-3">
          <p className="label-xs text-faint">Note</p>
          <p className="body-base !text-[0.88rem]">
            Every case study describes the shape of the problem and the
            approach taken. No performance figures are quoted — the
            repositories are the record.
          </p>
        </div>
      </div>
    </Reveal>
  );
}
