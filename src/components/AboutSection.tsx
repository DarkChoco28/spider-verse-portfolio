"use client";

import React from "react";
import { motion } from "framer-motion";
import { Car, Code2, Cpu, GraduationCap, MapPin } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolio";

export function AboutSection() {
  const highlights = [
    {
      icon: MapPin,
      label: "Domisili",
      value: PORTFOLIO_OWNER.location,
      accent: "text-[#e51923]",
    },
    {
      icon: GraduationCap,
      label: "Status",
      value: PORTFOLIO_OWNER.status,
      accent: "text-[#00d2ff]",
    },
    {
      icon: Code2,
      label: "Bidang Utama",
      value: "Full-Stack Development",
      accent: "text-[#e51923]",
    },
    {
      icon: Car,
      label: "Teknologi & Minat",
      value: "Automotive Technology",
      accent: "text-[#a855f7]",
    },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-16 relative overflow-hidden bg-[#030511] py-20 sm:py-24 border-b border-white/10"
    >
      {/* Background Halftone & Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="halftone-blue absolute right-0 top-0 h-72 w-72 opacity-30 [mask-image:radial-gradient(ellipse_at_top_right,black_25%,transparent_75%)]" />
        <div className="absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#e51923]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
        >
          {/* Left: Comic Photo Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              whileHover={{ rotate: 0, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="relative w-full max-w-sm -rotate-2"
            >
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-[#e51923]/40 via-[#7e22ce]/30 to-[#00d2ff]/40 blur-lg opacity-70" />
              <div className="relative overflow-hidden rounded-xl border-4 border-slate-100 bg-[#070a1c] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                <div className="relative overflow-hidden rounded-md">
                  <img
                    src="/images/about-spider-hoodie.png"
                    alt="Dafiq Fitrah A. Spider-Verse profile illustration"
                    className="aspect-[4/4.2] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030511]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="rounded bg-[#e51923] px-2.5 py-0.5 font-condensed text-xs font-bold uppercase tracking-[0.16em] text-white">
                      {PORTFOLIO_OWNER.status}
                    </span>
                    <span className="font-condensed text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                      {PORTFOLIO_OWNER.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Factual Identity & Story */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e51923]/40 bg-[#e51923]/10 px-3.5 py-1 font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#ff4b55]">
              <Cpu className="h-3.5 w-3.5" />
              <span>IDENTITY // EARTH-ID</span>
            </div>

            <h2 className="mt-4 font-brush text-4xl sm:text-5xl text-white -rotate-1 brush-shadow-white">
              ABOUT <span className="text-[#e51923]">ME</span>
            </h2>
            <div className="mt-2 h-1 w-36 bg-gradient-to-r from-[#e51923] via-[#00d2ff] to-transparent rounded-full" />

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-200">
              {PORTFOLIO_OWNER.extendedBio}
            </p>

            {/* Quick Facts Grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -3 }}
                    className="chromatic-card rounded-xl border border-white/10 bg-[#0a0d22]/90 p-4 transition-colors hover:border-[#e51923]/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/10">
                        <Icon className={`h-5 w-5 ${item.accent}`} />
                      </div>
                      <div>
                        <p className="font-condensed text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                          {item.label}
                        </p>
                        <p className="font-sans text-sm sm:text-base font-semibold text-white">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Interests */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <span className="font-condensed text-xs font-bold uppercase tracking-[0.18em] text-slate-400 mr-2">
                MINAT:
              </span>
              {PORTFOLIO_OWNER.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-md border border-white/15 bg-[#0e122e] px-3 py-1 font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-slate-200"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
