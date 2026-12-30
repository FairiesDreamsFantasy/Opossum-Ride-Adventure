/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: George_Blake
 *
 * # George Blake
 *
 * ## Description
 * George Blake is a compact primary male rider of Black/African-American (Rastafari only) ethnicity, standing 4 feet and 4 inches tall. He is a Babylon-Free, Rastafarian individual wearing a gold onesie with a yellow honeycomb pattern (featuring 2.5-inch hexagons and 0.005-inch black borders) and a red crown. His green shoes resemble lush vegetation.
 *
 * ## Biometrics & Visuals
 * - **Name**: George Blake
 * - **Skin Color**: Light brown with honey undertone (#C68A4C)
 * - **Gender**: Male
 * - **Ethnicity**: Black/African-American (Rastafari only)
 * - **Hair**: Short black dreadlocks
 * - **Outfit**: Gold onesie with yellow honeycomb pattern and red crown
 * - **Shoes**: Green shoes resembling vegetation
 * - **Height**: 4 feet and 4 inches
 * - **Heritage**: Babylon-Free, Rastafari
 * - **Category**: Primary
 * - **Compact Rider**: Yes
 *
 * ## 3D Representation
 * George Blake is rendered as a compact rider with high-detail honeycomb pattern textures and a sovereign red crown.
 */

import { RiderCharacter } from "../../../types";
import React from "react";

// --- Source: Animations/Color_Palette/index.tsx ---
export const GEORGE_COLORS = {
  skin: "#C68A4C", // Honey light-brown
  hair: "#111111", // Black dreadlocks
  eyes: "#3B2F2F", // Warm dark brown
  onesieBase: "#E5A93C", // Gold onesie base
  hexagonFill: "#FACC15", // Yellow beehive hexagons
  hexagonBorder: "#000000", // 0.005" black borders
  shoes: "#16A34A", // Green shoes resembling vegetation
  crown: "#DC2626", // Red crown honoring Rastafari tricolor
  crownTrim: "#B91C1C"
};

// --- Source: Animations/2-D/index.tsx ---
/**
 * 2D Sprite & Canvas Visuals for George.
 * 4'4" stature, gold onesie with yellow honeycomb, green vegetation shoes, red Rastafari crown.
 */
export const George2D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <div 
      id="george-rider-2d" 
      className="relative flex flex-col items-center"
      style={{ transform: `scale(${scale})` }}
    >
      {/* Red Rastafari Crown */}
      <div 
        className="w-5 h-3 border border-red-900 rounded-t-sm relative flex justify-between px-0.5 items-start"
        style={{ backgroundColor: GEORGE_COLORS.crown }}
      >
        <span className="w-1 h-1.5 bg-red-700 block" />
        <span className="w-1 h-2 bg-red-700 block" />
        <span className="w-1 h-1.5 bg-red-700 block" />
      </div>

      {/* Head with Dreadlocks */}
      <div 
        className="w-7 h-7 rounded-full border border-black/60 relative -mt-0.5 flex items-center justify-center"
        style={{ backgroundColor: GEORGE_COLORS.skin }}
      >
        {/* Dreadlocks crown hair */}
        <div className="absolute -top-1 left-0 right-0 h-2.5 rounded-t-full bg-neutral-900" />
      </div>

      {/* Gold Onesie Torso with Honeycomb cross-hatch */}
      <div 
        className="w-8 h-10 rounded-md border border-black/80 -mt-0.5 relative overflow-hidden"
        style={{ backgroundColor: GEORGE_COLORS.onesieBase }}
      >
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(circle, ${GEORGE_COLORS.hexagonFill} 40%, transparent 45%)`,
            backgroundSize: "6px 6px"
          }}
        />
      </div>

      {/* Green Vegetation Shoes */}
      <div className="flex space-x-2 -mt-0.5">
        <div className="w-3 h-2 rounded-sm border border-black/60" style={{ backgroundColor: GEORGE_COLORS.shoes }} />
        <div className="w-3 h-2 rounded-sm border border-black/60" style={{ backgroundColor: GEORGE_COLORS.shoes }} />
      </div>
    </div>
  );
};

// --- Source: Animations/3-D/index.tsx ---
/**
 * Procedural 3D Canvas Mesh Renderer for George riding atop an opossum.
 */
export function renderGeorge3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  scale: number = 1
) {
  ctx.save();
  ctx.translate(px, py);
  ctx.scale(scale, scale);

  // Lower body / molded onesie seat
  ctx.fillStyle = GEORGE_COLORS.onesieBase;
  ctx.beginPath();
  ctx.ellipse(0, -10, 9, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Torso
  ctx.fillStyle = "#D4982B";
  ctx.fillRect(-7, -30, 14, 14);

  // Hexagon pattern cross-hatching
  ctx.strokeStyle = GEORGE_COLORS.hexagonBorder;
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  for (let hx = -6; hx <= 6; hx += 3.5) {
    for (let hy = -29; hy <= -18; hy += 3.5) {
      ctx.strokeRect(hx - 1, hy - 1, 2.5, 2.5);
    }
  }

  // Honey skin head
  ctx.fillStyle = GEORGE_COLORS.skin;
  ctx.beginPath();
  ctx.arc(0, -38, 7, 0, Math.PI * 2);
  ctx.fill();

  // Black dreadlocks
  ctx.fillStyle = GEORGE_COLORS.hair;
  ctx.beginPath();
  ctx.arc(0, -41, 7.5, Math.PI, Math.PI * 2);
  ctx.fill();

  // Red Rastafari Crown atop head
  ctx.fillStyle = GEORGE_COLORS.crown;
  ctx.beginPath();
  ctx.moveTo(-5, -44);
  ctx.lineTo(-6, -49);
  ctx.lineTo(-2, -46);
  ctx.lineTo(0, -50);
  ctx.lineTo(2, -46);
  ctx.lineTo(6, -49);
  ctx.lineTo(5, -44);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = GEORGE_COLORS.crownTrim;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Green vegetation shoes
  ctx.fillStyle = GEORGE_COLORS.shoes;
  ctx.fillRect(-8, -2, 5, 4);
  ctx.fillRect(3, -2, 5, 4);

  ctx.restore();
}

// --- Source: Animations/Color_Palette/Pattern_Palette/index.tsx ---
/**
 * George's Beehive Hexagonal Pattern Palette.
 * Each hexagon is 2.5 inches wide with an even design, and 0.005 inches black border width.
 */
export const GEORGE_PATTERN_PALETTE = {
  patternType: "beehive_hexagonal",
  hexagonWidthInches: 2.5,
  borderWidthInches: 0.005,
  borderColor: "#000000",
  cellFill: "#FACC15",
  baseFill: "#E5A93C",
  tessellationAngleDeg: 60
};

// --- Source: Animations/Color_Palette/Texture_Palette/index.tsx ---
/**
 * George's Textile and Material Texture Palette.
 */
export const GEORGE_TEXTURE_PALETTE = {
  onesieFabric: {
    material: "durable_cotton_blend",
    finish: "matte_smooth",
    roughness: 0.35,
    specular: 0.15
  },
  vegetationShoes: {
    material: "organic_fiber_rubber",
    finish: "foliage_matte",
    roughness: 0.7,
    treadPattern: "leaf_vein_grip"
  },
  rastafariCrown: {
    material: "structured_felt_crimson",
    finish: "velvet_soft",
    sheen: 0.25
  }
};

// --- Source: Animations/Geometry/index.tsx ---
/**
 * George's Riding Geometry & Proportions.
 * Height: 4 feet and 4 inches (52 inches).
 * Balanced sitting posture atop large opossums.
 */
export const GEORGE_GEOMETRY = {
  heightFeet: "4'4\"",
  heightInches: 52,
  ridingOffset: {
    y: 0.95, // Compact center of gravity for 4'4" stature
    z: -0.05
  },
  torsoDimensions: {
    width: 0.62,
    height: 0.58,
    depth: 0.45
  },
  legSpan: 0.55,
  armReach: 0.52,
  crownDimensions: {
    width: 0.32,
    height: 0.22,
    points: 3
  }
};

// --- Source: Animations/Pixelations/index.tsx ---
/**
 * Pixelated Retro Representation for George.
 */
export const GeorgePixelations: React.FC = () => {
  return (
    <div id="george-rider-pixel" className="grid grid-cols-4 w-16 gap-1">
      {[...Array(24)].map((_, i) => {
        let color = "transparent";
        if (i < 4) color = GEORGE_COLORS.crown;
        else if (i < 8) color = GEORGE_COLORS.skin;
        else if (i < 18) color = GEORGE_COLORS.onesieBase;
        else color = GEORGE_COLORS.shoes;

        return <div key={i} className="w-3 h-3 border border-black/10" style={{ backgroundColor: color }} />;
      })}
    </div>
  );
};

// --- Source: Animations/Polygons/index.tsx ---
/**
 * Low-Polygon Wireframe & Geometry Visuals for George.
 */
export const GeorgePolygons: React.FC = () => {
  return (
    <svg id="george-rider-polygons" width="60" height="70" viewBox="0 0 60 70">
      {/* Crown */}
      <polygon points="20,10 24,4 30,8 36,4 40,10 38,12 22,12" fill={GEORGE_COLORS.crown} stroke="#000000" strokeWidth="1" />
      {/* Polygonal Head */}
      <polygon points="22,12 38,12 42,24 30,30 18,24" fill={GEORGE_COLORS.skin} stroke="#000000" strokeWidth="1" />
      {/* Polygonal Torso */}
      <polygon points="18,30 42,30 46,55 14,55" fill={GEORGE_COLORS.onesieBase} stroke={GEORGE_COLORS.hexagonBorder} strokeWidth="1" />
      {/* Shoes */}
      <polygon points="14,55 26,55 24,62 12,62" fill={GEORGE_COLORS.shoes} stroke="#000000" strokeWidth="1" />
      <polygon points="34,55 46,55 48,62 36,62" fill={GEORGE_COLORS.shoes} stroke="#000000" strokeWidth="1" />
    </svg>
  );
};

// --- Source: Description/index.tsx ---
export const GEORGE_DESCRIPTION = {
  name: "George",
  gender: "Male",
  height: "4 feet and 4 inches",
  ethnicity: "Black/African-American (Rastafari only)",
  skinTone: "Light brown, with a meaningful skin tone that resembles honey",
  attire: "Gold onesie with yellow hexagonal pattern that resembles a beehive. Each hexagon is 2.5 inches wide with an even design, and 0.005 inches in border width that is black; green shoes that resembles vegetation, and a red crown that resembles a meaningful color red for 3 colors of Rastafari",
  babylonFree: true,
  isSelectable: true,
  idrenCount: 8,
  likes: [
    "Employment", "his wife", "his idren", "forestry", "riding animals (as long these animals are treated with a meaningful way)",
    "Rastafari culture", "Reggae", "Soca", "Ska", "'Babylon-Free' lifestyle", "Anime (including Japanese anime)",
    "gaming", "hunting feral pigs", "studying marine animals"
  ],
  dislikes: [
    "Capitalism", "materialism", "corruption (including police corruption, government corruption, school corruption, and corporate corruption)",
    "corporate greed", "'Babylon'", "poachers", "sexual materials", "pornography (including ALL pornography)",
    "trafficking of humans", "sex trafficking", "cruelty to children", "price gouging", "monopolies", "pseudoscience",
    "other 'Babylonian norms'"
  ],
  biography: `George only has 8 idren. He works in a factory, performing repairs. He's a skilled employee who often takes safety very seriously. However; he once worked at a different factory where it used to process chicken products... prior to an explosion that wiped out ALL of these chickens being used for meat.
When George is a small child, he was raised by his mother who refused to go to church because, she kept her Rastafari spirit active. His father is a known Rastafarian who who is a skilled factory worker who is also a music artist each night. However; George didn't have an easy childhood. During his childhood; he has growth problems, and he has to find ways to get himself taller as his mother. He's lactose intolerant because, he isn't able to consume dairy correctly. That also caused him to stay remain short, and find other ways to grow taller.
When George is an adult; he stood at 4 feet and 4 inches. That didn't stop him from finding his woman of dream, Angela because, she is tall as 6 feet and 8 inches (see Angela).`
};

// --- Source: General/index.tsx ---
export const GEORGE_BLAKE_GENERAL_CONFIG = {
  isBabylonFree: true,
  faith: "Rastafari",
  standard: "100,000,000,000% Ultra-Broad Protection Standard",
  category: "primary"
};

export const GEORGE_GENERAL_CONFIG = GEORGE_BLAKE_GENERAL_CONFIG;

// --- Source: POV/index.tsx ---
export const GEORGE_POV = {
  cameraHeightOffset: 50, // Based on 4'4" height
  eyeLevelOffset: 2.8,
  fieldOfView: 95
};

/**
 * First-person riding perspective for George.
 * Depicts George's honey-toned hands and gold onesie cuffs with yellow honeycomb hexagons gripping the reins.
 */
export const GeorgePOV: React.FC = () => {
  return (
    <div id="george-rider-pov-container" className="absolute inset-0 flex items-end justify-center pointer-events-none">
      {/* Opossum Ears/Head in foreground */}
      <div id="pov-opossum-ears" className="flex gap-20 mb-[-20px]">
        <div className="w-16 h-24 bg-gray-200 rounded-t-full transform -rotate-12 border-4 border-gray-300" />
        <div className="w-16 h-24 bg-gray-200 rounded-t-full transform rotate-12 border-4 border-gray-300" />
      </div>

      {/* Hands on reins with George's gold onesie cuffs, honeycomb hexagons, and honey skin */}
      <div id="pov-rider-hands" className="absolute bottom-8 flex gap-36">
        {/* Left hand */}
        <div className="flex flex-col items-center">
          <div
            className="w-14 h-8 rounded-t-lg border-2 border-black/30 flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: GEORGE_COLORS.onesieBase }}
          >
            {/* Hexagonal motif accent */}
            <div
              className="w-4 h-4 border border-black/80 rotate-45"
              style={{ backgroundColor: GEORGE_COLORS.hexagonFill }}
            />
          </div>
          <div
            className="w-11 h-11 rounded-full border-2 border-black shadow-sm"
            style={{ backgroundColor: GEORGE_COLORS.skin }}
          />
        </div>

        {/* Right hand */}
        <div className="flex flex-col items-center">
          <div
            className="w-14 h-8 rounded-t-lg border-2 border-black/30 flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: GEORGE_COLORS.onesieBase }}
          >
            {/* Hexagonal motif accent */}
            <div
              className="w-4 h-4 border border-black/80 rotate-45"
              style={{ backgroundColor: GEORGE_COLORS.hexagonFill }}
            />
          </div>
          <div
            className="w-11 h-11 rounded-full border-2 border-black shadow-sm"
            style={{ backgroundColor: GEORGE_COLORS.skin }}
          />
        </div>
      </div>
    </div>
  );
};

// --- Source: index.tsx ---
export const GEORGE_BLAKE: RiderCharacter = {
  id: "george",
  name: "George Blake",
  skinColor: "#C68A4C", // Light brown with honey undertone
  ethnicity: "Black/African-American (Rastafari only)",
  gender: "male",
  hair: "short black dreadlocks",
  outfit: "gold onesie with yellow honeycomb pattern (2.5in hexagons, 0.005in black borders) and red crown",
  shoes: "green shoes resembling vegetation",
  height: "4 feet and 4 inches",
  heritage: "Babylon-Free, Rastafari",
  category: "primary",
  isCompactRider: true
};

export const GEORGE = GEORGE_BLAKE;
