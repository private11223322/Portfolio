import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getAdjacent, getProject, projects } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisuals";
import { ArrowLink, MaskLines, Reveal } from "@/components/Primitives";
import { easeExpo, inView } from "@/lib/motion";
import { site } from "@/data/site";

/**
 * Premium editorial case study. Opens in-app — the visitor is never thrown
 * straight out to GitHub. "Problem" and "Approach" stay general by design:
 * nothing about the implementation is invented.
 */
export function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = getProject(slug);
  const { prev, next, index } = getAdjacent(slug ?? "");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (!project) navigate("/", { replace: true });
  }, [project, navigate]);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} — ${site.name}`;
    return () => {
      document.title = `${site.name} | AI/ML Engineer`;
    };
  }, [project]);

  if (!project) return null;

  return (
    <article className="relative pt-32 sm:pt-40">
      {/* ---------- header ---------- */}
      <header className="shell">
        <Reveal>
          <Link
            to="/"
            state={{ scrollTo: "work" }}
            data-cursor="link"
            className="group inline-flex items-center gap-3"
          >
            <span
              aria-hidden
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
            >
              ←
            </span>
            <span className="label-sm text-ash-dim transition-colors duration-500 group-hover:text-bone">
              All work
            </span>
          </Link>
        </Reveal>

        <div className="mt-16 flex flex-wrap items-baseline gap-x-6 gap-y-3">
          <Reveal>
            <span className="label-sm text-signal">
              Project {project.num} / 07
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <span aria-hidden className="hidden h-px w-14 bg-charcoal sm:block" />
          </Reveal>
          <Reveal delay={0.08}>
            <span className="label-sm text-faint">{project.domain}</span>
          </Reveal>
        </div>

        <h1 className="mt-8">
          <span className="sr-only">{project.title}</span>
          <MaskLines
            ariaHidden
            className="display-lg block max-w-5xl text-bone"
            lines={project.title.split(" ").reduce<string[][]>(
              (acc, word, i, arr) => {
                // break the title into balanced lines of up to three words
                const per = arr.length > 4 ? 3 : 2;
                const row = Math.floor(i / per);
                acc[row] = [...(acc[row] ?? []), word];
                return acc;
              },
              [],
            ).map((row) => row.join(" "))}
          />
        </h1>

        <Reveal delay={0.15}>
          <p className="body-lead mt-10 max-w-2xl">{project.description}</p>
        </Reveal>
      </header>

      {/* ---------- system visualization ---------- */}
      <section aria-label="System visualization" className="shell mt-20 sm:mt-28">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <p className="label-xs text-faint">
            Figure {project.num} — System view
          </p>
          <p className="label-xs text-ash-dim">
            {project.flow.join("  →  ")}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: easeExpo }}
          className="relative overflow-hidden border border-charcoal bg-surface"
        >
          <div className="flex h-[22rem] items-center justify-center px-6 py-12 sm:h-[30rem] sm:px-16 sm:py-16">
            <div
              className={
                project.visual === "agents"
                  ? "h-full w-full max-w-sm"
                  : "h-full w-full max-w-2xl"
              }
            >
              <ProjectVisual
                kind={project.visual}
                active
                wide={project.visual === "pipeline" || project.visual === "series"}
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ---------- the flow, stated ---------- */}
      <section aria-label="Pipeline" className="shell mt-20 sm:mt-28">
        <ol className="grid gap-px overflow-hidden border border-charcoal bg-charcoal sm:grid-cols-2 lg:grid-cols-4">
          {project.flow.map((step, i) => (
            <motion.li
              key={step}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={inView.viewport}
              transition={{ duration: 0.7, delay: i * 0.07 }}
              className="flex min-h-[7.5rem] flex-col justify-between bg-obsidian p-6"
            >
              <span className="label-xs text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[0.98rem] leading-snug tracking-[-0.02em] text-bone-dim">
                {step}
              </span>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* ---------- problem / approach / stack ---------- */}
      <section className="shell mt-24 sm:mt-36">
        <div className="grid gap-y-16 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-8">
            <div className="space-y-16">
              <div>
                <Reveal>
                  <p className="label-sm mb-6 text-signal">Problem</p>
                </Reveal>
                <Reveal delay={0.05}>
                  <p className="text-[clamp(1.1rem,1.9vw,1.45rem)] leading-[1.55] tracking-[-0.018em] text-bone-dim">
                    {project.problem}
                  </p>
                </Reveal>
              </div>

              <div className="hairline h-px w-full" />

              <div>
                <Reveal>
                  <p className="label-sm mb-6 text-signal">Approach</p>
                </Reveal>
                <Reveal delay={0.05}>
                  <p className="text-[clamp(1.1rem,1.9vw,1.45rem)] leading-[1.55] tracking-[-0.018em] text-bone-dim">
                    {project.approach}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-32">
              <div className="flex gap-6">
                <div className="rule-v shrink-0" />
                <div className="w-full space-y-10">
                  <div className="space-y-4">
                    <p className="label-xs text-faint">Technology</p>
                    <ul className="space-y-2.5">
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="label-sm flex items-center gap-3 text-bone-dim"
                        >
                          <span
                            aria-hidden
                            className="h-[3px] w-[3px] shrink-0 rounded-full bg-faint"
                          />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <p className="label-xs text-faint">Repository</p>
                    <ArrowLink href={project.repo} external>
                      View Repository
                    </ArrowLink>
                  </div>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* ---------- project navigation ---------- */}
      <nav
        aria-label="Project navigation"
        className="shell mt-28 border-t border-charcoal pt-10 pb-24 sm:mt-40 sm:pb-32"
      >
        <div className="flex flex-col gap-10 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/"
            state={{ scrollTo: "work" }}
            data-cursor="link"
            className="group inline-flex items-center gap-3"
          >
            <span
              aria-hidden
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
            >
              ←
            </span>
            <span className="label-sm text-ash-dim transition-colors duration-500 group-hover:text-bone">
              All work
            </span>
          </Link>

          <span className="label-xs text-faint">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>

          {next ? (
            <Link
              to={`/work/${next.slug}`}
              data-cursor="project"
              data-cursor-label="NEXT"
              className="group flex flex-col items-start gap-2 sm:items-end"
            >
              <span className="label-xs text-faint">Next project</span>
              <span className="flex items-center gap-3">
                <span className="text-[1.05rem] tracking-[-0.02em] text-bone-dim transition-colors duration-500 group-hover:text-bone">
                  {next.title}
                </span>
                <span
                  aria-hidden
                  className="inline-block text-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </Link>
          ) : null}
        </div>

        {prev ? (
          <p className="label-xs mt-8 text-faint">
            Previous · {prev.title}
          </p>
        ) : null}
      </nav>
    </article>
  );
}
