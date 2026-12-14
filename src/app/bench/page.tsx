"use client";

import React, { useEffect, useState } from "react";
import { runIntroBenchmark, type BenchmarkReport } from "@/lib/introBenchmark";

export default function BenchPage() {
  const [report, setReport] = useState<BenchmarkReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/wasm/intro_compute.wasm")
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.arrayBuffer();
      })
      .then((bytes) => runIntroBenchmark(bytes))
      .then((result) => {
        if (cancelled) return;
        if (result) setReport(result);
        else setError("WASM adapter tidak tersedia");
      })
      .catch((reason: unknown) => {
        if (!cancelled) setError(String(reason));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#07050c] px-6 py-10 font-sans text-slate-100">
      <h1 className="font-condensed text-2xl uppercase tracking-[0.2em] text-white">
        Intro Compute Benchmark
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-400">
        100 warm-up · 1000 iterasi × 5 putaran · median sebagai hasil utama.
        Waktu dalam milidetik.
      </p>
      {error && <p className="mt-6 text-sm text-[#ff1744]">Error: {error}</p>}
      {!report && !error && <p className="mt-6 text-sm text-slate-400">Menjalankan benchmark…</p>}
      {report && (
        <pre
          aria-label="Benchmark report"
          className="mt-6 overflow-x-auto rounded-md border border-white/10 bg-black/40 p-4 text-xs leading-relaxed text-slate-200"
        >
          {JSON.stringify(report, null, 2)}
        </pre>
      )}
    </main>
  );
}
