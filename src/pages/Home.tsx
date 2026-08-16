import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { Hero } from "@/components/Hero";
import { Context } from "@/components/Context";
import { TechnologySystem } from "@/components/TechnologySystem";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ContainerSection } from "@/components/ContainerSection";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Coda } from "@/components/Coda";

export function Home() {
  const location = useLocation();
  const reduced = useReducedMotion();

  // returning from a case study scrolls back to the gallery
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!target) return;

    const id = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }, 80);

    window.history.replaceState({}, "");
    return () => window.clearTimeout(id);
  }, [location.state, reduced]);

  return (
    <>
      <Hero />
      <Context />
      <TechnologySystem />
      <ProjectGallery />
      <ContainerSection />
      <Experience />
      <Contact />
      <Coda />
    </>
  );
}
