/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: Angela_Blake
 *
 * # Angela Blake
 *
 * ## Description
 * Angela Blake is a primary female rider of White (Rastafarian only) ethnicity, standing 6 feet and 8 inches tall. She is a Babylon-Free, Rastafarian individual known for her regal appearance in a large white dress resembling Cinderella's gown, a pink apron, and a gold tiara with a diamond-shaped red gem.
 *
 * ## Biometrics & Visuals
 * - **Name**: Angela Blake
 * - **Skin Color**: Peach with tan undertone (#F5C7A9)
 * - **Gender**: Female
 * - **Ethnicity**: White (Rastafarian only)
 * - **Hair**: Long red hair
 * - **Outfit**: Large white Cinderella-style gown, pink apron, gold tiara with red gem
 * - **Shoes**: Flat white boots
 * - **Height**: 6 feet and 8 inches
 * - **Heritage**: Babylon-Free, Rastafarian
 * - **Category**: Primary
 *
 * ## 3D Representation
 * Angela's 3D model is a masterpiece of virtual tailoring, capturing the flowing nature of her white gown and the brilliance of her red-gemmed tiara.
 */

import { RiderCharacter } from "../../../types";
import React from "react";

// --- Source: Animations/Color_Palette/index.tsx ---
export const ANGELA_COLORS = {
  skin: "#F5C7A9", // Peach with a tan undertone
  hair: "#B91C1C", // Red hair
  eyes: "#2563EB", // Clear blue eyes
  dress: "#F8FAFC", // Large white dress resembling Cinderella's gown
  dressShadow: "#E2E8F0", // Gentle silver shadow fold
  apron: "#F472B6", // Modest pink apron
  onesieBase: "#FFFFFF", // White onesie (not visible base)
  shoes: "#FFFFFF", // Flat white shoes (boots)
  tiara: "#FBBF24", // Gold tiara
  gem: "#EF4444", // Diamond-shaped shiny red gemstone
  gemHighlight: "#FCA5A5"
};

// --- Source: Animations/2-D/index.tsx ---
/**
 * 2D Sprite Visuals for Angela.
 * 6'8" tall stature, Cinderella-style flowing white gown, pink apron, gold tiara with diamond red gem.
 */
export const Angela2D: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  return (
    <div 
      id="angela-rider-2d" 
      className="relative flex flex-col items-center"
      style={{ transform: `scale(${scale})` }}
    >
      {/* Gold Tiara with Red Gem */}
      <div className="relative flex flex-col items-center">
        <div 
          className="w-2 h-2 rotate-45 border border-red-900 -mb-1 z-10"
          style={{ backgroundColor: ANGELA_COLORS.gem }}
        />
        <div 
          className="w-6 h-2 rounded-t-sm border border-amber-600"
          style={{ backgroundColor: ANGELA_COLORS.tiara }}
        />
      </div>

      {/* Head with Long Red Hair */}
      <div 
        className="w-7 h-7 rounded-full border border-black/40 relative -mt-0.5 flex items-center justify-center"
        style={{ backgroundColor: ANGELA_COLORS.skin }}
      >
        {/* Long red hair frame */}
        <div className="absolute -top-1 left-0 right-0 h-3 rounded-t-full bg-red-800" />
        <div className="absolute -left-1 top-2 w-1.5 h-6 bg-red-800 rounded-b-sm" />
        <div className="absolute -right-1 top-2 w-1.5 h-6 bg-red-800 rounded-b-sm" />
      </div>

      {/* Cinderella-Style Gown Torso & Pink Apron */}
      <div 
        className="w-10 h-12 rounded-t-md border border-neutral-300 relative flex flex-col items-center -mt-0.5 overflow-hidden"
        style={{ backgroundColor: ANGELA_COLORS.dress }}
      >
        {/* Modest pink apron overlay */}
        <div 
          className="w-6 h-8 rounded-b-md border border-pink-400 mt-2"
          style={{ backgroundColor: ANGELA_COLORS.apron }}
        />
      </div>

      {/* Flowing Skirt Base */}
      <div 
        className="w-14 h-6 rounded-b-xl border border-neutral-300 -mt-1"
        style={{ backgroundColor: ANGELA_COLORS.dress }}
      />
    </div>
  );
};

// --- Source: Animations/3-D/index.tsx ---
/**
 * Procedural 3D Canvas Mesh Renderer for Angela riding atop an opossum.
 */
export function renderAngela3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  scale: number = 1
) {
  ctx.save();
  ctx.translate(px, py);
  ctx.scale(scale, scale);

  // Expansive Cinderella gown base
  ctx.fillStyle = ANGELA_COLORS.dress;
  ctx.beginPath();
  ctx.ellipse(0, -14, 15, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = ANGELA_COLORS.dressShadow;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Pink apron overlay
  ctx.fillStyle = ANGELA_COLORS.apron;
  ctx.beginPath();
  ctx.ellipse(0, -13, 8, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dignified bodice
  ctx.fillStyle = ANGELA_COLORS.onesieBase;
  ctx.fillRect(-9, -44, 18, 17);

  // Peach skin head (6'8" tall stature)
  ctx.fillStyle = ANGELA_COLORS.skin;
  ctx.beginPath();
  ctx.arc(0, -52, 8, 0, Math.PI * 2);
  ctx.fill();

  // Flowing red hair
  ctx.fillStyle = ANGELA_COLORS.hair;
  ctx.beginPath();
  ctx.arc(0, -55, 8.5, Math.PI * 0.85, Math.PI * 2.15);
  ctx.fill();
  ctx.fillRect(-10, -54, 3, 14);
  ctx.fillRect(7, -54, 3, 14);

  // Gold tiara
  ctx.fillStyle = ANGELA_COLORS.tiara;
  ctx.beginPath();
  ctx.moveTo(-6, -58);
  ctx.lineTo(0, -63);
  ctx.lineTo(6, -58);
  ctx.lineTo(5, -56);
  ctx.lineTo(-5, -56);
  ctx.closePath();
  ctx.fill();

  // Diamond-shaped red shiny gem
  ctx.fillStyle = ANGELA_COLORS.gem;
  ctx.beginPath();
  ctx.moveTo(0, -62);
  ctx.lineTo(2, -60);
  ctx.lineTo(0, -58);
  ctx.lineTo(-2, -60);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

// --- Source: Animations/Color_Palette/Pattern_Palette/index.tsx ---
/**
 * Angela's Cinderella-Style Gown & Apron Pattern Palette.
 * Pure dignified flowing folds, modest apron contours, zero sexualized lines.
 */
export const ANGELA_PATTERN_PALETTE = {
  dressStyle: "cinderella_flowing_gown",
  apronStyle: "modest_front_apron",
  skirtPleatInterval: 0.12,
  tiaraGemGeometry: "faceted_rhombus_diamond",
  modestyStandard: "strictly_babylon_free"
};

// --- Source: Animations/Color_Palette/Texture_Palette/index.tsx ---
/**
 * Angela's Textile & Finish Texture Palette.
 */
export const ANGELA_TEXTURE_PALETTE = {
  gownFabric: {
    material: "silk_cotton_weave",
    finish: "smooth_matte_sheen",
    roughness: 0.25,
    reflectivity: 0.18
  },
  apronFabric: {
    material: "durable_linen_canvas",
    finish: "soft_woven",
    roughness: 0.55
  },
  tiaraMetal: {
    material: "polished_yellow_gold",
    finish: "mirror_luster",
    roughness: 0.1,
    metallic: 0.95
  },
  tiaraGem: {
    material: "crystalline_ruby",
    refractionIndex: 1.76,
    transparency: 0.85
  }
};

// --- Source: Animations/Geometry/index.tsx ---
/**
 * Angela's Riding Geometry & Proportions.
 * Height: 6 feet and 8 inches (80 inches).
 * Dignified, tall posture with expansive flowing skirt draping gracefully over opossum mounts.
 */
export const ANGELA_GEOMETRY = {
  heightFeet: "6'8\"",
  heightInches: 80,
  ridingOffset: {
    y: 1.35, // Higher elevation due to 6'8" tall stature
    z: -0.12 // Upright dignified posture
  },
  skirtDimensions: {
    baseRadius: 1.25,
    topRadius: 0.45,
    height: 1.15
  },
  torsoDimensions: {
    width: 0.72,
    height: 0.88,
    depth: 0.48
  },
  tiaraDimensions: {
    baseWidth: 0.42,
    peakHeight: 0.32,
    gemSize: 0.16
  },
  legSpan: 0.95,
  armReach: 0.82
};

// --- Source: Animations/Pixelations/index.tsx ---
/**
 * Pixelated Retro Representation for Angela.
 */
export const AngelaPixelations: React.FC = () => {
  return (
    <div id="angela-rider-pixel" className="grid grid-cols-4 w-16 gap-1">
      {[...Array(24)].map((_, i) => {
        let color = "transparent";
        if (i < 2) color = ANGELA_COLORS.gem;
        else if (i < 4) color = ANGELA_COLORS.tiara;
        else if (i < 8) color = ANGELA_COLORS.skin;
        else if (i < 12) color = ANGELA_COLORS.hair;
        else if (i < 18) color = ANGELA_COLORS.apron;
        else color = ANGELA_COLORS.dress;

        return <div key={i} className="w-3 h-3 border border-black/10" style={{ backgroundColor: color }} />;
      })}
    </div>
  );
};

// --- Source: Animations/Polygons/index.tsx ---
/**
 * Low-Polygon Wireframe & Geometry Visuals for Angela.
 */
export const AngelaPolygons: React.FC = () => {
  return (
    <svg id="angela-rider-polygons" width="70" height="90" viewBox="0 0 70 90">
      {/* Gem & Tiara */}
      <polygon points="35,6 38,9 35,12 32,9" fill={ANGELA_COLORS.gem} stroke="#000000" strokeWidth="0.8" />
      <polygon points="26,14 35,10 44,14 42,16 28,16" fill={ANGELA_COLORS.tiara} stroke="#000000" strokeWidth="0.8" />
      {/* Head */}
      <polygon points="28,16 42,16 46,30 35,34 24,30" fill={ANGELA_COLORS.skin} stroke="#000000" strokeWidth="0.8" />
      {/* Torso & Bodice */}
      <polygon points="24,34 46,34 50,55 20,55" fill={ANGELA_COLORS.dress} stroke="#CBD5E1" strokeWidth="0.8" />
      {/* Apron */}
      <polygon points="28,40 42,40 40,54 30,54" fill={ANGELA_COLORS.apron} stroke="#F472B6" strokeWidth="0.8" />
      {/* Flowing Skirt */}
      <polygon points="20,55 50,55 64,84 6,84" fill={ANGELA_COLORS.dress} stroke="#CBD5E1" strokeWidth="1" />
    </svg>
  );
};

// --- Source: Description/index.tsx ---
export const ANGELA_DESCRIPTION = {
  name: "Angela",
  gender: "Female",
  height: "6 feet and 8 inches",
  ethnicity: "White (Rastafarian only)",
  skinTone: "Peach with a tan undertone",
  hairColor: "Red",
  attire: "Large white dress that resembles Cinderella's gown, pink apron, white onesie (not visible), white shoes that are flat (boots), gold tiara with a diamond-shaped gem that is red and shiny",
  babylonFree: true,
  isSelectable: true,
  idrenCount: 8,
  affiliation: "Her husband (George)",
  likes: [
    "Employment", "her husband (George)", "her idren", "forestry", "riding animals (as long these animals are treated with a meaningful way)",
    "Rastafari culture", "Reggae", "Soca", "Ska", "'Babylon-Free' lifestyle", "Anime (including Japanese anime)",
    "gaming", "hunting feral pigs", "studying marine animals", "Opossums", "rabbits (as companions/partners... not used for meat)",
    "gardening", "poacher hunters"
  ],
  dislikes: [
    "Capitalism", "materialism", "corruption (including police corruption, government corruption, school corruption, and corporate corruption)",
    "corporate greed", "'Babylon'", "poachers", "sexual materials", "pornography (including ALL pornography)",
    "trafficking of humans", "sex trafficking", "cruelty to children", "price gouging", "monopolies", "pseudoscience",
    "other 'Babylonian norms'", "Terrorism (including Islamic terrorism, Christian Terrorism)", "porn industry", "bigotry"
  ],
  biography: `Like George; she only has 8 idren.
She is a known computer technician who opposes the porn industry, and she has been advocating for a "porn-free" internet, and advocating for a law that require websites that are sexual in nature to have a required portal to keep children away from this website. She has helped everyday heroes who help prevent gross exploitation of children. She has also helped cracked down on illegal porn sites, and she also help take down the mysterious platform that is responsible for exploiting children.
Angela is also a skilled artist because, she once helped an underground subway recover from the dwindling customer numbers as a new Rastafarian CEO takes over the system.
When Angela was a child, she was officially raised as a Rastafarian as her mother has moved to Jamaica, and helped resolve ALL of the crime, and other corruption. However; her father has a hard life when a corrupted subway train driver/engineer has been drinking, causing a devastating crash, similar to a real world Union Square Disaster in NYC! Her father was bound in a wheelchair, and he sued the underground subway system for capitalism and other business practices that are "Babylonian". He won won the court battle with a permanent injunction, causing the subway system to experience a downfall of their services what they offered. The previous CEO has called in sick because, he was a smoker, and a new Rastafarian CEO has taken over as a way to make the underground subway even better. And Angela has installed artwork to honor the victims of the disaster and became an advocate for transit safety.`,
  attributes: "'Babylon-Free' (no protruding breasts, no displaying of rear end, no sexualized attire, no displaying of cleavage, no hint of displaying breasts because, this woman opposes 'Babylonian norms')"
};

// --- Source: General/index.tsx ---
export const ANGELA_BLAKE_GENERAL_CONFIG = {
  isBabylonFree: true,
  faith: "Rastafarian",
  standard: "100,000,000,000% Ultra-Broad Protection Standard",
  category: "primary"
};

export const ANGELA_GENERAL_CONFIG = ANGELA_BLAKE_GENERAL_CONFIG;

// --- Source: POV/index.tsx ---
export const ANGELA_POV = {
  cameraHeightOffset: 78, // Based on 6'8" height
  eyeLevelOffset: 4.2,
  fieldOfView: 95
};

/**
 * First-person riding perspective for Angela.
 * Depicts Angela's peach-toned hands and Cinderella-style gown sleeves with pink apron trim gripping the reins.
 */
export const AngelaPOV: React.FC = () => {
  return (
    <div id="angela-rider-pov-container" className="absolute inset-0 flex items-end justify-center pointer-events-none">
      {/* Opossum Ears/Head in foreground */}
      <div id="pov-opossum-ears" className="flex gap-20 mb-[-20px]">
        <div className="w-16 h-24 bg-gray-200 rounded-t-full transform -rotate-12 border-4 border-gray-300" />
        <div className="w-16 h-24 bg-gray-200 rounded-t-full transform rotate-12 border-4 border-gray-300" />
      </div>

      {/* Hands on reins with Angela's white gown sleeves, pink trim, and peach skin */}
      <div id="pov-rider-hands" className="absolute bottom-11 flex gap-42">
        {/* Left hand */}
        <div className="flex flex-col items-center">
          <div
            className="w-15 h-9 rounded-t-xl border-2 border-slate-300 flex flex-col justify-end overflow-hidden shadow-sm"
            style={{ backgroundColor: ANGELA_COLORS.dress }}
          >
            {/* Modest pink apron trim on sleeve */}
            <div className="w-full h-2" style={{ backgroundColor: ANGELA_COLORS.apron }} />
          </div>
          <div
            className="w-12 h-12 rounded-full border-2 border-black/80 shadow-sm"
            style={{ backgroundColor: ANGELA_COLORS.skin }}
          />
        </div>

        {/* Right hand */}
        <div className="flex flex-col items-center">
          <div
            className="w-15 h-9 rounded-t-xl border-2 border-slate-300 flex flex-col justify-end overflow-hidden shadow-sm"
            style={{ backgroundColor: ANGELA_COLORS.dress }}
          >
            {/* Modest pink apron trim on sleeve */}
            <div className="w-full h-2" style={{ backgroundColor: ANGELA_COLORS.apron }} />
          </div>
          <div
            className="w-12 h-12 rounded-full border-2 border-black/80 shadow-sm"
            style={{ backgroundColor: ANGELA_COLORS.skin }}
          />
        </div>
      </div>
    </div>
  );
};

// --- Source: index.tsx ---
export const ANGELA_BLAKE: RiderCharacter = {
  id: "angela",
  name: "Angela Blake",
  skinColor: "#F5C7A9", // Peach with tan undertone
  ethnicity: "White (Rastafarian only)",
  gender: "female",
  hair: "long red hair",
  outfit: "large white dress resembling Cinderella's gown, pink apron, white onesie (not visible), gold tiara with diamond-shaped red gem",
  shoes: "flat white boots",
  height: "6 feet and 8 inches",
  heritage: "Babylon-Free, Rastafarian",
  category: "primary"
};

export const ANGELA = ANGELA_BLAKE;
