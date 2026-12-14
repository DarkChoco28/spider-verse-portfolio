"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolio";
import { BrushButtonShape, CrownDoodle } from "./SpiderAssets";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 72]
  );
  const textParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 28]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * -16, y: ny * -10 });
  };

  const scrollToOverview = () => {
    const el = document.getElementById("overview");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
      className="relative min-h-[620px] lg:min-h-[660px] xl:min-h-[700px] w-full overflow-hidden bg-[#010312] pt-16"
    >
      {/* Left Halftone, Comic Slash Shards & Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="halftone-blue absolute -left-10 top-6 h-72 w-72 opacity-60 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]" />
        <div className="halftone-red absolute -left-8 bottom-8 h-64 w-80 opacity-65 [mask-image:radial-gradient(ellipse_at_bottom_left,black_35%,transparent_72%)]" />

        {/* Comic Red & Blue Diagonal Energy Shards */}
        <svg
          viewBox="0 0 320 640"
          fill="none"
          className="absolute left-0 top-0 h-full w-40 sm:w-56 opacity-80"
        >
          <polygon points="0,190 54,230 14,265 0,255" fill="#e51923" opacity="0.75" />
          <polygon points="0,335 76,395 28,430 0,405" fill="#1d4ed8" opacity="0.55" />
          <polygon points="18,455 110,492 22,520" fill="#e51923" opacity="0.65" />
        </svg>

        {/* Electric Blue & Purple Comic Ambient Glow */}
        <div className="absolute left-[10%] top-[20%] h-72 w-72 rounded-full bg-[#2563eb]/15 blur-[110px]" />
        <div className="absolute right-[15%] top-[18%] h-96 w-96 rounded-full bg-[#7e22ce]/25 blur-[130px]" />
        <div className="absolute right-[26%] top-[36%] h-72 w-72 rounded-full bg-[#e51923]/20 blur-[100px]" />
      </div>

      {/* Right Hero Spider-Verse Illustration + Cityscape (Split wrappers prevent MotionValue vs animate conflict) */}
      <motion.div
        style={{ y: bgParallaxY }}
        className="pointer-events-none absolute -top-4 -bottom-4 right-0 z-10 w-full lg:w-[68%] xl:w-[64%]"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { x: mouseOffset.x, y: mouseOffset.y }
          }
          transition={{ type: "spring", stiffness: 55, damping: 20 }}
          className="h-full w-full"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -8, 0] }
            }
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative h-full w-full scale-[1.03]"
          >
            <img
              src="/images/hero-spider-city.png"
              alt="Spider-Verse masked hero leaping over night cityscape"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover object-right-top opacity-45 sm:opacity-65 lg:opacity-100 select-none"
            />
            {/* Smooth left-side and bottom gradient blend into dark navy */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#010312] via-[#010312]/70 lg:via-[#010312]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#010312]/80 to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Main Hero Content Grid */}
      <div className="relative z-20 mx-auto flex max-w-[1440px] items-center px-5 pb-24 pt-10 sm:px-8 sm:pt-14 lg:px-14 lg:pb-28 lg:pt-16">
        <motion.div
          style={{ y: textParallaxY }}
          className="max-w-xl lg:max-w-2xl"
        >
          {/* HELLO, I'M + Crown */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-1 flex items-end gap-2 pl-2 sm:pl-4"
          >
            <span className="font-brush text-lg sm:text-2xl tracking-wider text-white -rotate-6 inline-block brush-shadow-white">
              HELLO, I&apos;M
            </span>
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [-6, -2, -6], y: [0, -3, 0] }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <CrownDoodle className="h-7 w-9 sm:h-9 sm:w-11 -translate-y-1 drop-shadow-[0_0_8px_rgba(229,25,35,0.65)]" />
            </motion.div>
          </motion.div>

          {/* DAFIQ / FITRAH A. */}
          <motion.h1
            initial={{ opacity: 0, x: -30, skewX: -6 }}
            animate={{ opacity: 1, x: 0, skewX: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="select-none"
          >
            <span className="chromatic-title block font-brush text-[58px] sm:text-[82px] lg:text-[96px] xl:text-[110px] leading-[0.88] tracking-wide text-white -rotate-3 origin-left brush-shadow-white">
              {PORTFOLIO_OWNER.firstName}
            </span>
            <span className="mt-1 block font-brush text-[48px] sm:text-[68px] lg:text-[80px] xl:text-[94px] leading-[0.9] tracking-wide text-[#e51923] -rotate-3 origin-left brush-shadow-red">
              {PORTFOLIO_OWNER.lastName}
            </span>
          </motion.h1>

          {/* Crimson Brush Underline Slash */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-2 h-1.5 w-64 sm:w-80 origin-left -rotate-2 bg-gradient-to-r from-[#e51923] via-[#ff2e3a] to-transparent rounded-full shadow-[0_0_12px_rgba(229,25,35,0.8)]"
          />

          {/* Role Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 font-condensed text-xs sm:text-sm lg:text-[15px] font-semibold uppercase tracking-[0.22em] text-slate-200/90"
          >
            {PORTFOLIO_OWNER.roleLine}
          </motion.p>

          {/* Action Row: EXPLORE MORE + SCROLL DOWN */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center gap-6 sm:gap-9"
          >
            {/* Brush Stroke Button */}
            <motion.button
              type="button"
              onClick={scrollToOverview}
              whileHover={{ scale: 1.05, rotate: -1 }}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex h-13 min-w-[210px] items-center justify-center px-7 font-condensed text-[15px] font-bold uppercase tracking-[0.16em] text-white cursor-pointer focus:outline-none"
            >
              <BrushButtonShape className="absolute inset-0 h-full w-full drop-shadow-[0_6px_20px_rgba(229,25,35,0.45)] transition-transform duration-200 group-hover:scale-[1.03]" />
              <span className="relative z-10 flex items-center gap-2.5">
                EXPLORE MORE
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </motion.button>

            {/* SCROLL DOWN */}
            <motion.button
              type="button"
              onClick={scrollToOverview}
              whileHover={{ y: 2 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-3 font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-slate-300 transition-colors hover:text-white cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/5 transition-colors group-hover:border-[#e51923] group-hover:bg-[#e51923]/20">
                <motion.span
                  animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowDown className="h-4 w-4" />
                </motion.span>
              </span>
              <span>SCROLL DOWN</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Diagonal Spider-Verse Comic Divider at Hero Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-16 sm:h-20 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <polygon points="0,12 1440,68 1440,80 0,80" fill="#00d2ff" opacity="0.35" />
          <polygon points="0,14 1440,70 1440,80 0,24" fill="#e51923" />
          <polygon points="0,20 1440,76 1440,80 0,80" fill="#040510" />
        </svg>
      </div>
    </section>
  );
}
