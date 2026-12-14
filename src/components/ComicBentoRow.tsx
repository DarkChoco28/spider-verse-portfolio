"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  CORE_SKILLS,
  PORTFOLIO_OWNER,
  PROJECTS,
  ProjectItem,
} from "@/data/portfolio";
import { SkillBrandIcon } from "./SpiderAssets";

interface ComicBentoRowProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ComicBentoRow({ onSelectProject }: ComicBentoRowProps) {
  const featuredProject = PROJECTS[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="overview"
      aria-label="Portfolio Overview"
      className="scroll-mt-16 relative z-30 -mt-1 bg-[#040510] border-b border-white/10 overflow-hidden"
    >
      {/* Subtle Comic Halftone Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="halftone-red absolute left-0 bottom-0 h-44 w-48 opacity-45 [mask-image:radial-gradient(ellipse_at_bottom_left,black_30%,transparent_75%)]" />
        <div className="halftone-blue absolute right-0 bottom-0 h-44 w-56 opacity-45 [mask-image:radial-gradient(ellipse_at_bottom_right,black_30%,transparent_75%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-0">
          {/* PANEL 1: ABOUT ME */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="relative lg:col-span-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 lg:pr-10"
          >
            <div className="flex-1 min-w-0">
              <div className="inline-block">
                <h2 className="font-brush text-3xl sm:text-[34px] tracking-wide text-white -rotate-2">
                  ABOUT ME
                </h2>
                <div className="mt-1 h-[3px] w-28 -rotate-1 bg-gradient-to-r from-[#e51923] via-[#00d2ff] to-transparent rounded-full" />
              </div>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-300 max-w-xs">
                {PORTFOLIO_OWNER.shortBio}
              </p>

              <motion.button
                type="button"
                onClick={() => scrollToSection("about")}
                whileHover={{ scale: 1.03, x: 2 }}
                whileTap={{ scale: 0.96 }}
                className="mt-5 inline-flex items-center gap-2.5 rounded border border-[#e51923]/75 bg-[#19050b]/70 px-4 py-2 font-condensed text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#ff4b55] shadow-[0_0_15px_rgba(229,25,35,0.2)] transition-colors hover:bg-[#e51923] hover:text-white cursor-pointer"
              >
                <span>LEARN MORE</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.button>
            </div>

            {/* Tilted Comic Polaroid Frame */}
            <motion.div
              whileHover={{ rotate: 0, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              onClick={() => scrollToSection("about")}
              className="relative mx-auto sm:mx-0 w-44 sm:w-48 shrink-0 -rotate-3 cursor-pointer select-none"
            >
              {/* Masking Tape */}
              <div className="absolute -top-2.5 left-1/2 z-20 h-4 w-12 -translate-x-1/2 rotate-2 bg-slate-200/75 backdrop-blur-sm shadow-sm" />
              <div className="relative overflow-hidden border-[5px] border-slate-100 bg-slate-950 shadow-[0_14px_30px_rgba(0,0,0,0.85)]">
                <img
                  src="/images/about-spider-hoodie.png"
                  alt="Spider-Verse hoodie illustration overlooking night city"
                  className="aspect-[4/4.3] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/30" />
              </div>
            </motion.div>

            {/* Diagonal Slanted Comic Gutter Divider (Desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute right-2 -top-10 -bottom-10 w-[3px] -skew-x-12 bg-gradient-to-b from-[#00d2ff]/40 via-white/20 to-[#e51923]/55"
            />
          </motion.div>

          {/* PANEL 2: SKILLS */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="relative lg:col-span-3 lg:px-7"
          >
            <div className="inline-block">
              <h2 className="font-brush text-3xl sm:text-[34px] tracking-wide text-white -rotate-2">
                SKILLS
              </h2>
              <div className="mt-1 h-[3px] w-24 -rotate-1 bg-gradient-to-r from-[#e51923] to-transparent rounded-full" />
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-2.5">
              {CORE_SKILLS.map((skill) => (
                <motion.button
                  key={skill.id}
                  type="button"
                  onClick={() => scrollToSection("skills")}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  title={skill.name}
                  className="chromatic-card group flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0d102a]/85 p-2.5 text-center transition-colors hover:border-[#e51923]/60 hover:bg-[#14183b] cursor-pointer"
                >
                  <div className="flex h-10 w-10 items-center justify-center">
                    <SkillBrandIcon id={skill.id} />
                  </div>
                  <span className="mt-1.5 font-sans text-[10px] font-medium text-slate-200 group-hover:text-white truncate max-w-full">
                    {skill.name}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Diagonal Slanted Comic Gutter Divider (Desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute right-1 -top-10 -bottom-10 w-[3px] -skew-x-12 bg-gradient-to-b from-[#e51923]/55 via-white/20 to-[#00d2ff]/40"
            />
          </motion.div>

          {/* PANEL 3: PROJECTS */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="md:col-span-2 lg:col-span-4 lg:pl-7 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="inline-block">
                <h2 className="font-brush text-3xl sm:text-[34px] tracking-wide text-white -rotate-2">
                  PROJECTS
                </h2>
                <div className="mt-1 h-[3px] w-28 -rotate-1 bg-gradient-to-r from-[#e51923] to-transparent rounded-full" />
              </div>

              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="group inline-flex items-center gap-1.5 font-condensed text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#ff404c] transition-colors hover:text-white cursor-pointer"
              >
                <span>VIEW ALL</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Featured Project Card */}
            <motion.div
              whileHover={{ y: -3 }}
              onClick={() => onSelectProject(featuredProject)}
              className="chromatic-card group mt-4 flex items-center gap-4 rounded-2xl border border-white/15 bg-gradient-to-br from-[#0e112e]/95 via-[#090b1d]/95 to-[#1b0c34]/90 p-3.5 sm:p-4 shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-colors hover:border-[#e51923]/65 cursor-pointer"
            >
              {/* Tilted UI Preview Thumbnail */}
              <div className="relative h-24 w-28 sm:h-28 sm:w-32 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#060612] -rotate-2 transition-transform duration-300 group-hover:rotate-0 shadow-lg">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-condensed text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-white group-hover:text-[#ff4b55] transition-colors">
                  {featuredProject.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-snug text-slate-300">
                  {featuredProject.shortSubtitle}
                </p>
              </div>

              <motion.span
                whileHover={{ scale: 1.12 }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e51923] text-white shadow-[0_0_16px_rgba(229,25,35,0.6)] transition-transform group-hover:translate-x-0.5"
              >
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
