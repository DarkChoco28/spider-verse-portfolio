"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Disc3, X } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      window.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#e51923]/50 bg-[#080b1d] shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-[#e51923] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#040510]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080b1d] via-[#080b1d]/30 to-transparent" />
              <div className="absolute bottom-4 left-6 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e51923] px-3 py-1 font-condensed text-xs font-bold uppercase tracking-[0.14em] text-white">
                  <Disc3 className="h-3.5 w-3.5" />
                  {project.status}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#00d2ff]/30 bg-[#00d2ff]/10 px-2.5 py-0.5 font-condensed text-xs font-bold uppercase tracking-[0.12em] text-[#7dd3fc]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-condensed text-3xl font-extrabold uppercase tracking-wide text-white"
              >
                {project.title}
              </h3>
              <p className="font-condensed text-sm font-semibold uppercase tracking-[0.14em] text-[#ff4b55]">
                {project.shortSubtitle}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {project.description}
              </p>

              <ul className="mt-5 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e51923]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-white/20 bg-white/5 px-5 py-2 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#e51923] hover:border-[#e51923] cursor-pointer"
                >
                  TUTUP
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
