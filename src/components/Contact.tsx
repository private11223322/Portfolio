import { site } from "@/data/site";
import { ArrowLink, MaskLines, Reveal, SectionMark } from "@/components/Primitives";

/**
 * 06 / CONTACT — deliberately minimal. Real links only; no form that
 * pretends to send anything.
 */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-28 sm:py-36"
    >
      <div className="shell">
        <SectionMark index="06" label="Contact" />

        <h2 id="contact-heading" className="mt-14">
          <span className="sr-only">Let&rsquo;s build something intelligent.</span>
          <MaskLines
            ariaHidden
            className="display-lg block max-w-4xl text-bone"
            lines={[
              <>Let&rsquo;s build something</>,
              <>
                <span className="editorial-italic text-signal">intelligent.</span>
              </>,
            ]}
          />
        </h2>

        <div className="mt-16 grid gap-y-12 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-7">
            <Reveal>
              <a
                href={`mailto:${site.email}`}
                data-cursor="link"
                className="link-draw inline-block text-[clamp(1rem,2.4vw,1.6rem)] tracking-[-0.025em] break-all text-bone-dim transition-colors duration-500 hover:text-bone"
              >
                {site.email}
              </a>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-5">
                <ArrowLink href={`mailto:${site.email}`} external>
                  Email
                </ArrowLink>
                <ArrowLink href={site.linkedin} external tone="muted">
                  LinkedIn
                </ArrowLink>
                <ArrowLink href={site.github} external tone="muted">
                  GitHub
                </ArrowLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-2">
            <Reveal delay={0.12}>
              <div className="flex gap-6">
                <div className="rule-v shrink-0" />
                <div className="space-y-3">
                  <p className="label-xs text-faint">Response</p>
                  <p className="body-base max-w-xs !text-[0.9rem]">
                    Email is the most reliable way to reach me. Repositories
                    for everything shown here are public on GitHub.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
