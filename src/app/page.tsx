"use client";

import React, { useEffect, useState } from "react";
import { ProjectItem } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ComicBentoRow } from "@/components/ComicBentoRow";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ProjectModal } from "@/components/ProjectModal";
import { CinematicIntro } from "@/components/CinematicIntro";

export default function HomePage() {
  const [spiderFx, setSpiderFx] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setShowIntro(true);
        }
      } catch {
        // Keep the homepage if the media query is unavailable.
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={spiderFx ? "spider-fx-active" : ""}>
      <Navbar
        spiderFx={spiderFx}
        onToggleSpiderFx={() => setSpiderFx((prev) => !prev)}
      />

      <main>
        <HeroSection />
        <ComicBentoRow onSelectProject={setSelectedProject} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {showIntro && <CinematicIntro onFinished={() => setShowIntro(false)} />}
    </div>
  );
}
