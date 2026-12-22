/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface GPUSpecification {
  renderer: string;
  vendor: string;
  webglVersion: string;
  maxTextureSize: number;
}

export const GPURegistry: GPUSpecification = {
  renderer: "WebGL2 Virtual Hardware Rasterizer",
  vendor: "Opossum Ride Virtual Graphics Engine",
  webglVersion: "WebGL 2.0 (OpenGL ES 3.0 WebGL)",
  maxTextureSize: 16384
};
