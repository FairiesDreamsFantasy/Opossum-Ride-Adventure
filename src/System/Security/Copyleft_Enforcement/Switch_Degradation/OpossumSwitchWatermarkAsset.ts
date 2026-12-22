/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Pirated DRM Cartridge Bottom-Left Watermark Asset
 *
 * Exclusively rendered on unauthorized pirated physical DRM cartridges
 * (`NINTENDO_SWITCH_DRM_CARTRIDGE`). Never shown on compliant PC/open web,
 * FreeDOS, Linux, or authorized homebrew environments.
 */

export const OPOSSUM_WATERMARK_CORNER = "bottom-left" as const;

export const OPOSSUM_PIRATED_DRM_BADGE_DATA_URI =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="176" height="40" viewBox="0 0 176 40">` +
      `<rect x="1" y="1" width="174" height="38" rx="4" fill="#0b0d12" fill-opacity="0.88" stroke="#f59e0b" stroke-width="1.5"/>` +
      `<path d="M12 8 L22 11 L22 21 C22 27 17 31 12 33 C7 31 2 27 2 21 L2 11 Z" transform="translate(6,0)" fill="#b45309" stroke="#fde68a" stroke-width="1.2"/>` +
      `<text x="18" y="23" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle" fill="#fef3c7">!</text>` +
      `<text x="36" y="16" font-family="monospace" font-size="8.5" font-weight="bold" fill="#fde68a">PIRATED DRM CARTRIDGE</text>` +
      `<text x="36" y="28" font-family="monospace" font-size="7.5" fill="#d4d4d8">OPOSSUM DEGRADED EDITION</text>` +
    `</svg>`
  );

let cachedBadgeImage: HTMLImageElement | null = null;
let badgeLoadAttempted = false;

export function getOpossumWatermarkBadgeImage(): HTMLImageElement | null {
  if (typeof window === "undefined" || typeof Image === "undefined") {
    return null;
  }
  if (!badgeLoadAttempted) {
    badgeLoadAttempted = true;
    const img = new Image();
    img.src = OPOSSUM_PIRATED_DRM_BADGE_DATA_URI;
    cachedBadgeImage = img;
  }
  if (cachedBadgeImage && cachedBadgeImage.complete && cachedBadgeImage.naturalWidth > 0) {
    return cachedBadgeImage;
  }
  return null;
}

/**
 * Draws the counterfeit-media watermark strictly in the BOTTOM-LEFT corner of the
 * degraded canvas ONLY when pirated physical DRM media is active.
 */
export function drawBottomLeftDrmWatermark(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  fingerprintTag: string,
  isPiratedDrmMedia: boolean
): void {
  if (!isPiratedDrmMedia) return;

  const boxW = Math.min(182, Math.max(132, Math.floor(canvasWidth * 0.44)));
  const boxH = 26;
  const x = 6;
  const y = canvasHeight - boxH - 6;

  ctx.save();
  ctx.globalAlpha = 0.88;
  ctx.fillStyle = "#090b10";
  ctx.fillRect(x, y, boxW, boxH);
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, boxW - 1, boxH - 1);

  const badge = getOpossumWatermarkBadgeImage();
  if (badge) {
    ctx.drawImage(badge, x + 2, y + 2, 74, 17);
  } else {
    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 7px monospace";
    ctx.fillText("PIRATED DRM CART [FDF]", x + 5, y + 10);
  }

  ctx.fillStyle = "#e4e4e7";
  ctx.font = "6px monospace";
  const cleanTag = (fingerprintTag || "WM:DRM-CART-NX").slice(0, 32);
  ctx.fillText(cleanTag, x + 5, y + 21);
  ctx.restore();
}
