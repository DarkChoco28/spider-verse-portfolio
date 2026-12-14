"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Menu, Moon, Sparkles, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/portfolio";
import { DiscordIcon, GitHubIcon, SpiderEmblem } from "./SpiderAssets";

interface NavbarProps {
  spiderFx: boolean;
  onToggleSpiderFx: () => void;
}

export function Navbar({ spiderFx, onToggleSpiderFx }: NavbarProps) {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [fxToast, setFxToast] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      // Highlight Contact when scrolled to the bottom of the page
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveId("contact");
        return;
      }

      let currentId = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 180) {
          currentId = item.id;
        }
      }
      setActiveId(currentId);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!fxToast) return;
    const timer = window.setTimeout(() => setFxToast(null), 1800);
    return () => window.clearTimeout(timer);
  }, [fxToast]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setActiveId(id);
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleFxClick = () => {
    const nextState = !spiderFx;
    onToggleSpiderFx();
    setFxToast(nextState ? "Spider-Sense FX: ON" : "Spider-Sense FX: OFF");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#030512]/90 backdrop-blur-md border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
          : "bg-gradient-to-b from-[#030512]/90 via-[#030512]/45 to-transparent"
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReducedMotion ? 0 : smoothProgress }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#00d2ff] via-[#e51923] to-[#a855f7]"
      />

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Spider Emblem + Brush PORTFOLIO */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <motion.div
            whileHover={{ rotate: -8, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
          >
            <SpiderEmblem className="h-7 w-7 drop-shadow-[0_0_10px_rgba(229,25,35,0.65)]" />
          </motion.div>
          <span className="font-brush text-lg sm:text-xl tracking-wide text-white -skew-x-6 transition-colors group-hover:text-[#e51923]">
            PORTFOLIO
          </span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-1.5 font-condensed text-[15px] font-semibold tracking-[0.14em] transition-colors ${
                  isActive
                    ? "text-[#e51923]"
                    : "text-slate-200/90 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] bg-[#e51923] shadow-[0_0_8px_#e51923]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Social + Spider-FX Toggle + Mobile Trigger */}
        <div className="relative flex items-center gap-2.5">
          <motion.a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            whileHover={{ scale: 1.1, y: -1 }}
            whileTap={{ scale: 0.94 }}
            title="GitHub & Contact"
            aria-label="GitHub & Contact"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-100 ring-1 ring-white/15 backdrop-blur-sm transition-colors hover:bg-[#e51923] hover:text-white hover:ring-[#e51923]"
          >
            <GitHubIcon className="h-4 w-4" />
          </motion.a>

          <motion.a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            whileHover={{ scale: 1.1, y: -1 }}
            whileTap={{ scale: 0.94 }}
            title="Discord & Contact"
            aria-label="Discord & Contact"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-100 ring-1 ring-white/15 backdrop-blur-sm transition-colors hover:bg-[#5865F2] hover:text-white hover:ring-[#5865F2]"
          >
            <DiscordIcon className="h-4 w-4" />
          </motion.a>

          <motion.button
            type="button"
            onClick={handleFxClick}
            whileHover={{ scale: 1.1, y: -1 }}
            whileTap={{ scale: 0.94 }}
            title={
              spiderFx
                ? "Spider-Sense Chromatic FX: ON"
                : "Spider-Sense Chromatic FX: OFF"
            }
            aria-label="Toggle Spider-Sense visual effect"
            aria-pressed={spiderFx}
            className={`flex h-8 w-8 items-center justify-center rounded-full ring-1 backdrop-blur-sm transition-colors cursor-pointer ${
              spiderFx
                ? "bg-[#e51923]/25 text-white ring-[#e51923] shadow-[0_0_12px_rgba(229,25,35,0.5)]"
                : "bg-white/10 text-slate-100 ring-white/15 hover:bg-white/20"
            }`}
          >
            {spiderFx ? (
              <Sparkles className="h-4 w-4 text-[#00d2ff]" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </motion.button>

          {/* Subtle FX Toast */}
          <AnimatePresence>
            {fxToast && (
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="pointer-events-none absolute right-0 top-11 whitespace-nowrap rounded-md border border-white/15 bg-[#0a0d22]/95 px-2.5 py-1 font-condensed text-xs font-bold uppercase tracking-[0.14em] text-slate-100 shadow-lg"
              >
                {fxToast}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white md:hidden cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-b border-white/10 bg-[#050716]/95 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`rounded-md px-3 py-2.5 font-condensed text-base font-bold tracking-[0.16em] transition-colors ${
                      isActive
                        ? "bg-[#e51923]/15 text-[#e51923] border-l-2 border-[#e51923]"
                        : "text-slate-200 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
