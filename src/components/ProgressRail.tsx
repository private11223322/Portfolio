import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { sections } from "@/data/site";

/**
 * A vertical chapter rail, desktop only. It reports position without
 * demanding attention: hairline ticks, one filled dot, a tiny numeric.
 */
export function ProgressRail({ active }: { active: string }) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  const chapters = sections.filter((s) => s.id !== "index");

  return (
    <aside
      aria-hidden
      className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 lg:block xl:right-9"
    >
      <div className="flex flex-col items-end gap-4">
        {/* the scroll bar itself */}
        <div className="relative mb-2 h-24 w-px bg-charcoal">
          <motion.div
            style={{ scaleY: reduced ? 1 : progress }}
            className="absolute inset-0 origin-top bg-signal-dim"
          />
        </div>

        {chapters.map((s) => {
          const isActive = active === s.id;
          return (
            <div key={s.id} className="flex items-center gap-3">
              <motion.span
                animate={{
                  opacity: isActive ? 1 : 0,
                  x: isActive ? 0 : 6,
                }}
                transition={{ duration: 0.45 }}
                className="label-xs text-ash-dim"
              >
                {s.label}
              </motion.span>
              <span className="label-xs w-4 text-right text-faint">
                {s.index}
              </span>
              <motion.span
                animate={{
                  backgroundColor: isActive
                    ? "var(--color-signal)"
                    : "var(--color-slate)",
                  width: isActive ? 14 : 7,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="h-px"
              />
            </div>
          );
        })}
      </div>
    </aside>
  );
}
