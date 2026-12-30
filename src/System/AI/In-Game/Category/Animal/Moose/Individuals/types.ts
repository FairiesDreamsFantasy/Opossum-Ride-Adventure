/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Shared Scientific Ethology & Biomechanics Interfaces for Individual Moose AI Modules.
 */

import { Opponent, ObstacleItem } from "../../../../../../../types";
import { MooseThermalHabitatAssessment } from "../Thermodynamics";
import { MooseLateralSurfacePhysics } from "../Surface_Acoustics";

export type MooseVocalIntent = "none" | "snort" | "grunt" | "bellow" | "moo" | "splash";

export interface IndividualMooseTickContext {
  readonly opp: Opponent;
  readonly deltaSec: number;
  readonly playerZ: number;
  readonly playerLane: number;
  readonly playerSpeed: number;
  readonly selectedOpossumId: string;
  readonly placeId: string;
  readonly levelId: number;
  readonly habitat: MooseThermalHabitatAssessment;
  readonly surface: MooseLateralSurfacePhysics;
  readonly hotspotRisk: number; // 0..1 Gaussian hotspot intensity
  readonly echoReverbFactor: number; // Sabine RT60-derived acoustic amplification
  readonly obstacleAhead: ObstacleItem | null;
  readonly timeToObstacleSec: number | null;
  readonly nearestHerdForceX: number; // Boids inverse-square separation force
  readonly bodyHeatLoad: number; // 0..1 metabolic heat buildup
  readonly stamina: number; // 0..1 remaining anaerobic sprint stamina
  readonly arousal: number; // 0..1 continuous stress/territorial arousal
}

export interface IndividualMooseDecision {
  readonly desiredSpeed: number;
  readonly desiredLane: number;
  readonly desiredMooseState: NonNullable<Opponent["mooseState"]>;
  readonly shouldCharge: boolean;
  readonly shouldLeapObstacle: boolean;
  readonly shouldSwimOrWade: boolean;
  readonly submergedForaging: boolean;
  readonly vocalIntent: MooseVocalIntent;
  readonly arousalDelta: number;
  readonly narrativeHint?: string;
}

export interface IndividualMooseAIProfile {
  readonly id: string;
  readonly name: string;
  readonly mooseType: "Bull" | "Cow";
  readonly isWildProfile: boolean;
  readonly shoulderHeightM: number; // Allometric stride length scaling (Froude number)
  readonly massKg: number; // Inertial mass for F = ma acceleration & braking
  readonly baseTrotSpeed: number; // m/s
  readonly maxChargeSpeed: number; // m/s
  readonly baseAggression: number; // 0..1
  readonly acousticSensitivity: number; // 0..1 responsiveness to opossum chatter & cave echo
  readonly swerveSkill: number; // 0..1 lateral avoidance reliability
  readonly leapAgility: number; // 0..1 vertical leap over rocks/triangular stone fences
  readonly staminaCapacity: number; // Multiplier around 1.0
  readonly aquaticAffinity: number; // 0..1 propensity to cool off & browse underwater plants
  readonly evaluateUtility: (ctx: IndividualMooseTickContext) => IndividualMooseDecision;
}
