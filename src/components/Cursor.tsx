import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useFinePointer } from "@/lib/hooks";

type CursorState = "default" | "link" | "project" | "hidden";

/**
 * Desktop-only cursor: a small solid point that tracks precisely, plus a
 * thin ring that lags slightly behind. The ring expands over links and
 * becomes a labelled reticle over project elements.
 *
 * Never rendered for touch/coarse pointers or reduced-motion users, and the
 * native cursor is only hidden while this is actually mounted.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const [state, setState] = useState<CursorState>("hidden");
  const [label, setLabel] = useState<string>("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 30, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 320, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;
    document.body.dataset.cursor = "on";
    return () => {
      delete document.body.dataset.cursor;
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);

      const el = (e.target as HTMLElement)?.closest?.(
        "[data-cursor]",
      ) as HTMLElement | null;

      if (el) {
        const kind = el.dataset.cursor as CursorState;
        setState(kind === "project" ? "project" : "link");
        setLabel(el.dataset.cursorLabel ?? "");
      } else {
        setState("default");
        setLabel("");
      }
    };

    const onLeave = () => setState("hidden");
    const onEnter = () => setState("default");

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ringSize = state === "project" ? 76 : state === "link" ? 42 : 26;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]">
      {/* central point */}
      <motion.div
        className="absolute rounded-full bg-bone"
        style={{
          x,
          y,
          width: 3,
          height: 3,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ opacity: state === "hidden" ? 0 : state === "project" ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      />

      {/* trailing ring */}
      <motion.div
        className="absolute grid place-items-center rounded-full border"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: state === "hidden" ? 0 : state === "default" ? 0.32 : 0.85,
          borderColor:
            state === "project" ? "var(--color-signal)" : "var(--color-bone)",
          backgroundColor:
            state === "project"
              ? "color-mix(in oklab, var(--color-signal) 8%, transparent)"
              : "transparent",
        }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      >
        {state === "project" && label ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="label-xs text-signal"
          >
            {label}
          </motion.span>
        ) : null}
      </motion.div>
    </div>
  );
}
