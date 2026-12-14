import {
  buildWebBuffersTS,
  createWasmAdapter,
  instantiateWasmExports,
  writeWebBuffersTS,
  WEB_VERTEX_COUNT,
  type WasmExports,
} from "./introCompute";

export interface BenchmarkStats {
  min: number;
  median: number;
  p95: number;
}

export interface BenchmarkReport {
  vertexCount: number;
  tolerance: number;
  warmupIterations: number;
  measuredIterations: number;
  rounds: number;
  wasmBytes: number;
  identical: boolean;
  maxPositionDifference: number;
  maxColorDifference: number;
  typescript: { pure: BenchmarkStats; endToEnd: BenchmarkStats };
  wasm: { pure: BenchmarkStats; endToEnd: BenchmarkStats };
  pureSpeedup: number;
  endToEndSpeedup: number;
}

const WARMUP = 100;
const MEASUREMENTS = 1000;
const ROUNDS = 5;
const TOLERANCE = 1e-5;

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function summarize(samples: number[]): BenchmarkStats {
  const sorted = [...samples].sort((a, b) => a - b);
  return {
    min: sorted[0],
    median: sorted[Math.floor(sorted.length / 2)],
    p95: sorted[Math.floor(sorted.length * 0.95)],
  };
}

function measure(callback: () => void): BenchmarkStats {
  const samples = new Array<number>(MEASUREMENTS);
  for (let i = 0; i < MEASUREMENTS; i++) {
    const start = performance.now();
    callback();
    samples[i] = performance.now() - start;
  }
  return summarize(samples);
}

function aggregate(rounds: BenchmarkStats[]): BenchmarkStats {
  return {
    min: Math.min(...rounds.map((round) => round.min)),
    median: median(rounds.map((round) => round.median)),
    p95: median(rounds.map((round) => round.p95)),
  };
}

export async function runIntroBenchmark(wasmBytes: ArrayBuffer): Promise<BenchmarkReport | null> {
  const exports: WasmExports | null = await instantiateWasmExports(wasmBytes);
  const adapter = exports ? createWasmAdapter(exports) : null;
  if (!exports || !adapter) return null;

  const tsBuffers = buildWebBuffersTS();
  const wasmBuffers = adapter.buildWebBuffers();
  let maxPositionDifference = 0;
  let maxColorDifference = 0;
  for (let i = 0; i < tsBuffers.positions.length; i++) {
    maxPositionDifference = Math.max(maxPositionDifference, Math.abs(tsBuffers.positions[i] - wasmBuffers.positions[i]));
    maxColorDifference = Math.max(maxColorDifference, Math.abs(tsBuffers.colors[i] - wasmBuffers.colors[i]));
  }
  const identical = maxPositionDifference <= TOLERANCE && maxColorDifference <= TOLERANCE;

  const length = WEB_VERTEX_COUNT * 3;
  const tsPositions = new Float32Array(length);
  const tsColors = new Float32Array(length);
  const wasmPositionsPointer = exports.alloc_f32(length);
  const wasmColorsPointer = exports.alloc_f32(length);

  const pureTs = () => writeWebBuffersTS(tsPositions, tsColors);
  const pureWasm = () => exports.build_web(wasmPositionsPointer, wasmColorsPointer);
  const endToEndTs = () => {
    buildWebBuffersTS();
  };
  const endToEndWasm = () => {
    adapter.buildWebBuffers();
  };

  for (let i = 0; i < WARMUP; i++) {
    pureTs();
    pureWasm();
    endToEndTs();
    endToEndWasm();
  }

  const rounds: Array<{ pureTs: BenchmarkStats; pureWasm: BenchmarkStats; endToEndTs: BenchmarkStats; endToEndWasm: BenchmarkStats }> = [];
  for (let round = 0; round < ROUNDS; round++) {
    rounds.push({
      pureTs: measure(pureTs),
      pureWasm: measure(pureWasm),
      endToEndTs: measure(endToEndTs),
      endToEndWasm: measure(endToEndWasm),
    });
  }

  exports.free_f32(wasmPositionsPointer, length);
  exports.free_f32(wasmColorsPointer, length);

  const typescriptPure = aggregate(rounds.map((round) => round.pureTs));
  const wasmPure = aggregate(rounds.map((round) => round.pureWasm));
  const typescriptEnd = aggregate(rounds.map((round) => round.endToEndTs));
  const wasmEnd = aggregate(rounds.map((round) => round.endToEndWasm));

  return {
    vertexCount: WEB_VERTEX_COUNT,
    tolerance: TOLERANCE,
    warmupIterations: WARMUP,
    measuredIterations: MEASUREMENTS,
    rounds: ROUNDS,
    wasmBytes: wasmBytes.byteLength,
    identical,
    maxPositionDifference,
    maxColorDifference,
    typescript: { pure: typescriptPure, endToEnd: typescriptEnd },
    wasm: { pure: wasmPure, endToEnd: wasmEnd },
    pureSpeedup: typescriptPure.median / wasmPure.median,
    endToEndSpeedup: typescriptEnd.median / wasmEnd.median,
  };
}
