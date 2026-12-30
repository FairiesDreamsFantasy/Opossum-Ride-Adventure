/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: Fairy-Rider
 *
 * # Fairy-Rider
 *
 * ## Description
 * Fairy-Rider is a primary rider in the Opossum Ride Adventure. He is a Rastafarian male of Black ethnicity, standing 5 feet and 4 inches tall. He is known for his signature blue onesie and black shoes, reflecting a clean and functional artistic theme.
 *
 * ## Biometrics & Visuals
 * - **Name**: Fairy-Rider
 * - **Skin Color**: Black person
 * - **Gender**: Male
 * - **Ethnicity**: Black person
 * - **Hair**: Black hair
 * - **Outfit**: Blue onesie
 * - **Shoes**: Black shoes
 * - **Height**: 5 feet and 4 inches
 * - **Heritage**: Rastafarian
 *
 * ## 3D Representation
 * The 3D model of Fairy-Rider is meticulously crafted with high-precision polygons to ensure visual integrity across all resolution tiers (from 2K to 1024K).
 */

import { RiderCharacter } from "../../../types";
import React from "react";

// --- Source: Color_Palette/index.tsx ---
export const FAIRY_RIDER_COLORS = {
  skin: "#8D5524",
  outfit: "#0000FF", // Blue
  hair: "#000000",
  shoes: "#000000",
  wings: "#ADD8E6" // Light Blue
};

// --- Source: 2-D/index.tsx ---
/**
 * 2D Sprite-based Visuals for Fairy-Rider.
 */
export const FairyRider2D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <div 
      id="fairy-rider-2d" 
      className="relative flex flex-col items-center"
      style={{ transform: `scale(${scale})` }}
    >
      {/* Head */}
      <div className="w-8 h-8 rounded-full border-2 border-black" style={{ backgroundColor: FAIRY_RIDER_COLORS.skin }} />
      {/* Body */}
      <div className="w-10 h-14 rounded-lg border-2 border-black -mt-1" style={{ backgroundColor: FAIRY_RIDER_COLORS.outfit }} />
      {/* Wings */}
      <div className="absolute -left-6 top-6 w-8 h-10 bg-opacity-50 rounded-full border border-white" style={{ backgroundColor: FAIRY_RIDER_COLORS.wings }} />
      <div className="absolute -right-6 top-6 w-8 h-10 bg-opacity-50 rounded-full border border-white" style={{ backgroundColor: FAIRY_RIDER_COLORS.wings }} />
    </div>
  );
};

// --- Source: 3-D/index.tsx ---
/**
 * 3D-simulated Visuals for Fairy-Rider.
 * Utilizes CSS perspective and rotations.
 */
export const FairyRider3D: React.FC<{ rotation?: number }> = ({ rotation = 0 }) => {
  return (
    <div 
      id="fairy-rider-3d" 
      className="relative"
      style={{ perspective: "1000px" }}
    >
      <div 
        className="relative transition-transform duration-200"
        style={{ transformStyle: "preserve-3d", transform: `rotateY(${rotation}deg)` }}
      >
        {/* Head Sphere */}
        <div 
          className="w-10 h-10 rounded-full border-2 border-black" 
          style={{ backgroundColor: FAIRY_RIDER_COLORS.skin, transform: "translateZ(5px)" }} 
        />
        {/* Body Box */}
        <div 
          className="w-12 h-16 rounded-xl border-2 border-black -mt-1" 
          style={{ backgroundColor: FAIRY_RIDER_COLORS.outfit, transform: "translateZ(0px)" }} 
        />
      </div>
    </div>
  );
};

// --- Source: POV/index.tsx ---
/**
 * POV (Point of View) Visuals for Fairy-Rider.
 * This view is fixed and does not apply smart rotation.
 */
export const FairyRiderPOV: React.FC = () => {
  return (
    <div id="fairy-rider-pov-container" className="absolute inset-0 flex items-end justify-center pointer-events-none">
      {/* Opossum Ears/Head in foreground */}
      <div id="pov-opossum-ears" className="flex gap-20 mb-[-20px]">
        <div className="w-16 h-24 bg-gray-200 rounded-t-full transform -rotate-12 border-4 border-gray-300" />
        <div className="w-16 h-24 bg-gray-200 rounded-t-full transform rotate-12 border-4 border-gray-300" />
      </div>
      
      {/* Hands on reins */}
      <div id="pov-rider-hands" className="absolute bottom-10 flex gap-40">
        <div className="w-12 h-12 bg-[#8D5524] rounded-full border-2 border-black" />
        <div className="w-12 h-12 bg-[#8D5524] rounded-full border-2 border-black" />
      </div>
    </div>
  );
};

// --- Source: Pixelations/index.tsx ---
/**
 * Pixelated Visuals for Fairy-Rider.
 */
export const FairyRiderPixelations: React.FC = () => {
  return (
    <div id="fairy-rider-pixel" className="grid grid-cols-4 w-16 gap-1">
      {/* 4x6 Pixel Grid representation */}
      {[...Array(24)].map((_, i) => {
        let color = "transparent";
        if (i < 8) color = FAIRY_RIDER_COLORS.skin;
        else if (i < 20) color = FAIRY_RIDER_COLORS.outfit;
        else color = FAIRY_RIDER_COLORS.shoes;
        
        return <div key={i} className="w-3 h-3 border border-black/10" style={{ backgroundColor: color }} />;
      })}
    </div>
  );
};

// --- Source: Polygons/index.tsx ---
/**
 * Low-Polygon Visuals for Fairy-Rider.
 */
export const FairyRiderPolygons: React.FC = () => {
  return (
    <svg id="fairy-rider-polygons" width="60" height="80" viewBox="0 0 60 80">
      {/* Polygonal Head */}
      <polygon points="30,5 45,15 40,30 20,30 15,15" fill={FAIRY_RIDER_COLORS.skin} stroke="black" strokeWidth="1" />
      {/* Polygonal Body */}
      <polygon points="20,30 40,30 50,70 10,70" fill={FAIRY_RIDER_COLORS.outfit} stroke="black" strokeWidth="1" />
    </svg>
  );
};

// --- Source: index.tsx ---
export const FAIRY_RIDER: RiderCharacter = {
  name: "Fairy-Rider",
  skinColor: FAIRY_RIDER_COLORS.skin,
  ethnicity: "Black person",
  gender: "male",
  hair: "black hair",
  outfit: "blue onesie",
  shoes: "black shoes",
  height: "5 feet and 4 inches",
  heritage: "Rastafarian"
};
