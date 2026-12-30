/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { captureCanvas, DOMCaptureOptions } from "./General";

export interface VisualHudScreenshotInfo {
  riderLine: string;
  opossumLine: string;
  postureLine: string;
  placeLine: string;
  surfaceLine: string;
  soundtrackLine: string;
}

/**
 * DOM and Screenshot coordinator for Opossum Ride Adventure.
 * Keeps canvas capture, HUD coordination, and non-interactive overlays clean and modular.
 */
export const DOMEngine = {
  /**
   * Capture a pure-graphics canvas image (excluding Visual HUD overlays) and trigger the download workflow.
   */
  takeScreenshot(
    canvas: HTMLCanvasElement | null,
    format: "png" | "jpg",
    customFileName?: string
  ): boolean {
    const mimeType = format === "png" ? "image/png" : "image/jpeg";
    const extension = format === "png" ? "png" : "jpg";
    
    let fileName = "";
    if (customFileName && customFileName.trim().length > 0) {
      const cleanedName = customFileName.trim().replace(/[/\\?%*:|"<>\s]/g, "_");
      fileName = `${cleanedName}.${extension}`;
    } else {
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      fileName = `Opossum_Ride_Adventure_Screenshot_${timestamp}.${extension}`;
    }
    
    return captureCanvas(canvas, {
      format: mimeType,
      quality: 0.92,
      fileName: fileName,
    });
  },

  /**
   * Capture a gameplay canvas composited with Visual HUD telemetry panels onto a temporary
   * offscreen canvas (immediately released after capture to prevent RAM retention).
   */
  takeScreenshotWithVisualHUD(
    canvas: HTMLCanvasElement | null,
    format: "png" | "jpg",
    hudInfo?: VisualHudScreenshotInfo,
    customFileName?: string
  ): boolean {
    if (!canvas || typeof document === "undefined") return false;
    if (!hudInfo) {
      return this.takeScreenshot(canvas, format, customFileName);
    }

    const offscreen = document.createElement("canvas");
    offscreen.width = canvas.width || 840;
    offscreen.height = canvas.height || 400;
    const ctx = offscreen.getContext("2d");
    if (!ctx) {
      return this.takeScreenshot(canvas, format, customFileName);
    }

    try {
      ctx.drawImage(canvas, 0, 0, offscreen.width, offscreen.height);

      const fontSize = Math.max(11, Math.round(offscreen.width * 0.014));
      const lineHeight = Math.round(fontSize * 1.45);
      const padX = 12;
      const padY = 8;
      const margin = 12;
      ctx.font = `bold ${fontSize}px monospace`;
      ctx.textBaseline = "top";

      const drawPanel = (lines: string[], align: "left" | "right") => {
        let maxW = 0;
        for (const line of lines) {
          maxW = Math.max(maxW, ctx.measureText(line).width);
        }
        const boxW = Math.ceil(maxW + padX * 2);
        const boxH = Math.ceil(lines.length * lineHeight + padY * 2);
        const boxX = align === "left" ? margin : Math.max(margin, offscreen.width - margin - boxW);
        const boxY = margin;

        ctx.fillStyle = "rgba(0, 0, 0, 0.78)";
        ctx.fillRect(boxX, boxY, boxW, boxH);
        ctx.strokeStyle = "#14532d";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(boxX, boxY, boxW, boxH);

        ctx.fillStyle = "#22c55e";
        ctx.textAlign = align;
        const textX = align === "left" ? boxX + padX : boxX + boxW - padX;
        lines.forEach((line, idx) => {
          ctx.fillText(line, textX, boxY + padY + idx * lineHeight);
        });
      };

      drawPanel([hudInfo.riderLine, hudInfo.opossumLine, hudInfo.postureLine], "left");
      drawPanel([hudInfo.placeLine, hudInfo.surfaceLine, hudInfo.soundtrackLine], "right");

      const mimeType = format === "png" ? "image/png" : "image/jpeg";
      const extension = format === "png" ? "png" : "jpg";
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      const fileName =
        customFileName && customFileName.trim().length > 0
          ? `${customFileName.trim().replace(/[/\\?%*:|"<>\s]/g, "_")}.${extension}`
          : `Opossum_Ride_Adventure_HUD_Screenshot_${timestamp}.${extension}`;

      return captureCanvas(offscreen, {
        format: mimeType,
        quality: 0.92,
        fileName
      });
    } finally {
      // Immediately release backing store memory
      offscreen.width = 0;
      offscreen.height = 0;
    }
  }
};

export { DOMEventDebouncerWASM } from "./Web_Assembly";
