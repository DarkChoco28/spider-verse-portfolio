"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Car, Code } from "lucide-react";
import { EXPERIENCES, ExperienceItem } from "@/data/portfolio";

const accentStyles: Record<
  ExperienceItem["accent"],
  { border: string; badge: string; dot: string }
> = {
  red: {
    border: "hover:border-[#e51923]/70",
    badge: "bg-[#e51923]/15 text-[#ff4b55] border-[#e51923]/40",
    dot: "bg-[#e51923] shadow-[0_0_12px_#e51923]",
  },
  blue: {
    border: "hover:border-[#00d2ff]/70",
    badge: "bg-[#00d2ff]/15 text-[#38bdf8] border-[#00d2ff]/40",
    dot: "bg-[#00d2ff] shadow-[0_0_12px_#00d2ff]",
  },
  purple: {
    border: "hover:border-[#a855f7]/70",
    badge: "bg-[#a855f7]/15 text-[#c084fc] border-[#a855f7]/40",
    dot: "bg-[#a855f7] shadow-[0_0_12px_#a855f7]",
  },
};

function getExperienceIcon(id: string) {
  if (id === "smk-student") return BookOpen;
  if (id === "fullstack-dev") return Code;
  return Car;
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 relative overflow-hidden bg-[#050716] py-20 sm:py-24 border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="halftone-red absolute right-0 bottom-0 h-72 w-72 opacity-25 [mask-image:radial-gradient(ellipse_at_bottom_right,black_25%,transparent_75%)]" />
        <div className="absolute left-[15%] top-1/4 h-72 w-72 rounded-full bg-[#2563eb]/12 blur-[120px]" />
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
              EDUCATION &amp; FOCUS JOURNEY
            </span>
            <h2 className="mt-1 font-brush text-4xl sm:text-5xl text-white -rotate-1 brush-shadow-white">
              EXPERIENCE &amp; <span className="text-[#e51923]">BACKGROUND</span>
            </h2>
            <div className="mt-2 h-1 w-40 bg-gradient-to-r from-[#e51923] via-[#00d2ff] to-transparent rounded-full" />
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-300">
            Latar belakang pendidikan serta fokus pengembangan teknologi dan
            otomotif saat ini.
          </p>
        </motion.div>

        {/* Comic Issue Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EXPERIENCES.map((item, idx) => {
            const style = accentStyles[item.accent];
            const Icon = getExperienceIcon(item.id);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className={`chromatic-card relative flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0b0e24]/95 p-6 shadow-xl transition-colors ${style.border}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 font-condensed text-xs font-bold uppercase tracking-[0.16em] ${style.badge}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      {item.issueNumber}
                    </span>
                    <Icon className="h-5 w-5 text-slate-400" />
                  </div>

                  <p className="mt-4 font-condensed text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                    {item.category} • {item.location}
                  </p>
                  <h3 className="mt-1 font-condensed text-2xl font-extrabold uppercase tracking-wide text-white">
                    {item.role}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white/5 px-2.5 py-1 font-condensed text-xs font-semibold uppercase tracking-[0.12em] text-slate-200 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
