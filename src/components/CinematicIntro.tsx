"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, Mouse, RotateCcw } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolio";
import type { IntroSceneHandle } from "@/lib/IntroScene";
import { loadIntroCompute, USE_WASM_COMPUTE } from "@/lib/introCompute";
import { SpiderEmblem } from "./SpiderAssets";

const INTRO_DURATION = 3800;
const GLITCH_MILESTONES: Record<number, boolean> = {
  24: true,
  48: true,
  67: true,
  86: true,
  96: true,
};
const FULL_NAME = `${PORTFOLIO_OWNER.firstName} ${PORTFOLIO_OWNER.lastName}`;

function statusForProgress(value: number): string {
  if (value < 25) return "INITIALIZING WEB MATRIX...";
  if (value < 55) return "SYNCING MULTIVERSE LAYERS...";
  if (value < 90) return "ENTERING MY WORLD...";
  if (value < 100) return "CALIBRATING PORTAL...";
  return "PORTAL READY";
}

export function CinematicIntro({ onFinished }: { onFinished: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<IntroSceneHandle | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const cyanRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const onFinishedRef = useRef(onFinished);
  const timersRef = useRef<number[]>([]);
  const exitingRef = useRef(false);
  const lastMilestoneRef = useRef(-1);

  const [glitching, setGlitching] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [portal, setPortal] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  // Progress is painted straight to the DOM so the 60fps loop never re-renders React.
  const paintProgress = useCallback((value: number) => {
    const floor = Math.floor(value);
    if (barRef.current) barRef.current.style.width = `${value}%`;
    if (cyanRef.current) cyanRef.current.style.width = `${Math.min(100, value + 1.8)}%`;
    if (percentRef.current) percentRef.current.textContent = `${floor}%`;
    if (statusRef.current) statusRef.current.textContent = statusForProgress(floor);
    if (trackRef.current) trackRef.current.setAttribute("aria-valuenow", String(floor));
    sceneRef.current?.setProgress(value);
  }, []);

  const schedule = useCallback((callback: () => void, delay: number): number => {
    const id = window.setTimeout(callback, delay);
    timersRef.current.push(id);
    return id;
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finish = useCallback(() => {
    onFinishedRef.current();
  }, []);

  const triggerExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    paintProgress(100);
    if (statusRef.current) statusRef.current.textContent = "PORTAL OPEN — ENTERING HOMEPAGE";
    setGlitching(true);
    schedule(() => setGlitching(false), 140);
    setExiting(true);
    schedule(() => setPortal(true), 560);
    schedule(finish, 1960);
  }, [finish, paintProgress, schedule]);

  const replay = useCallback(() => {
    clearTimers();
    exitingRef.current = false;
    lastMilestoneRef.current = -1;
    setPortal(false);
    setExiting(false);
    paintProgress(0);
    setGlitching(false);
    setRunId((value) => value + 1);
  }, [clearTimers, paintProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 400);

    // TypeScript drives the intro immediately; WASM loads in the background.
    const computePromise = USE_WASM_COMPUTE
      ? loadIntroCompute(controller.signal).catch(() => null)
      : Promise.resolve(null);

    import("@/lib/IntroScene")
      .then(({ createIntroScene }) => {
        if (cancelled) return;
        try {
          const scene = createIntroScene(canvas);
          sceneRef.current = scene;
          canvas.dataset.compute = "typescript";
          computePromise.then((adapter) => {
            if (cancelled || !adapter || sceneRef.current !== scene) return;
            try {
              scene.setWebBuffers(adapter.buildWebBuffers());
              canvas.dataset.compute = adapter.source;
            } catch {
              // Keep the TypeScript buffers if the swap fails.
            }
          });
        } catch {
          sceneRef.current = null;
        }
      })
      .catch(() => {
        sceneRef.current = null;
      })
      .finally(() => window.clearTimeout(timeout));

    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeout);
      sceneRef.current?.destroy();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  useEffect(() => {
    paintProgress(0);
  }, [paintProgress]);

  useEffect(() => {
    let frameId = 0;
    let startTime = 0;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const t = Math.min(1, (timestamp - startTime) / INTRO_DURATION);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const value = eased * 100;
      paintProgress(value);

      const floor = Math.floor(value);
      if (GLITCH_MILESTONES[floor] && floor !== lastMilestoneRef.current) {
        lastMilestoneRef.current = floor;
        setGlitching(true);
        schedule(() => setGlitching(false), 140);
      }

      if (t < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        schedule(triggerExit, 450);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [runId, paintProgress, schedule, triggerExit]);

  return (
    <div
      aria-label="Cinematic intro"
      className={`fixed inset-0 z-[100] flex flex-col justify-between select-none overflow-hidden bg-[#07050c] text-slate-100 ${
        exiting ? "intro-portal-exit" : ""
      }`}
    >
      {/* WebGL atmosphere: aura, halftone, spiderweb, particles, skyline and comic arcs */}
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />

      {/* Top HUD */}
      <header className="relative z-30 flex w-full items-center justify-between gap-4 px-6 pt-6 md:px-10 md:pt-8">
        <span className="font-condensed text-[11px] uppercase tracking-[0.2em] text-slate-200 md:text-xs">
          {"// WELCOME TO MY PORTFOLIO"}
        </span>
        <span className="font-condensed text-[11px] uppercase tracking-[0.2em] text-slate-200 md:text-xs">
          {`// ${FULL_NAME}`}
        </span>
      </header>

      {/* Focal stage: emblem + chromatically glitched title + subtitle */}
      <section
        aria-label="Portfolio introduction"
        className="relative z-30 flex flex-1 flex-col items-center justify-center px-6 pt-4 text-center"
      >
        <div className="relative flex w-full max-w-4xl items-center justify-center">
          <div className="intro-emblem-surge pointer-events-none relative flex h-56 w-56 items-center justify-center mix-blend-screen [mask-image:radial-gradient(circle,black_44%,transparent_72%)] sm:h-72 sm:w-72 lg:h-[340px] lg:w-[340px]">
            <SpiderEmblem className="h-full w-full opacity-90 drop-shadow-[0_0_24px_rgba(229,25,35,0.8)]" />
          </div>

          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4">
            <div className="intro-title-in relative inline-block">
              <span
                aria-hidden="true"
                className="intro-title-cyan absolute inset-0 font-brush text-[34px] italic uppercase leading-none tracking-tight sm:text-[58px] lg:text-[76px]"
              >
                {FULL_NAME}
              </span>
              <span
                aria-hidden="true"
                className="intro-title-red absolute inset-0 font-brush text-[34px] italic uppercase leading-none tracking-tight sm:text-[58px] lg:text-[76px]"
              >
                {FULL_NAME}
              </span>
              <h1 className="intro-title-main relative font-brush text-[34px] italic uppercase leading-none tracking-tight text-white sm:text-[58px] lg:text-[76px]">
                {FULL_NAME}
              </h1>
            </div>

            <div className="flex items-center justify-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-white/60 sm:w-14" />
              <p className="bg-[#07050c]/85 px-3 py-1 font-condensed text-xs uppercase tracking-[0.25em] text-white sm:text-sm">
                PORTFOLIO
              </p>
              <span aria-hidden="true" className="h-px w-8 bg-white/60 sm:w-14" />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom rail: skip, glitch progress bar, scroll down */}
      <footer className="relative z-30 grid w-full grid-cols-1 items-end gap-4 px-6 pb-6 md:grid-cols-3 md:px-10 md:pb-8">
        <div className="order-2 flex items-center justify-start md:order-1">
          <button
            type="button"
            onClick={triggerExit}
            className="inline-flex items-center gap-2 border border-transparent px-3 py-2 font-condensed text-xs uppercase tracking-[0.18em] text-slate-200 transition-colors hover:border-[#ff1744]/40 hover:text-[#ff1744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00a3ff]"
          >
            <Mouse aria-hidden="true" className="h-4 w-4" />
            <span aria-hidden="true" className="h-4 w-px bg-white/30" />
            SKIP INTRO
          </button>
        </div>

        <div className="order-1 flex w-full flex-col items-center justify-end gap-2 md:order-2">
          <span
            ref={statusRef}
            aria-live="polite"
            className={`font-condensed text-[11px] uppercase tracking-[0.18em] text-slate-200 md:text-xs ${
              glitching ? "intro-glitch-burst" : ""
            }`}
          >
            INITIALIZING WEB MATRIX...
          </span>
          <div
            ref={trackRef}
            role="progressbar"
            aria-valuenow={0}
            aria-valuemin={0}
            aria-valuemax={100}
            className="relative h-1.5 w-full max-w-sm overflow-hidden rounded-sm border border-white/20 bg-[#2b2835]"
          >
            <div
              ref={cyanRef}
              aria-hidden="true"
              className="intro-bar-cyan absolute inset-y-0 left-0 bg-[#00a3ff]/75"
            />
            <div
              ref={barRef}
              className="intro-bar-fill relative h-full bg-[#ff1744] shadow-[0_0_14px_rgba(255,23,68,0.9)]"
            />
          </div>
          <span
            ref={percentRef}
            className={`font-condensed text-[11px] tabular-nums text-slate-200 md:text-xs ${
              glitching ? "intro-glitch-burst" : ""
            }`}
          >
            0%
          </span>
        </div>

        <div className="order-3 flex items-center justify-end">
          <button
            type="button"
            onClick={triggerExit}
            className="inline-flex items-center gap-2 border border-transparent px-3 py-2 font-condensed text-xs uppercase tracking-[0.18em] text-slate-200 transition-colors hover:text-[#00a3ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00a3ff]"
          >
            SCROLL DOWN
            <ArrowDown aria-hidden="true" className="h-4 w-4 text-[#ff1744] intro-chevron" />
          </button>
        </div>
      </footer>

      {/* Portal transition — brief cinematic hand-off to the homepage */}
      {portal && (
        <section
          aria-label="Homepage transition"
          onClick={finish}
          className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#07050c] px-6 text-center"
        >
          <p className="font-condensed text-sm uppercase tracking-[0.3em] text-[#ff1744]">
            PORTAL INITIALIZED
          </p>
          <p className="max-w-md font-sans text-sm text-slate-300">
            Transitioning to {PORTFOLIO_OWNER.fullName} homepage...
          </p>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              replay();
            }}
            className="inline-flex items-center gap-2 border border-[#ff1744] bg-[#ba002c] px-5 py-2 font-condensed text-sm uppercase tracking-[0.16em] text-white transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00a3ff]"
          >
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
            REPLAY INTRO
          </button>
        </section>
      )}
    </div>
  );
}
