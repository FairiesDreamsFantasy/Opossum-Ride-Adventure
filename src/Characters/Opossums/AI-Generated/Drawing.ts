import { OpossumCharacter } from "../../../types";
import { resolveOpossumColorHex } from "../../../System/UI/Opossum_Selection_Screen/General/AI_State";

/**
 * AIGeneratedOpossum Drawing Engine
 * Responsible for rendering AI-synthesized opossums using canvas primitives and full chromatic fidelity.
 */
export const drawAI3D = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  char: OpossumCharacter
) => {
  const aiData = char.aiData;
  const bodyHex = resolveOpossumColorHex(char.color, aiData?.colorHex);
  const eyeHex = resolveOpossumColorHex(char.eyeColor, aiData?.eyeColorHex);
  const noseHex = resolveOpossumColorHex(char.noseColor, aiData?.noseColorHex);
  const earHex = resolveOpossumColorHex(char.earColor || aiData?.earColor, aiData?.earColorHex);
  const innerEarHex = resolveOpossumColorHex(char.innerEarColor, aiData?.innerEarColorHex);
  const tailHex = resolveOpossumColorHex(char.tailColor, aiData?.tailColorHex);

  const furryFaceRatio = Math.max(
    0,
    Math.min(1, (typeof aiData?.furryFacePercent === "number" ? aiData.furryFacePercent : 80) / 100)
  );
  const faceHex =
    aiData?.faceType === "Non-Furry" || furryFaceRatio < 0.25
      ? (aiData?.skinTone === "Dark" ? "#4b5563" : "#f3d8c7")
      : `rgba(248, 250, 252, ${0.45 + furryFaceRatio * 0.5})`;

  const earRadius =
    aiData?.earSize === "Large" ? width / 7 : aiData?.earSize === "Small" ? width / 12 : width / 9.5;

  ctx.save();
  ctx.translate(x, y);

  // Tail
  ctx.strokeStyle = tailHex;
  ctx.lineWidth = Math.max(3, width * 0.09);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, height * 0.35);
  ctx.quadraticCurveTo(width * 0.25, height * 0.62, width * 0.45, height * 0.45);
  ctx.stroke();

  // Body
  ctx.fillStyle = bodyHex;
  ctx.beginPath();
  ctx.ellipse(0, 0, width / 2, height / 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Outer Ears
  ctx.fillStyle = earHex;
  ctx.beginPath();
  ctx.arc(-width * 0.26, -height * 0.48, earRadius, 0, Math.PI * 2);
  ctx.arc(width * 0.26, -height * 0.48, earRadius, 0, Math.PI * 2);
  ctx.fill();

  // Inner Ears
  ctx.fillStyle = innerEarHex;
  ctx.beginPath();
  ctx.arc(-width * 0.26, -height * 0.48, earRadius * 0.55, 0, Math.PI * 2);
  ctx.arc(width * 0.26, -height * 0.48, earRadius * 0.55, 0, Math.PI * 2);
  ctx.fill();

  // Head / Face Base
  ctx.fillStyle = bodyHex;
  ctx.beginPath();
  ctx.ellipse(0, -height / 3, width / 3, height / 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = faceHex;
  ctx.beginPath();
  ctx.ellipse(0, -height / 3, (width / 3) * 0.9, (height / 4) * 0.88, 0, 0, Math.PI * 2);
  ctx.fill();

  // Optional Free-Tier Jack Multi-colored Ribbon
  if (aiData?.neckRibbonColor === "Multi-colored") {
    const grad = ctx.createLinearGradient(-width / 4, -height / 6, width / 4, -height / 6);
    grad.addColorStop(0, "#ef4444");
    grad.addColorStop(0.35, "#facc15");
    grad.addColorStop(0.7, "#22c55e");
    grad.addColorStop(1, "#3b82f6");
    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.max(3, height * 0.06);
    ctx.beginPath();
    ctx.moveTo(-width * 0.24, -height * 0.16);
    ctx.lineTo(width * 0.24, -height * 0.16);
    ctx.stroke();
  }

  // Eyes
  ctx.fillStyle = eyeHex;
  ctx.beginPath();
  ctx.arc(-width / 8, -height / 3, 3.2, 0, Math.PI * 2);
  ctx.arc(width / 8, -height / 3, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  ctx.fillStyle = noseHex;
  ctx.beginPath();
  ctx.arc(0, -height / 4, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};

export const drawAI2D = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  char: OpossumCharacter
) => {
  const aiData = char.aiData;
  const bodyHex = resolveOpossumColorHex(char.color, aiData?.colorHex);
  const noseHex = resolveOpossumColorHex(char.noseColor, aiData?.noseColorHex);
  const tailHex = resolveOpossumColorHex(char.tailColor, aiData?.tailColorHex);

  ctx.save();
  ctx.translate(x, y);

  // Tail
  ctx.strokeStyle = tailHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(0, 26);
  ctx.stroke();

  // Body (Top-down oval)
  ctx.fillStyle = bodyHex;
  ctx.beginPath();
  ctx.ellipse(0, 0, 13, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  // Snout / Nose
  ctx.fillStyle = aiData?.faceType === "Non-Furry" ? "#e5d0c0" : "#f1f5f9";
  ctx.beginPath();
  ctx.arc(0, -11, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = noseHex;
  ctx.beginPath();
  ctx.arc(0, -16, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};

export const AIGeneratedOpossum = {
  draw3D: drawAI3D,
  draw2D: drawAI2D,
};
