/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Dagmar_Kone-Reynolds Procedural Coat Pattern Mathematics
 * Golden-angle phyllotaxis spot field & harmonic stripe density evaluator.
 */
import { DAGMAR_COLORS } from "..";

export interface DagmarKoneReynoldsPatternSample {
  readonly baseHex: string;
  readonly spotIntensity: number;
  readonly stripePhase: number;
  readonly phyllotaxisAngleRad: number;
}

const GOLDEN_ANGLE_RAD = Math.PI * (3 - Math.sqrt(5));

export const DagmarKoneReynoldsPatternPalette = {
  characterId: "Dagmar_Kone-Reynolds",
  primaryHex: typeof (DAGMAR_COLORS as { primary?: unknown }).primary === "string" ? ((DAGMAR_COLORS as { primary: string }).primary) : '#a8a29e',
  secondaryHex: typeof (DAGMAR_COLORS as { secondary?: unknown }).secondary === "string" ? ((DAGMAR_COLORS as { secondary: string }).secondary) : '#ffffff',
  accentHex: typeof (DAGMAR_COLORS as { accent?: unknown }).accent === "string" ? ((DAGMAR_COLORS as { accent: string }).accent) : '#ec4899',
  goldenAngleRad: GOLDEN_ANGLE_RAD,
  sampleCoatPattern(u: number, v: number, seedIndex: number = 1): DagmarKoneReynoldsPatternSample {
    const cu = Math.max(0, Math.min(1, Number.isFinite(u) ? u : 0));
    const cv = Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0));
    const theta = (Math.max(1, seedIndex) * GOLDEN_ANGLE_RAD) % (2 * Math.PI);
    const dx = cu - (0.5 + 0.35 * Math.cos(theta));
    const dy = cv - (0.5 + 0.35 * Math.sin(theta));
    const spotIntensity = Math.exp(-(dx * dx + dy * dy) / 0.045);
    const stripePhase = 0.5 + 0.5 * Math.sin((cu * 6.0 + cv * 2.5) * Math.PI);
    return {
      baseHex: spotIntensity > 0.55 ? this.secondaryHex : this.primaryHex,
      spotIntensity,
      stripePhase,
      phyllotaxisAngleRad: theta
    };
  }
};
