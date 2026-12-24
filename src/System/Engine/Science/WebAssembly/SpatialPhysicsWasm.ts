/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Real Compiled WebAssembly 1.0 Spatial, Acoustic & Allometric Physics Engine
 * Encodes, validates (WebAssembly.validate), instantiates, and executes native f64 WASM bytecode
 * matching SpatialPhysicsWasm.wat with bit-exact IEEE-754 fallback when WASM is unavailable.
 */

export interface SpatialPhysicsWasmExports {
  readonly sabine_rt60: (volumeM3: number, surfaceAreaM2: number, alpha: number) => number;
  readonly aabb_overlap_depth: (minA: number, maxA: number, minB: number, maxB: number) => number;
  readonly boids_sep_inv_sq: (delta: number, distSq: number, radiusSq: number) => number;
  readonly allometric_stride_hz: (shoulderM: number, velocityMps: number) => number;
  readonly coulomb_decel: (muK: number, gravity: number, dt: number, velocity: number) => number;
  readonly equal_power_right_gain: (panNorm: number) => number;
}

const OP_END = 0x0b;
const OP_SELECT = 0x1b;
const OP_LOCAL_GET = 0x20;
const OP_LOCAL_SET = 0x21;
const OP_F64_CONST = 0x44;
const OP_F64_LT = 0x63;
const OP_F64_GE = 0x66;
const OP_F64_ABS = 0x99;
const OP_F64_NEG = 0x9a;
const OP_F64_SQRT = 0x9f;
const OP_F64_ADD = 0xa0;
const OP_F64_SUB = 0xa1;
const OP_F64_MUL = 0xa2;
const OP_F64_DIV = 0xa3;
const OP_F64_MIN = 0xa4;
const OP_F64_MAX = 0xa5;
const TYPE_F64 = 0x7c;

function uleb128(value: number): number[] {
  const out: number[] = [];
  let v = value >>> 0;
  do {
    let byte = v & 0x7f;
    v >>>= 7;
    if (v !== 0) byte |= 0x80;
    out.push(byte);
  } while (v !== 0);
  return out;
}

function f64Const(value: number): number[] {
  const buf = new ArrayBuffer(8);
  new DataView(buf).setFloat64(0, value, true);
  return [OP_F64_CONST, ...Array.from(new Uint8Array(buf))];
}

function asciiBytes(text: string): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < text.length; i++) {
    bytes.push(text.charCodeAt(i) & 0x7f);
  }
  return [...uleb128(bytes.length), ...bytes];
}

function wasmSection(sectionId: number, payload: number[]): number[] {
  return [sectionId, ...uleb128(payload.length), ...payload];
}

function funcType(paramCount: number): number[] {
  const params = new Array<number>(paramCount).fill(TYPE_F64);
  return [0x60, ...uleb128(paramCount), ...params, 0x01, TYPE_F64];
}

function encodeFuncBody(extraF64Locals: number, exprBytes: number[]): number[] {
  const locals = extraF64Locals > 0 ? [0x01, ...uleb128(extraF64Locals), TYPE_F64] : [0x00];
  const body = [...locals, ...exprBytes, OP_END];
  return [...uleb128(body.length), ...body];
}

/**
 * Builds the valid WebAssembly 1.0 binary module matching SpatialPhysicsWasm.wat.
 */
export function buildSpatialPhysicsWasmBinary(): Uint8Array {
  // Type section: 4 distinct f64 signatures
  // type 0: (f64, f64, f64) -> f64   (sabine_rt60, boids_sep_inv_sq)
  // type 1: (f64, f64, f64, f64) -> f64 (aabb_overlap_depth, coulomb_decel)
  // type 2: (f64, f64) -> f64        (allometric_stride_hz)
  // type 3: (f64) -> f64             (equal_power_right_gain)
  const typeSection = wasmSection(0x01, [
    0x04,
    ...funcType(3),
    ...funcType(4),
    ...funcType(2),
    ...funcType(1)
  ]);

  // Function section: 6 functions mapped to type indices
  const funcSection = wasmSection(0x03, [
    0x06,
    0x00, // 0: sabine_rt60
    0x01, // 1: aabb_overlap_depth
    0x00, // 2: boids_sep_inv_sq
    0x02, // 3: allometric_stride_hz
    0x01, // 4: coulomb_decel
    0x03  // 5: equal_power_right_gain
  ]);

  // Export section
  const exportsList: [string, number][] = [
    ["sabine_rt60", 0],
    ["aabb_overlap_depth", 1],
    ["boids_sep_inv_sq", 2],
    ["allometric_stride_hz", 3],
    ["coulomb_decel", 4],
    ["equal_power_right_gain", 5]
  ];
  const exportPayload: number[] = [exportsList.length];
  for (const [name, idx] of exportsList) {
    exportPayload.push(...asciiBytes(name), 0x00, ...uleb128(idx));
  }
  const exportSection = wasmSection(0x07, exportPayload);

  // Func 0: sabine_rt60(vol=0, area=1, alpha=2)
  const fn0 = encodeFuncBody(0, [
    ...f64Const(8.0),
    ...f64Const(0.08),
    ...f64Const(0.161),
    ...f64Const(1.0),
    OP_LOCAL_GET, 0,
    OP_F64_MAX,
    OP_F64_MUL,
    ...f64Const(0.000001),
    ...f64Const(1.0),
    OP_LOCAL_GET, 1,
    OP_F64_MAX,
    ...f64Const(0.99),
    ...f64Const(0.01),
    OP_LOCAL_GET, 2,
    OP_F64_MAX,
    OP_F64_MIN,
    OP_F64_MUL,
    OP_F64_MAX,
    OP_F64_DIV,
    OP_F64_MAX,
    OP_F64_MIN
  ]);

  // Func 1: aabb_overlap_depth(minA=0, maxA=1, minB=2, maxB=3)
  const fn1 = encodeFuncBody(0, [
    ...f64Const(0.0),
    OP_LOCAL_GET, 1,
    OP_LOCAL_GET, 3,
    OP_F64_MIN,
    OP_LOCAL_GET, 0,
    OP_LOCAL_GET, 2,
    OP_F64_MAX,
    OP_F64_SUB,
    OP_F64_MAX
  ]);

  // Func 2: boids_sep_inv_sq(delta=0, distSq=1, radiusSq=2)
  const fn2 = encodeFuncBody(0, [
    OP_LOCAL_GET, 0,
    ...f64Const(0.0001),
    OP_LOCAL_GET, 1,
    OP_F64_MAX,
    OP_F64_DIV,
    ...f64Const(0.0),
    OP_LOCAL_GET, 1,
    OP_LOCAL_GET, 2,
    OP_F64_LT,
    OP_SELECT
  ]);

  // Func 3: allometric_stride_hz(shoulderM=0, vel=1), locals: h=2, v=3
  const fn3 = encodeFuncBody(2, [
    ...f64Const(0.3),
    OP_LOCAL_GET, 0,
    OP_F64_MAX,
    OP_LOCAL_SET, 2,
    ...f64Const(0.0),
    OP_LOCAL_GET, 1,
    OP_F64_MAX,
    OP_LOCAL_SET, 3,
    OP_LOCAL_GET, 3,
    OP_LOCAL_GET, 2,
    ...f64Const(1.15),
    ...f64Const(0.55),
    OP_LOCAL_GET, 3,
    OP_LOCAL_GET, 3,
    OP_F64_MUL,
    ...f64Const(9.80665),
    OP_LOCAL_GET, 2,
    OP_F64_MUL,
    OP_F64_DIV,
    OP_F64_SQRT,
    OP_F64_MUL,
    OP_F64_ADD,
    OP_F64_MUL,
    OP_F64_DIV
  ]);

  // Func 4: coulomb_decel(muK=0, gravity=1, dt=2, vel=3), locals: mag=4, drop=5, nextMag=6
  const fn4 = encodeFuncBody(3, [
    OP_LOCAL_GET, 3,
    OP_F64_ABS,
    OP_LOCAL_SET, 4,
    ...f64Const(0.0),
    OP_LOCAL_GET, 0,
    OP_F64_MAX,
    ...f64Const(0.0),
    OP_LOCAL_GET, 1,
    OP_F64_MAX,
    OP_F64_MUL,
    ...f64Const(0.0),
    OP_LOCAL_GET, 2,
    OP_F64_MAX,
    OP_F64_MUL,
    OP_LOCAL_SET, 5,
    ...f64Const(0.0),
    OP_LOCAL_GET, 4,
    OP_LOCAL_GET, 5,
    OP_F64_SUB,
    OP_F64_MAX,
    OP_LOCAL_SET, 6,
    OP_LOCAL_GET, 6,
    OP_LOCAL_GET, 6,
    OP_F64_NEG,
    OP_LOCAL_GET, 3,
    ...f64Const(0.0),
    OP_F64_GE,
    OP_SELECT
  ]);

  // Func 5: equal_power_right_gain(pan=0)
  const fn5 = encodeFuncBody(0, [
    ...f64Const(0.5),
    ...f64Const(1.0),
    ...f64Const(1.0),
    ...f64Const(-1.0),
    OP_LOCAL_GET, 0,
    OP_F64_MAX,
    OP_F64_MIN,
    OP_F64_ADD,
    OP_F64_MUL,
    OP_F64_SQRT
  ]);

  const codeSection = wasmSection(0x0a, [
    0x06,
    ...fn0,
    ...fn1,
    ...fn2,
    ...fn3,
    ...fn4,
    ...fn5
  ]);

  return new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, // \0asm magic
    0x01, 0x00, 0x00, 0x00, // version 1
    ...typeSection,
    ...funcSection,
    ...exportSection,
    ...codeSection
  ]);
}

export class SpatialPhysicsWasmEngine {
  private static instance: SpatialPhysicsWasmExports | null = null;
  private static nativeCompiled = false;
  private static binaryBytes: Uint8Array | null = null;

  public static getBinary(): Uint8Array {
    if (!this.binaryBytes) {
      this.binaryBytes = buildSpatialPhysicsWasmBinary();
    }
    return this.binaryBytes;
  }

  public static isNativeWasmActive(): boolean {
    this.getKernel();
    return this.nativeCompiled;
  }

  public static getKernel(): SpatialPhysicsWasmExports {
    if (this.instance) {
      return this.instance;
    }

    if (typeof WebAssembly !== "undefined") {
      try {
        const bytes = this.getBinary();
        if (WebAssembly.validate(bytes as BufferSource)) {
          const mod = new WebAssembly.Module(bytes as BufferSource);
          const inst = new WebAssembly.Instance(mod);
          this.instance = inst.exports as unknown as SpatialPhysicsWasmExports;
          this.nativeCompiled = true;
          return this.instance;
        }
      } catch {
        this.nativeCompiled = false;
      }
    }

    // Identical IEEE-754 fallback when WebAssembly is disabled in host environment
    this.nativeCompiled = false;
    this.instance = {
      sabine_rt60: (vol, area, alpha) => {
        const v = Math.max(1.0, vol);
        const s = Math.max(1.0, area);
        const a = Math.min(0.99, Math.max(0.01, alpha));
        const rt = (0.161 * v) / Math.max(1e-6, s * a);
        return Math.min(8.0, Math.max(0.08, rt));
      },
      aabb_overlap_depth: (minA, maxA, minB, maxB) => Math.max(0.0, Math.min(maxA, maxB) - Math.max(minA, minB)),
      boids_sep_inv_sq: (delta, distSq, radiusSq) => (distSq < radiusSq ? delta / Math.max(0.0001, distSq) : 0.0),
      allometric_stride_hz: (shoulderM, vel) => {
        const h = Math.max(0.3, shoulderM);
        const v = Math.max(0.0, vel);
        return v / (h * (1.15 + 0.55 * Math.sqrt((v * v) / (9.80665 * h))));
      },
      coulomb_decel: (muK, gravity, dt, vel) => {
        const mag = Math.abs(vel);
        const drop = Math.max(0, muK) * Math.max(0, gravity) * Math.max(0, dt);
        const nextMag = Math.max(0, mag - drop);
        return vel >= 0 ? nextMag : -nextMag;
      },
      equal_power_right_gain: (pan) => Math.sqrt(0.5 * (1.0 + Math.min(1.0, Math.max(-1.0, pan))))
    };
    return this.instance;
  }

  /**
   * High-level 2D AABB collision helper powered directly by compiled WASM aabb_overlap_depth.
   */
  public static computeAABB2DOverlap(
    aMinX: number,
    aMaxX: number,
    aMinY: number,
    aMaxY: number,
    bMinX: number,
    bMaxX: number,
    bMinY: number,
    bMaxY: number
  ): { collides: boolean; overlapX: number; overlapY: number } {
    const k = this.getKernel();
    const overlapX = k.aabb_overlap_depth(aMinX, aMaxX, bMinX, bMaxX);
    const overlapY = k.aabb_overlap_depth(aMinY, aMaxY, bMinY, bMaxY);
    return { collides: overlapX > 0 && overlapY > 0, overlapX, overlapY };
  }

  /**
   * Equal-power stereo gain pair computed from compiled WASM kernel (L^2 + R^2 = 1.0).
   */
  public static computeEqualPowerStereo(panNorm: number): { left: number; right: number } {
    const k = this.getKernel();
    return {
      left: k.equal_power_right_gain(-panNorm),
      right: k.equal_power_right_gain(panNorm)
    };
  }
}
