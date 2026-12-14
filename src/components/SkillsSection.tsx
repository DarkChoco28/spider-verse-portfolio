"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Layers, Wrench } from "lucide-react";
import { CORE_SKILLS, PORTFOLIO_OWNER } from "@/data/portfolio";
import { SkillBrandIcon } from "./SpiderAssets";

export function SkillsSection() {
  const [selectedSkillId, setSelectedSkillId] = useState<string>("nextjs");

  const activeSkills = CORE_SKILLS.filter((s) => !s.isMore);
  const selectedSkill =
    activeSkills.find((s) => s.id === selectedSkillId) || activeSkills[0];

  return (
    <section
      id="skills"
      className="scroll-mt-16 relative overflow-hidden bg-[#050716] py-20 sm:py-24 border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="halftone-red absolute left-0 top-0 h-72 w-72 opacity-25 [mask-image:radial-gradient(ellipse_at_top_left,black_25%,transparent_75%)]" />
        <div className="absolute right-[10%] bottom-0 h-80 w-80 rounded-full bg-[#2563eb]/15 blur-[130px]" />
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
            <span className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#00d2ff]">
              TECH ARSENAL &amp; FOCUS
            </span>
            <h2 className="mt-1 font-brush text-4xl sm:text-5xl text-white -rotate-1 brush-shadow-white">
              SKILLS &amp; <span className="text-[#e51923]">STACK</span>
            </h2>
            <div className="mt-2 h-1 w-36 bg-gradient-to-r from-[#e51923] via-[#00d2ff] to-transparent rounded-full" />
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-300">
            Teknologi dan perangkat pengembangan yang digunakan untuk membangun
            aplikasi web modern serta mendukung eksplorasi di bidang otomotif.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive 7-Skill Comic Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
            {activeSkills.map((skill, index) => {
              const isSelected = skill.id === selectedSkill.id;
              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedSkillId(skill.id)}
                  className={`chromatic-card group relative flex flex-col items-center justify-center rounded-2xl border p-5 text-center transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#e51923] bg-[#13173a] shadow-[0_0_24px_rgba(229,25,35,0.28)]"
                      : "border-white/10 bg-[#0b0e25]/90 hover:border-white/30 hover:bg-[#111535]"
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center">
                    <SkillBrandIcon id={skill.id} />
                  </div>
                  <span className="mt-3 font-condensed text-base font-bold tracking-wider text-white">
                    {skill.name}
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-slate-400">
                    {skill.category}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Selected Skill + Domain Focus Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Active Skill Inspector */}
            <div className="chromatic-card rounded-2xl border border-[#e51923]/40 bg-gradient-to-br from-[#0e1230] to-[#070919] p-6 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/15 bg-black/40">
                  <SkillBrandIcon id={selectedSkill.id} />
                </div>
                <div>
                  <span className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#ff4b55]">
                    {selectedSkill.category}
                  </span>
                  <h3 className="font-condensed text-2xl font-extrabold uppercase tracking-wide text-white">
                    {selectedSkill.name}
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {selectedSkill.description}
              </p>
            </div>

            {/* Domain Pillars (Factual from user prompt) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#0a0d22] p-5">
                <div className="flex items-center gap-2.5 text-[#00d2ff]">
                  <Layers className="h-4 w-4" />
                  <span className="font-condensed text-xs font-bold uppercase tracking-[0.18em]">
                    BIDANG UTAMA
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PORTFOLIO_OWNER.fields.map((field) => (
                    <span
                      key={field}
                      className="rounded-md border border-[#00d2ff]/30 bg-[#00d2ff]/10 px-3 py-1 font-condensed text-sm font-semibold text-slate-100"
                    >
                      {field}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0a0d22] p-5">
                <div className="flex items-center gap-2.5 text-[#e51923]">
                  <Wrench className="h-4 w-4" />
                  <span className="font-condensed text-xs font-bold uppercase tracking-[0.18em]">
                    MINAT &amp; EKSPLORASI
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  {PORTFOLIO_OWNER.interests.join(" • ")}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
