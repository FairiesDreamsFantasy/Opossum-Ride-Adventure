/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: Mary
 *
 * # Mary
 *
 * ## Description
 * Mary is a primary female rider of White / Caucasian ethnicity, standing 6 feet and 3 inches tall. She is a Babylon-Free, Rastafarian individual who wears a distinctive pink onesie with flower patterns and flat silver shoes. Her long white hair is a hallmark of her sovereign design.
 *
 * ## Biometrics & Visuals
 * - **Name**: Mary
 * - **Skin Color**: White / Caucasian undertones
 * - **Gender**: Female
 * - **Ethnicity**: White / Caucasian
 * - **Hair**: Long white hair
 * - **Outfit**: Pink onesie with flower patterns
 * - **Shoes**: Flat silver shoes
 * - **Height**: 6 feet and 3 inches
 * - **Heritage**: Babylon-Free, Rastafarian
 * - **Category**: Primary
 *
 * ## 3D Representation
 * Mary's 3D visuals are designed with high-quality animation frames that respect her 6'3" stature and elegant movement patterns.
 */

import { RiderCharacter } from "../../../types";
import React from "react";

// --- Source: Animations/Color_Palette/index.tsx ---
export const MARY_COLORS = {
  skin: "#F5F5F5", // Alabaster/White
  hair: "#FFFFFF", // Long white hair
  eyes: "#00BFFF", // Bright blue
  outfit: "#FFC0CB", // Pink onesie
  flowerPattern: "#FFD700", // Yellow flower accents
  shoes: "#C0C0C0" // Flat silver shoes
};

// --- Source: Animations/Geometry/index.tsx ---
/**
 * Mary's riding geometry offsets.
 * Calculated for her 6'3" stature to ensure zero clipping on large opossums.
 */
export const MARY_GEOMETRY = {
  ridingOffset: {
    y: 1.25, // Higher seat offset due to leg length
    z: -0.15  // Forward lean adjustment
  },
  legSpan: 0.85,
  armReach: 0.7
};

// --- Source: Description/Dimensions/index.tsx ---
export const MARY_DIMENSIONS = {
  height: {
    feet: 6,
    inches: 3,
    totalInches: 75
  },
  shoulderWidth: 18,
  torsoLength: 32,
  legLength: 43
};

// --- Source: Description/index.tsx ---
export const MARY_DESCRIPTION = {
  name: "Mary",
  biography: "A Babylon-Free Rastafarian with a 1000% commitment to purity and natural living. Mary brings a serene and focused energy to the Opossum Ride Adventure, opposing all 'Babylonian norms' with her steadfast faith and lifestyle.",
  traits: ["Babylon-Free", "Rastafarian", "Disciplined", "Serene"],
  interests: ["Nature", "Meditation", "Community Service", "Botanical Studies"]
};

// --- Source: General/index.tsx ---
export const MARY_GENERAL_CONFIG = {
  isBabylonFree: true,
  standard: "1000% Ultra-Broad Protection",
  purityGrade: "Scientific"
};

// --- Source: POV/index.tsx ---
export const MARY_POV = {
  cameraHeightOffset: 72, // Based on 6'3" height
  eyeLevelOffset: 4,
  fieldOfView: 95
};

/**
 * First-person riding perspective for Mary.
 * Depicts Mary's hands with pink onesie cuffs and yellow flower accents gripping the reins.
 */
export const MaryPOV: React.FC = () => {
  return (
    <div id="mary-rider-pov-container" className="absolute inset-0 flex items-end justify-center pointer-events-none">
      {/* Opossum Ears/Head in foreground */}
      <div id="pov-opossum-ears" className="flex gap-20 mb-[-20px]">
        <div className="w-16 h-24 bg-gray-200 rounded-t-full transform -rotate-12 border-4 border-gray-300" />
        <div className="w-16 h-24 bg-gray-200 rounded-t-full transform rotate-12 border-4 border-gray-300" />
      </div>

      {/* Hands on reins with Mary's pink onesie sleeves and alabaster skin */}
      <div id="pov-rider-hands" className="absolute bottom-10 flex gap-40">
        {/* Left hand */}
        <div className="flex flex-col items-center">
          <div
            className="w-14 h-8 rounded-t-lg border-2 border-black/20 flex items-center justify-center"
            style={{ backgroundColor: MARY_COLORS.outfit }}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: MARY_COLORS.flowerPattern }} />
          </div>
          <div
            className="w-12 h-12 rounded-full border-2 border-black shadow-sm"
            style={{ backgroundColor: MARY_COLORS.skin }}
          />
        </div>

        {/* Right hand */}
        <div className="flex flex-col items-center">
          <div
            className="w-14 h-8 rounded-t-lg border-2 border-black/20 flex items-center justify-center"
            style={{ backgroundColor: MARY_COLORS.outfit }}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: MARY_COLORS.flowerPattern }} />
          </div>
          <div
            className="w-12 h-12 rounded-full border-2 border-black shadow-sm"
            style={{ backgroundColor: MARY_COLORS.skin }}
          />
        </div>
      </div>
    </div>
  );
};

// --- Source: index.tsx ---
export const MARY: RiderCharacter = {
  id: "mary",
  name: "Mary",
  skinColor: MARY_COLORS.skin,
  ethnicity: "White / Caucasian",
  gender: "female",
  hair: "long white hair",
  outfit: "pink onesie with flower patterns",
  shoes: "flat silver shoes",
  height: "6 feet and 3 inches",
  heritage: "Babylon-Free, Rastafarian",
  category: "primary"
};
