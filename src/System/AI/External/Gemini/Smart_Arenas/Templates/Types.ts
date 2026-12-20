/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { BiomeType } from "../../Maps";

export interface ArenaTemplateArchetype {
  id: string;
  name: string;
  category: string;
  themePhrase: string;
  surfaceType: string;
  acoustics: {
    reverbDecaySec: number;
    helmholtzHz: number;
    absorptionAlpha: number;
    dopplerFactor: number;
  };
  visuals: {
    fogDensity: number;
    skyColor: string;
    horizonColor: string;
    scenery: string[];
    ambientLight: number;
  };
  locationHint: {
    placeName: string;
    region: string;
    country: string;
    biome: BiomeType;
    elevationMeters: number;
    airDensityKgM3: number;
    baseFriction: number;
  };
  narrativeSeed: string;
}
