import { Reveal, SectionMark, MaskLines } from "@/components/Primitives";

/**
 * 05 / EXPERIENCE
 *
 * No employment history was supplied, so none is implied. This section states
 * the current focus honestly and stops — which reads as confidence rather
 * than as an omission.
 */
export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-28 sm:py-36"
    >
      <div className="shell">
        <SectionMark index="05" label="Experience" />

        <div className="mt-14 grid gap-y-12 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-8">
            <h2 id="experience-heading">
              <span className="sr-only">
                Currently focused on building and experimenting with
                machine-learning systems.
              </span>
              <MaskLines
                ariaHidden
                className="display-md block max-w-3xl text-bone"
                lines={[
                  <>Currently focused on building</>,
                  <>and experimenting with</>,
                  <>machine-learning systems.</>,
                ]}
              />
            </h2>

            <Reveal delay={0.1}>
              <p className="body-lead mt-10 max-w-xl">
                From predictive models to containerized applications.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:pt-3">
            <Reveal delay={0.15}>
              <div className="flex gap-6">
                <div className="rule-v shrink-0" />
                <dl className="space-y-7">
                  <div className="space-y-2">
                    <dt className="label-xs text-faint">Status</dt>
                    <dd className="label-sm flex items-center gap-2.5 text-bone-dim">
                      <span
                        aria-hidden
                        className="pulse-dot inline-block h-1 w-1 rounded-full bg-signal"
                      />
                      Building
                    </dd>
                  </div>
                  <div className="space-y-2">
                    <dt className="label-xs text-faint">Working across</dt>
                    <dd className="label-sm text-bone-dim">
                      Models · APIs · Containers
                    </dd>
                  </div>
                  <div className="space-y-2">
                    <dt className="label-xs text-faint">Open to</dt>
                    <dd className="label-sm text-bone-dim">
                      Engineering collaboration
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
