"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { NAV_ITEMS, PORTFOLIO_OWNER } from "@/data/portfolio";
import { DiscordIcon, GitHubIcon, SpiderEmblem } from "./SpiderAssets";

export function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="relative border-t border-[#e51923]/30 bg-[#02030a] py-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <SpiderEmblem className="h-7 w-7" />
            <div>
              <span className="font-brush text-lg tracking-wide text-white -skew-x-6 inline-block">
                PORTFOLIO
              </span>
              <p className="text-xs text-slate-400">
                {PORTFOLIO_OWNER.fullName} • {PORTFOLIO_OWNER.location}
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-5 sm:gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-slate-400 transition-colors hover:text-[#e51923] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              aria-label="GitHub & Contact"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 transition-colors hover:bg-[#e51923] hover:text-white cursor-pointer"
            >
              <GitHubIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              aria-label="Discord & Contact"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 transition-colors hover:bg-[#5865F2] hover:text-white cursor-pointer"
            >
              <DiscordIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              aria-label="Kembali ke atas"
              className="flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 font-condensed text-xs font-bold uppercase tracking-[0.14em] text-slate-200 transition-colors hover:border-[#e51923] hover:bg-[#e51923] hover:text-white cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          © 2026 {PORTFOLIO_OWNER.fullName}. Built with Next.js, TypeScript,
          Tailwind CSS &amp; Framer Motion.
        </div>
      </div>
    </footer>
  );
}
