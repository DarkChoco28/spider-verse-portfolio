"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Disc3, Sparkles } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const mainProject = PROJECTS[0];

  return (
    <section
      id="projects"
      className="scroll-mt-16 relative overflow-hidden bg-[#030511] py-20 sm:py-24 border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="halftone-blue absolute left-0 bottom-0 h-72 w-72 opacity-25 [mask-image:radial-gradient(ellipse_at_bottom_left,black_25%,transparent_75%)]" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#7e22ce]/15 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <span className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#ff4b55]">
              FEATURED WORK
            </span>
            <h2 className="mt-1 font-brush text-4xl sm:text-5xl text-white -rotate-1 brush-shadow-white">
              MY <span className="text-[#e51923]">PROJECTS</span>
            </h2>
            <div className="mt-2 h-1 w-36 bg-gradient-to-r from-[#e51923] via-[#00d2ff] to-transparent rounded-full" />
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-300">
            Karya utama yang dikembangkan menggunakan ekosistem web modern
            berbasis Next.js dan TypeScript.
          </p>
        </motion.div>

        {/* Featured Project Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="chromatic-card mt-10 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0e112e] via-[#080a1c] to-[#190a32] shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Project Visual Preview */}
            <div className="relative lg:col-span-6 p-6 sm:p-8 flex items-center justify-center bg-[#060714]/80 border-b lg:border-b-0 lg:border-r border-white/10">
              <div className="halftone-red pointer-events-none absolute inset-0 opacity-20" />
              <motion.div
                whileHover={{ scale: 1.03, rotate: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                onClick={() => onSelectProject(mainProject)}
                className="relative w-full max-w-md -rotate-1 overflow-hidden rounded-xl border-2 border-white/20 bg-[#050510] shadow-[0_18px_40px_rgba(0,0,0,0.85)] cursor-pointer"
              >
                <img
                  src={mainProject.image}
                  alt={mainProject.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#e51923] px-3 py-1 font-condensed text-xs font-bold uppercase tracking-[0.14em] text-white shadow">
                  <Disc3 className="h-3.5 w-3.5 motion-safe:animate-spin [animation-duration:6s]" />
                  <span>{mainProject.status}</span>
                </div>
              </motion.div>
            </div>

            {/* Project Details */}
            <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {mainProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#00d2ff]/30 bg-[#00d2ff]/10 px-2.5 py-1 font-condensed text-xs font-bold uppercase tracking-[0.12em] text-[#7dd3fc]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h3 className="mt-4 font-condensed text-3xl sm:text-4xl font-extrabold uppercase tracking-wide text-white">
                  {mainProject.title}
                </h3>
                <p className="mt-1 font-condensed text-base font-semibold uppercase tracking-[0.12em] text-[#ff4b55]">
                  {mainProject.shortSubtitle}
                </p>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  {mainProject.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {mainProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e51923]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  onClick={() => onSelectProject(mainProject)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#e51923] px-5 py-3 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_24px_rgba(229,25,35,0.45)] transition-colors hover:bg-[#ff2631] cursor-pointer"
                >
                  <span>LIHAT DETAIL PROYEK</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>

                <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400">
                  <Sparkles className="h-4 w-4 text-[#00d2ff]" />
                  <span>Proyek lainnya akan segera ditambahkan</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
