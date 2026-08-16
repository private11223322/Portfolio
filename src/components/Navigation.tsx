import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { site } from "@/data/site";
import { useScrolled, useScrollLock } from "@/lib/hooks";
import { easeExpo } from "@/lib/motion";

const items = [
  { id: "work", label: "Work", index: "03" },
  { id: "system", label: "System", index: "02" },
  { id: "context", label: "About", index: "01" },
  { id: "contact", label: "Contact", index: "06" },
];

// display order left→right, but keep the numeric mapping above
const ordered = ["work", "system", "context", "contact"].map(
  (id) => items.find((i) => i.id === id)!,
);

export function Navigation({ active }: { active: string }) {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const reduced = useReducedMotion();

  useScrollLock(open);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goto = useCallback(
    (id: string) => {
      setOpen(false);
      const scroll = () => {
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        });
      };

      if (location.pathname !== "/") {
        navigate("/", { state: { scrollTo: id } });
      } else {
        scroll();
      }
    },
    [location.pathname, navigate, reduced],
  );

  const onHome = location.pathname === "/";

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: easeExpo, delay: 0.35 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        {/* the bar compresses and gains a surface once scrolled */}
        <motion.div
          animate={{
            backgroundColor: scrolled
              ? "color-mix(in oklab, var(--color-obsidian) 72%, transparent)"
              : "color-mix(in oklab, var(--color-obsidian) 0%, transparent)",
            borderBottomColor: scrolled
              ? "color-mix(in oklab, var(--color-slate) 62%, transparent)"
              : "color-mix(in oklab, var(--color-slate) 0%, transparent)",
            backdropFilter: scrolled ? "blur(14px)" : "blur(0px)",
          }}
          transition={{ duration: 0.65, ease: easeExpo }}
          className="border-b"
          style={{ WebkitBackdropFilter: scrolled ? "blur(14px)" : undefined }}
        >
          <nav
            aria-label="Primary"
            className="shell flex items-center justify-between"
          >
            <motion.div
              animate={{ paddingBlock: scrolled ? 14 : 26 }}
              transition={{ duration: 0.65, ease: easeExpo }}
              className="flex w-full items-center justify-between"
            >
              {/* monogram */}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  if (onHome) {
                    window.scrollTo({
                      top: 0,
                      behavior: reduced ? "auto" : "smooth",
                    });
                  } else {
                    navigate("/");
                  }
                }}
                data-cursor="link"
                className="group flex items-baseline gap-2.5"
                aria-label={`${site.name} — home`}
              >
                <span className="text-[0.95rem] tracking-[0.02em] text-bone">
                  {site.initials}
                </span>
                <span
                  aria-hidden
                  className="label-xs hidden text-faint transition-colors duration-500 group-hover:text-signal sm:inline"
                >
                  AI / ML
                </span>
              </a>

              {/* desktop links */}
              <ul className="hidden items-center gap-9 md:flex">
                {ordered.map((item) => {
                  const isActive = onHome && active === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => goto(item.id)}
                        data-cursor="link"
                        aria-current={isActive ? "true" : undefined}
                        className="group relative py-1"
                      >
                        <span
                          className={`label-sm transition-colors duration-500 ${
                            isActive
                              ? "text-bone"
                              : "text-ash-dim group-hover:text-bone-dim"
                          }`}
                        >
                          {item.label}
                        </span>
                        {/* the active-section indicator */}
                        {isActive ? (
                          <motion.span
                            layoutId="nav-indicator"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 34,
                            }}
                            className="absolute -bottom-1 left-0 h-px w-full bg-signal"
                          />
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* mobile trigger */}
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group flex items-center gap-3 md:hidden"
                aria-label="Open navigation"
                aria-expanded={open}
              >
                <span className="label-xs text-ash-dim">Menu</span>
                <span aria-hidden className="flex flex-col gap-[5px]">
                  <span className="block h-px w-6 bg-bone-dim" />
                  <span className="block h-px w-6 bg-bone-dim" />
                </span>
              </button>
            </motion.div>
          </nav>
        </motion.div>
      </motion.header>

      {/* full-screen mobile navigation */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: easeExpo }}
            className="fixed inset-0 z-[65] md:hidden"
          >
            <motion.div
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              exit={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.72, ease: easeExpo }}
              className="absolute inset-0 bg-pitch"
            />

            <div className="relative flex h-full flex-col">
              <div className="shell flex items-center justify-between py-[26px]">
                <span className="text-[0.95rem] text-bone">{site.initials}</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3"
                  aria-label="Close navigation"
                >
                  <span className="label-xs text-ash-dim">Close</span>
                  <span aria-hidden className="relative h-4 w-4">
                    <span className="absolute top-1/2 left-0 h-px w-4 rotate-45 bg-bone" />
                    <span className="absolute top-1/2 left-0 h-px w-4 -rotate-45 bg-bone" />
                  </span>
                </button>
              </div>

              <nav
                aria-label="Mobile"
                className="shell flex flex-1 flex-col justify-center"
              >
                <ul className="space-y-2">
                  {ordered.map((item, i) => (
                    <li key={item.id} className="overflow-hidden">
                      <motion.button
                        type="button"
                        initial={{ y: "110%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        exit={{ y: "60%", opacity: 0 }}
                        transition={{
                          duration: 0.8,
                          ease: easeExpo,
                          delay: 0.14 + i * 0.07,
                        }}
                        onClick={() => goto(item.id)}
                        className="flex w-full items-baseline gap-5 py-2 text-left"
                      >
                        <span className="label-xs w-6 text-signal">
                          {item.index}
                        </span>
                        <span className="display-md text-bone">
                          {item.label}
                        </span>
                      </motion.button>
                    </li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="shell space-y-4 pb-12"
              >
                <div className="hairline h-px w-full" />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="label-xs text-ash transition-colors hover:text-bone"
                  >
                    {site.email}
                  </a>
                  <div className="flex gap-5">
                    <a
                      href={site.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="label-xs text-ash-dim transition-colors hover:text-bone"
                    >
                      GitHub
                    </a>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="label-xs text-ash-dim transition-colors hover:text-bone"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
