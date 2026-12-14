//! WebGL-free geometry generation for the cinematic intro spiderweb.
//! No wasm-bindgen: only raw exports, so the .wasm stays tiny.

type Point = (f64, f64);
type Rgb = (f64, f64, f64);

const CENTER: Point = (0.0, 45.0);
const SPOKES: [Point; 10] = [
    (0.0, 490.0),
    (380.0, 490.0),
    (840.0, 330.0),
    (840.0, -90.0),
    (460.0, -490.0),
    (0.0, -490.0),
    (-460.0, -490.0),
    (-840.0, -90.0),
    (-840.0, 330.0),
    (-380.0, 490.0),
];
const RING_FRACTIONS: [f64; 6] = [0.16, 0.3, 0.46, 0.64, 0.84, 1.0];
const SPOKE_STEPS: usize = 10;
const RING_STEPS: usize = 6;
const VERTEX_COUNT: usize = (SPOKES.len() * SPOKE_STEPS + RING_FRACTIONS.len() * SPOKES.len() * RING_STEPS) * 2;

fn srgb_to_linear(value: f64) -> f64 {
    if value <= 0.04045 {
        value / 12.92
    } else {
        ((value + 0.055) / 1.055).powf(2.4)
    }
}

fn hex_to_linear(hex: &str) -> Rgb {
    let bytes = hex.as_bytes();
    let channel = |offset: usize| {
        let hi = (bytes[offset] as char).to_digit(16).unwrap() as f64;
        let lo = (bytes[offset + 1] as char).to_digit(16).unwrap() as f64;
        srgb_to_linear((hi * 16.0 + lo) / 255.0)
    };
    (channel(1), channel(3), channel(5))
}

fn lerp(a: Rgb, b: Rgb, t: f64) -> Rgb {
    (a.0 + (b.0 - a.0) * t, a.1 + (b.1 - a.1) * t, a.2 + (b.2 - a.2) * t)
}

fn web_color(x: f64) -> Rgb {
    let red = hex_to_linear("#ff1744");
    let violet = hex_to_linear("#7c3aed");
    let blue = hex_to_linear("#00a3ff");
    let t = ((x + 840.0) / 1680.0).clamp(0.0, 1.0);
    if t < 0.5 {
        lerp(red, violet, t * 2.0)
    } else {
        lerp(violet, blue, (t - 0.5) * 2.0)
    }
}

fn ring_point(a: Point, b: Point, fraction: f64, t: f64) -> Point {
    let x = a.0 + (b.0 - a.0) * t;
    let y = a.1 + (b.1 - a.1) * t;
    let sag = 1.0 - 0.05 * (std::f64::consts::PI * t).sin() * fraction;
    (
        CENTER.0 + (x - CENTER.0) * fraction * sag,
        CENTER.1 + (y - CENTER.1) * fraction * sag,
    )
}

unsafe fn write_segment(pos: *mut f32, color: *mut f32, cursor: &mut usize, a: Point, b: Point) {
    *pos.add(*cursor) = a.0 as f32;
    *pos.add(*cursor + 1) = a.1 as f32;
    *pos.add(*cursor + 2) = 0.0;
    *pos.add(*cursor + 3) = b.0 as f32;
    *pos.add(*cursor + 4) = b.1 as f32;
    *pos.add(*cursor + 5) = 0.0;

    let ca = web_color(a.0);
    let cb = web_color(b.0);
    *color.add(*cursor) = ca.0 as f32;
    *color.add(*cursor + 1) = ca.1 as f32;
    *color.add(*cursor + 2) = ca.2 as f32;
    *color.add(*cursor + 3) = cb.0 as f32;
    *color.add(*cursor + 4) = cb.1 as f32;
    *color.add(*cursor + 5) = cb.2 as f32;

    *cursor += 6;
}

#[no_mangle]
pub extern "C" fn web_vertex_count() -> usize {
    VERTEX_COUNT
}

#[no_mangle]
pub extern "C" fn alloc_f32(length: usize) -> *mut f32 {
    let mut buffer = Vec::<f32>::with_capacity(length);
    unsafe {
        buffer.set_len(length);
    }
    Box::into_raw(buffer.into_boxed_slice()) as *mut f32
}

#[no_mangle]
pub unsafe extern "C" fn free_f32(pointer: *mut f32, length: usize) {
    if !pointer.is_null() {
        drop(Vec::from_raw_parts(pointer, length, length));
    }
}

#[no_mangle]
pub unsafe extern "C" fn build_web(pos: *mut f32, color: *mut f32) {
    let mut cursor = 0usize;

    for end in SPOKES {
        for step in 0..SPOKE_STEPS {
            let t0 = step as f64 / SPOKE_STEPS as f64;
            let t1 = (step + 1) as f64 / SPOKE_STEPS as f64;
            write_segment(
                pos,
                color,
                &mut cursor,
                (
                    CENTER.0 + (end.0 - CENTER.0) * t0,
                    CENTER.1 + (end.1 - CENTER.1) * t0,
                ),
                (
                    CENTER.0 + (end.0 - CENTER.0) * t1,
                    CENTER.1 + (end.1 - CENTER.1) * t1,
                ),
            );
        }
    }

    for fraction in RING_FRACTIONS {
        for i in 0..SPOKES.len() {
            let a = SPOKES[i];
            let b = SPOKES[(i + 1) % SPOKES.len()];
            for step in 0..RING_STEPS {
                write_segment(
                    pos,
                    color,
                    &mut cursor,
                    ring_point(a, b, fraction, step as f64 / RING_STEPS as f64),
                    ring_point(a, b, fraction, (step + 1) as f64 / RING_STEPS as f64),
                );
            }
        }
    }
}
