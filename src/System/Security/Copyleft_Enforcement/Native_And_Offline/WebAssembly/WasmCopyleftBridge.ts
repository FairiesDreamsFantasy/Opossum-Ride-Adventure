/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — WebAssembly 1.0 Binary Builder & Synchronous Execution Bridge
 * corresponding 1:1 to `opossum_copyleft_fnv1a.wat`.
 */

interface WasmCopyleftExports {
  readonly memory: WebAssembly.Memory;
  readonly fnv1a32: (ptr: number, len: number) => number;
  readonly evaluate_vector_compliance: (vectorMask: number, isHomebrew: number) => number;
}

function encodeUleb128(value: number): number[] {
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

function encodeSleb128(value: number): number[] {
  const out: number[] = [];
  let v = value | 0;
  let more = true;
  while (more) {
    let byte = v & 0x7f;
    v >>= 7;
    const signBit = (byte & 0x40) !== 0;
    if ((v === 0 && !signBit) || (v === -1 && signBit)) {
      more = false;
    } else {
      byte |= 0x80;
    }
    out.push(byte);
  }
  return out;
}

function encodeSection(id: number, payload: number[]): number[] {
  return [id, ...encodeUleb128(payload.length), ...payload];
}

function encodeAscii(text: string): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < text.length; i++) {
    bytes.push(text.charCodeAt(i) & 0x7f);
  }
  return [...encodeUleb128(bytes.length), ...bytes];
}

export function buildCopyleftWasmBinary(): Uint8Array {
  const typeSection = encodeSection(1, [
    0x01,
    0x60, 0x02, 0x7f, 0x7f, 0x01, 0x7f
  ]);

  const functionSection = encodeSection(3, [0x02, 0x00, 0x00]);
  const memorySection = encodeSection(5, [0x01, 0x00, 0x01]);
  const exportSection = encodeSection(7, [
    0x03,
    ...encodeAscii("memory"), 0x02, 0x00,
    ...encodeAscii("fnv1a32"), 0x00, 0x00,
    ...encodeAscii("evaluate_vector_compliance"), 0x00, 0x01
  ]);

  const fnvBody = [
    0x01, 0x02, 0x7f,
    0x41, ...encodeSleb128(0x811c9dc5 | 0),
    0x21, 0x03,
    0x41, 0x00,
    0x21, 0x02,
    0x02, 0x40,
      0x03, 0x40,
        0x20, 0x02,
        0x20, 0x01,
        0x4f,
        0x0d, 0x01,
        0x20, 0x03,
        0x20, 0x00,
        0x20, 0x02,
        0x6a,
        0x2d, 0x00, 0x00,
        0x73,
        0x41, ...encodeSleb128(0x01000193),
        0x6c,
        0x21, 0x03,
        0x20, 0x02,
        0x41, 0x01,
        0x6a,
        0x21, 0x02,
        0x0c, 0x00,
      0x0b,
    0x0b,
    0x20, 0x03,
    0x0b
  ];

  // evalBody: if (is_homebrew != 0) return ((vector_mask & ~0x40) == 0); else return (vector_mask == 0);
  const evalBody = [
    0x00,
    0x20, 0x01,
    0x41, 0x00,
    0x47,
    0x04, 0x7f,
      0x20, 0x00,
      0x41, ...encodeSleb128(~0x40),
      0x71,
      0x45,
    0x05,
      0x20, 0x00,
      0x45,
    0x0b,
    0x0b
  ];

  const codeSection = encodeSection(10, [
    0x02,
    ...encodeUleb128(fnvBody.length), ...fnvBody,
    ...encodeUleb128(evalBody.length), ...evalBody
  ]);

  return new Uint8Array([
    0x00, 0x61, 0x73, 0x6d,
    0x01, 0x00, 0x00, 0x00,
    ...typeSection,
    ...functionSection,
    ...memorySection,
    ...exportSection,
    ...codeSection
  ]);
}

let cachedExports: WasmCopyleftExports | null | undefined;

function getWasmExports(): WasmCopyleftExports | null {
  if (cachedExports !== undefined) return cachedExports;
  if (typeof WebAssembly === "undefined") {
    cachedExports = null;
    return null;
  }
  try {
    const wasmBytes = buildCopyleftWasmBinary();
    const mod = new WebAssembly.Module(wasmBytes as BufferSource);
    const instance = new WebAssembly.Instance(mod);
    cachedExports = instance.exports as unknown as WasmCopyleftExports;
    return cachedExports;
  } catch {
    cachedExports = null;
    return null;
  }
}

export function isWasmCopyleftEngineActive(): boolean {
  return getWasmExports() !== null;
}

export function computeFnv1aViaWasm(canonical: string): number {
  const exports = getWasmExports();
  const encoder = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;
  const bytes = encoder
    ? encoder.encode(canonical)
    : Uint8Array.from(canonical.split("").map((ch) => ch.charCodeAt(0) & 0xff));

  if (exports && bytes.length <= exports.memory.buffer.byteLength) {
    const memView = new Uint8Array(exports.memory.buffer);
    memView.set(bytes, 0);
    return exports.fnv1a32(0, bytes.length) >>> 0;
  }

  let hash = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i++) {
    hash ^= bytes[i];
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export const WASM_VEC_CLOSED_CONSOLE_SDK = 0x40;

export function evaluateComplianceViaWasm(
  vectorBitmask: number,
  isAuthorizedHomebrew: boolean
): boolean {
  const exports = getWasmExports();
  if (exports) {
    return exports.evaluate_vector_compliance(vectorBitmask | 0, isAuthorizedHomebrew ? 1 : 0) === 1;
  }
  const effectiveMask = isAuthorizedHomebrew
    ? (vectorBitmask & ~WASM_VEC_CLOSED_CONSOLE_SDK)
    : vectorBitmask;
  return effectiveMask === 0;
}
