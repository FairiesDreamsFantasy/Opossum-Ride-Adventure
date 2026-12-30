/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: Femmy
 *
 * # Femmy - Rider Character Specification
 *
 * - Height: 3 feet and 11 inches
 * - Skin Color: Dark-Brown
 * - Hair Color: Red
 * - Eye Color: Green
 * - Attire: Beige onesie with black horizontal stripes (0.8cm thick borders) and 2-inch rainbow circles; flat yellow shoes
 * - Culture & Standards: Babylon-Free Rastafari, zero modesty compromises
 * - Profession: Circus actress, anti-trafficking advocate, poacher hunter hardware technician
 */

import { RiderCharacter } from "../../../types";
import React from "react";

// --- Source: Animations/2-d/index.tsx ---
export const FEMMY_ANIMATIONS_2D = {
  spriteScale: 1.0,
  idleAnimationType: "standard_subtle_clown_sway",
  frameRate: 24
};

// --- Source: Animations/3-d/index.tsx ---
export const FEMMY_ANIMATIONS_3D = {
  meshComplexity: "High-Fidelity",
  modestyMaskActive: true,
  riggingType: "standard_humanoid_rider"
};

// --- Source: Animations/Color_Palette/index.tsx ---
export const FEMMY_COLORS = {
  skin: "#5C3826", // Dark-Brown
  hair: "#B22222", // Red hair
  eyes: "#2E8B57", // Green eyes
  outfitBase: "#F5F5DC", // Beige onesie
  stripeColor: "#000000", // Black horizontal stripes (0.8cm border)
  rainbowAccents: ["#FF0000", "#FF7F00", "#FFFF00", "#00FF00", "#0000FF", "#4B0082", "#9400D3"],
  shoes: "#FFD700" // Flat yellow shoes
};

// --- Source: Animations/Geometry/index.tsx ---
export const FEMMY_GEOMETRY = {
  heightInches: 47,
  shoulderWidthInches: 14.5,
  seatOffsetZ: -2.2,
  gripDistanceInches: 18.0
};

// --- Source: Animations/Pixelations/index.tsx ---
export const FEMMY_PIXELATIONS = {
  pixelRatio: 1.0,
  shadingModel: "Gouraud-Smooth",
  edgeAntiAliasing: true
};

// --- Source: Animations/Polygons/index.tsx ---
export const FEMMY_POLYGONS = {
  vertexCount: 4500,
  normalCalculation: "Vertex-Averaged",
  textureUVScaling: 1.0
};

// --- Source: Description/index.tsx ---
export const FEMMY_DESCRIPTION = `Femmy is a short woman who only has 1 child who outgrew her size since years ago. Unfortunately, she isn't able to have more idren because, her nurse discovered something is not right, and that requires her to have an operation to fix this problem.
Femmy is a skilled circus actress who performed at a "Babylon-Free" amusement park. She played as a small clown to raise money to increase awareness of preventing violence in families, and help reduce human trafficking.
Due to her strict Rastafari beliefs... she opposed "Babylonian" norms, and she has once caused a "Babylonian" company to go bankrupt, after she brought ALL of the corruption to light.
Today, she still performs via circus, and she still works at a new factory where new computers for poacher hunters are provisioned.`;

export const description = FEMMY_DESCRIPTION;

// --- Source: General/index.tsx ---
export const FEMMY_GENERAL = {
  id: "femmy",
  name: "Femmy",
  gender: "female",
  ethnicity: "Black",
  height: "3 feet and 11 inches",
  heritage: "Babylon-Free, Rastafari",
  skinColor: "Dark-Brown",
  hairColor: "Red",
  eyeColor: "Green",
  outfit: "Beige onesie with black horizontal stripes (0.8cm thick borders) and 2-inch rainbow circles",
  shoes: "Flat yellow shoes",
  category: "primary",
  babylonFree: true
};

// --- Source: POV/index.tsx ---
export const FEMMY_POV = {
  cameraHeightOffset: 47, // Based on 3'11" height
  eyeLevelOffset: 3.5,
  fieldOfView: 95
};

/**
 * First-person riding perspective for Femmy.
 * Depicts Femmy's dark-brown hands with beige onesie cuffs, black stripes, and rainbow accents gripping the reins.
 */
export const FemmyPOV: React.FC = () => {
  return (
    <div id="femmy-rider-pov-container" className="absolute inset-0 flex items-end justify-center pointer-events-none">
      {/* Opossum Ears/Head in foreground */}
      <div id="pov-opossum-ears" className="flex gap-20 mb-[-20px]">
        <div className="w-16 h-24 bg-gray-200 rounded-t-full transform -rotate-12 border-4 border-gray-300" />
        <div className="w-16 h-24 bg-gray-200 rounded-t-full transform rotate-12 border-4 border-gray-300" />
      </div>

      {/* Hands on reins with Femmy's beige onesie sleeves with black stripes and dark-brown skin */}
      <div id="pov-rider-hands" className="absolute bottom-10 flex gap-40">
        {/* Left hand */}
        <div className="flex flex-col items-center">
          <div
            className="w-14 h-8 rounded-t-lg border-2 border-black/30 flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: FEMMY_COLORS.outfitBase }}
          >
            <div className="w-full h-1 bg-black absolute top-2" />
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 z-10" />
          </div>
          <div
            className="w-12 h-12 rounded-full border-2 border-black shadow-sm"
            style={{ backgroundColor: FEMMY_COLORS.skin }}
          />
        </div>

        {/* Right hand */}
        <div className="flex flex-col items-center">
          <div
            className="w-14 h-8 rounded-t-lg border-2 border-black/30 flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: FEMMY_COLORS.outfitBase }}
          >
            <div className="w-full h-1 bg-black absolute top-2" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 z-10" />
          </div>
          <div
            className="w-12 h-12 rounded-full border-2 border-black shadow-sm"
            style={{ backgroundColor: FEMMY_COLORS.skin }}
          />
        </div>
      </div>
    </div>
  );
};

// --- Source: index.tsx ---
export const FEMMY: RiderCharacter = {
  id: "femmy",
  name: "Femmy",
  skinColor: FEMMY_COLORS.skin,
  ethnicity: "Black",
  gender: "female",
  hair: "red hair",
  outfit: "beige onesie with black horizontal stripes and rainbow circles",
  shoes: "flat yellow shoes",
  height: "3 feet and 11 inches",
  heritage: "Babylon-Free, Rastafari",
  category: "primary"
};

export default FEMMY;
