/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Jack Opossum Module: Arnold_Rose
 *
 * # Arnold Rose (Compact Crafted Jack Opossum)
 * ***By Fairies Dreams & Fantasy***
 *
 * This character design, visual morphology, lore, and associated artwork are created by Fairies Dreams & Fantasy and licensed under the [Creative Commons Attribution Share-Alike 4.0 International License](https://creativecommons.org/licenses/by-sa/4.0/).
 *
 * ## Overview
 * **Full Name:** Arnold Rose  
 * **Gender / Sex:** Jack (Male)  
 * **Passel Affiliation:** Rose Passel  
 * **Heritage & Livity:** Hinduism or Buddhism | Black/White Ethnicity  
 * **Vocation & Role:** Colorado Secure Prison Guard & Secondary Amusement Park Ride Provider  
 *
 * ## Physical Dimensions & Scale
 * * **Shoulder Height:** 3 feet and 11.2222 inches (47.2222 inches)
 * * **Body Length:** 6 feet (72.0 inches)
 * * **Body Width:** 28.0 inches
 * * **Head Width:** 26.5 inches
 * * **Head Height:** 28.0 inches
 * * **Furry Face:** True (5% furry face)
 *
 * ## Color Palette & Visual Morphology
 * * **Body Fur:** Matte White base coat with matte dark-brown 2.5-inch ovals (spotted dog pattern)
 * * **Face Skin:** Peach
 * * **Outer Ears:** Dark-Brown
 * * **Inner Ears:** Pink
 * * **Eye Color:** Light-Brown
 * * **Nose Color:** Brown
 * * **Tail Color:** Pink
 * * **Paws:** White paws with Dark-Brown paw pads
 *
 * ## Vocal Signature & Movement Dynamics
 * * **Vocal Profile:** Realistic Opossum Bark
 * * **Head Posture:** Perched Forward
 */

import { OpossumId } from "../../../types";

// --- Source: Description/Dimensions/index.tsx ---
export const ARNOLD_ROSE_DIMENSIONS = {
  shoulderHeight: "3 feet and 11.2222 inches",
  shoulderHeightInches: 47.2222,
  length: 72.0,
  width: 28.0,
  headWidth: 26.5,
  headHeight: 28.0,
  tailLength: 22.0,
  furryFace: true,
  furryFacePercent: 5.0,
  headOrientation: "perched forward"
};

// --- Source: Animations/Geometry/index.tsx ---
export const ARNOLD_ROSE_GEOMETRY = {
  body: {
    width: ARNOLD_ROSE_DIMENSIONS.width,
    length: ARNOLD_ROSE_DIMENSIONS.length,
    ovalDiameterInches: 2.5
  },
  head: {
    width: ARNOLD_ROSE_DIMENSIONS.headWidth,
    height: ARNOLD_ROSE_DIMENSIONS.headHeight,
    orientation: "perched_forward"
  },
  ears: {
    orientation: "standard"
  },
  tail: {
    length: ARNOLD_ROSE_DIMENSIONS.tailLength
  }
};

// --- Source: Animations/index.tsx ---
export const ARNOLD_ROSE_COLORS = {
  bodyBase: "#ffffff",
  ovalPattern: "#3f271d",
  outerEar: "#3f271d",
  innerEar: "#ffedd5",
  skin: "#ffedd5",
  eyes: "#8d5524",
  nose: "#8d5524",
  tailBase: "#ffedd5",
  paws: "#ffffff",
  pawPads: "#3f271d"
};

export const ArnoldRoseAnimations = {
  colors: ARNOLD_ROSE_COLORS,
  geometry: ARNOLD_ROSE_GEOMETRY
};

// --- Source: Description/index.tsx ---
export const ARNOLD_ROSE_PARTS = {
  head: "perched_forward (26.5in width, 28in height)",
  snout: "compact_rose_jack_proportion",
  ears: "standard_dark_brown_pink_inner",
  eyes: "light-brown",
  nose: "brown",
  neck: "perched_forward",
  body: "matte_white_dark_brown_ovals_spotted_dog (28in width, 72in length, 47.2222in shoulder height)",
  fur: "Matte white base coat with matte dark-brown 2.5-inch ovals spaced randomly like a spotted dog",
  skin: "Peach (5% furry face coverage)",
  tail: "pink",
  legs: "four_legged_compact",
  paws: "white_paws_dark_brown_pads",
  accessories: []
};

export const ARNOLD_ROSE_DESCRIPTION = `Arnold Rose is a compact male jack opossum from the Rose passel standing 3 feet and 11.2222 inches at the shoulder. Sister-in-law to large Rose passel members, Arnold works as a secure prison guard in Colorado and operates amusement park rides for small idren, dwarfs, and riders under 4 feet tall. His coat is matte white with matte dark-brown ovals resembling a spotted dog, with light-brown eyes, a brown nose, peach skin with 5% furry face coverage, and a realistic opossum bark voice profile.`;

export const description = ARNOLD_ROSE_DESCRIPTION;

export const parts = ARNOLD_ROSE_PARTS;

// --- Source: General/index.ts ---
export const ARNOLD_ROSE_GENERAL = {
  id: "arnold_rose",
  name: "Arnold",
  lastName: "Rose",
  title: "Builder & Factory Explosion Survivor",
  gender: "Male" as const,
  shoulderHeightInches: 46.0,
  bodyWidthInches: 28.5,
  bodyLengthInches: 72.0,
  headWidthInches: 27.0,
  headHeightInches: 28.0,
  furColor: "Matte White base with dark-brown ovals",
  skinColor: "Peach with yellowish hue",
  eyeColor: "Light-Brown",
  noseColor: "Brown",
  innerEarColor: "Natural Opossum Pink",
  outerEarColor: "Solid Upright Brown",
  tailColor: "Pink",
  pawColor: "White",
  faceFurryPercentage: 100,
  religion: "Christianity",
  ethnicity: "White American",
  vocation: "Construction & Architectural Builder"
};

// --- Source: Sounds/index.tsx ---
export function playArnoldRoseBark(ctx: AudioContext, _isRetro: boolean = false, dest?: AudioNode) {
  const output = dest || ctx.destination;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(280, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.12);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

  osc.connect(gain);
  gain.connect(output);

  osc.start(now);
  osc.stop(now + 0.12);
}

export const ArnoldRoseSounds = {
  playChatter: playArnoldRoseBark
};

// --- Source: index.ts ---
export const ArnoldRoseOpossum = {
  id: OpossumId.ARNOLD_ROSE,
  name: "Arnold Rose",
  color: "Matte White base with dark-brown ovals",
  width: ARNOLD_ROSE_DIMENSIONS.width,
  length: ARNOLD_ROSE_DIMENSIONS.length,
  headWidth: ARNOLD_ROSE_DIMENSIONS.headWidth,
  headHeight: ARNOLD_ROSE_DIMENSIONS.headHeight,
  shoulderHeight: ARNOLD_ROSE_DIMENSIONS.shoulderHeight,
  noseColor: "Brown",
  eyeColor: "Light-Brown",
  tailColor: "Pink",
  innerEarColor: "Pink",
  gender: "Male" as const,
  headOrientation: "perched forward",
  description: description,
  playChatter: playArnoldRoseBark,
  General: ARNOLD_ROSE_GENERAL,
  Parts: parts
};

export default ArnoldRoseOpossum;
