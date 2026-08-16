import { Suspense, lazy } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { ProgressRail } from "@/components/ProgressRail";
import { Home } from "@/pages/Home";
import { sections } from "@/data/site";
import { useActiveSection } from "@/lib/hooks";
import { easeExpo } from "@/lib/motion";

// case studies are only fetched when a project is opened
const ProjectDetail = lazy(() =>
  import("@/pages/ProjectDetail").then((m) => ({ default: m.ProjectDetail })),
);

const sectionIds = sections.map((s) => s.id);

export default function App() {
  const location = useLocation();
  const active = useActiveSection(sectionIds);
  const onHome = location.pathname === "/";

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:bg-graphite focus:px-4 focus:py-2 focus:text-sm focus:text-bone"
      >
        Skip to content
      </a>

      <Navigation active={active} />
      {onHome ? <ProgressRail active={active} /> : null}

      <main id="main">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: easeExpo }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route
                path="/work/:slug"
                element={
                  <Suspense fallback={<CaseStudyFallback />}>
                    <ProjectDetail />
                  </Suspense>
                }
              />
              <Route path="*" element={<Home />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </MotionConfig>
  );
}

function CaseStudyFallback() {
  return (
    <div className="shell flex min-h-[70svh] items-center pt-32">
      <span className="label-xs text-faint">Loading case study…</span>
    </div>
  );
}
