/**
 * Spiderweb geometry generation shared by the cinematic intro.
 * TypeScript is the canonical fallback; the Rust/WASM module mirrors the
 * same algorithm and is only used when it wins the measured benchmark.
 */

/**
 * Measured on this project: WASM end-to-end median was ~1.1 ms vs TypeScript
 * ~0.2 ms (0.18x). WASM stays as an experiment; TypeScript is the default.
 */
export const USE_WASM_COMPUTE = false;

export interface WebBuffers {
  positions: Float32Array;
  colors: Float32Array;
}

export interface IntroComputeAdapter {
  source: "typescript" | "wasm";
  buildWebBuffers: () => WebBuffers;
}

type RGB = [number, number, number];
type Point = [number, number];

const CENTER: Point = [0, 45];
const SPOKES: Point[] = [
  [0, 490],
  [380, 490],
  [840, 330],
  [840, -90],
  [460, -490],
  [0, -490],
  [-460, -490],
  [-840, -90],
  [-840, 330],
  [-380, 490],
];
const RING_FRACTIONS = [0.16, 0.3, 0.46, 0.64, 0.84, 1];
const SPOKE_STEPS = 10;
const RING_STEPS = 6;
const SEGMENT_COUNT =
  SPOKES.length * SPOKE_STEPS + RING_FRACTIONS.length * SPOKES.length * RING_STEPS;
export const WEB_VERTEX_COUNT = SEGMENT_COUNT * 2;

function srgbToLinear(value: number): number {
  return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
}

function hexToLinear(hex: string): RGB {
  return [
    srgbToLinear(parseInt(hex.slice(1, 3), 16) / 255),
    srgbToLinear(parseInt(hex.slice(3, 5), 16) / 255),
    srgbToLinear(parseInt(hex.slice(5, 7), 16) / 255),
  ];
}

const RED = hexToLinear("#ff1744");
const VIOLET = hexToLinear("#7c3aed");
const BLUE = hexToLinear("#00a3ff");

function lerp(a: RGB, b: RGB, t: number): RGB {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function webColor(x: number): RGB {
  const t = Math.min(1, Math.max(0, (x + 840) / 1680));
  if (t < 0.5) return lerp(RED, VIOLET, t * 2);
  return lerp(VIOLET, BLUE, (t - 0.5) * 2);
}

function ringPoint(a: Point, b: Point, fraction: number, t: number): Point {
  const x = a[0] + (b[0] - a[0]) * t;
  const y = a[1] + (b[1] - a[1]) * t;
  const sag = 1 - 0.05 * Math.sin(Math.PI * t) * fraction;
  return [
    CENTER[0] + (x - CENTER[0]) * fraction * sag,
    CENTER[1] + (y - CENTER[1]) * fraction * sag,
  ];
}

export function writeWebBuffersTS(positions: Float32Array, colors: Float32Array): void {
  let cursor = 0;

  const pushSegment = (a: Point, b: Point): void => {
    positions[cursor++] = a[0];
    positions[cursor++] = a[1];
    positions[cursor++] = 0;
    positions[cursor++] = b[0];
    positions[cursor++] = b[1];
    positions[cursor++] = 0;

    const ca = webColor(a[0]);
    const cb = webColor(b[0]);
    colors[cursor - 6] = ca[0];
    colors[cursor - 5] = ca[1];
    colors[cursor - 4] = ca[2];
    colors[cursor - 3] = cb[0];
    colors[cursor - 2] = cb[1];
    colors[cursor - 1] = cb[2];
  };

  for (const end of SPOKES) {
    for (let step = 0; step < SPOKE_STEPS; step++) {
      const t0 = step / SPOKE_STEPS;
      const t1 = (step + 1) / SPOKE_STEPS;
      pushSegment(
        [CENTER[0] + (end[0] - CENTER[0]) * t0, CENTER[1] + (end[1] - CENTER[1]) * t0],
        [CENTER[0] + (end[0] - CENTER[0]) * t1, CENTER[1] + (end[1] - CENTER[1]) * t1]
      );
    }
  }

  for (const fraction of RING_FRACTIONS) {
    for (let i = 0; i < SPOKES.length; i++) {
      const a = SPOKES[i];
      const b = SPOKES[(i + 1) % SPOKES.length];
      for (let step = 0; step < RING_STEPS; step++) {
        pushSegment(
          ringPoint(a, b, fraction, step / RING_STEPS),
          ringPoint(a, b, fraction, (step + 1) / RING_STEPS)
        );
      }
    }
  }

}

export function buildWebBuffersTS(): WebBuffers {
  const length = WEB_VERTEX_COUNT * 3;
  const positions = new Float32Array(length);
  const colors = new Float32Array(length);
  writeWebBuffersTS(positions, colors);
  return { positions, colors };
}

export const typescriptCompute: IntroComputeAdapter = {
  source: "typescript",
  buildWebBuffers: buildWebBuffersTS,
};

export interface WasmExports {
  memory: WebAssembly.Memory;
  web_vertex_count: () => number;
  alloc_f32: (length: number) => number;
  free_f32: (pointer: number, length: number) => void;
  build_web: (positionsPointer: number, colorsPointer: number) => void;
}

export function createWasmAdapter(exports: WasmExports): IntroComputeAdapter | null {
  if (
    !(exports.memory instanceof WebAssembly.Memory) ||
    typeof exports.web_vertex_count !== "function" ||
    typeof exports.alloc_f32 !== "function" ||
    typeof exports.free_f32 !== "function" ||
    typeof exports.build_web !== "function" ||
    exports.web_vertex_count() !== WEB_VERTEX_COUNT
  ) {
    return null;
  }

  return {
    source: "wasm",
    buildWebBuffers: () => {
      const length = WEB_VERTEX_COUNT * 3;
      const positionsPointer = exports.alloc_f32(length);
      const colorsPointer = exports.alloc_f32(length);
      try {
        exports.build_web(positionsPointer, colorsPointer);
        const positions = new Float32Array(exports.memory.buffer, positionsPointer, length).slice();
        const colors = new Float32Array(exports.memory.buffer, colorsPointer, length).slice();
        return { positions, colors };
      } finally {
        exports.free_f32(positionsPointer, length);
        exports.free_f32(colorsPointer, length);
      }
    },
  };
}

export async function instantiateWasmExports(bytes: ArrayBuffer): Promise<WasmExports | null> {
  try {
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const exports = instance.exports as unknown as WasmExports;
    return createWasmAdapter(exports) ? exports : null;
  } catch {
    return null;
  }
}

export async function instantiateWasmAdapter(bytes: ArrayBuffer): Promise<IntroComputeAdapter | null> {
  const exports = await instantiateWasmExports(bytes);
  return exports ? createWasmAdapter(exports) : null;
}

export async function loadIntroCompute(
  signal?: AbortSignal,
  url = "/wasm/intro_compute.wasm"
): Promise<IntroComputeAdapter | null> {
  try {
    const response = await fetch(url, { signal, cache: "force-cache" });
    if (!response.ok) return null;
    const bytes = await response.arrayBuffer();
    if (bytes.byteLength > 50 * 1024) return null;
    return await instantiateWasmAdapter(bytes);
  } catch {
    return null;
  }
}
