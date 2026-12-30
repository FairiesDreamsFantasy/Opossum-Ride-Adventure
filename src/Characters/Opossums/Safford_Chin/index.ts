/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Jack Opossum Module: Safford_Chin
 *
 * # Safford Chin (Crafted Jack Opossum)
 * ***By Fairies Dreams & Fantasy***
 *
 * This character design, visual morphology, lore, and associated artwork are created by Fairies Dreams & Fantasy and licensed under the [Creative Commons Attribution Share-Alike 4.0 International License](https://creativecommons.org/licenses/by-sa/4.0/).
 *
 * ## Overview
 * **Full Name:** Safford Chin  
 * **Gender / Sex:** Jack (Male)  
 * **Passel Affiliation:** Chin Passel  
 * **Kinship:** Jalissa Chin's brother-in-law  
 * **Heritage & Ethnicity:** White  
 * **Religion:** Buddhism only  
 * **Interests:** Employment and finance  
 * **Vocation:** Builder (formerly sought jobs for 4 years following the Kansas factory explosion)  
 *
 * ## Biometrics & Physical Statistics
 * * **Shoulder Height:** 3 feet, 10.0000088 inches (46.0000088 inches)  
 * * **Body Length:** 72 inches (6 feet)  
 * * **Body Width:** 28.5 inches  
 * * **Head Width:** 27.0 inches  
 * * **Head Height:** 28.0 inches (excluding ears)  
 * * **Coat Color:** Light-Blue  
 * * **Skin Color:** Cream  
 * * **Furry Face:** True (2% coverage)  
 * * **Outer Ear Color:** Brown  
 * * **Inner Ear Color:** Brown  
 * * **Ear Orientation:** Conventional / Upright  
 * * **Head Orientation:** Conventional like real opossums (perched forward with focused builder posture in natural orientation)  
 * * **Eye Color:** Light-brown  
 * * **Nose Color:** Black  
 * * **Tail Color:** Black  
 * * **Paw Color:** Black  
 * * **Accessories:** None (False)  
 *
 * ## Vocal Signature
 * * **Voice System:** Opossum-like bark (procedural Web Audio synthesizer)
 */

import { OpossumCharacter, OpossumId } from "../../../types";

// --- Source: Animations/index.tsx ---
export const SaffordChinAnimations = {
  gait: "builder_jack_trot",
  strideLengthInches: 23.5,
  headBobFrequencyHz: 1.75,
  earTwitchCadenceSeconds: 3.8,
  tailSwayDegrees: 7.0
};

// --- Source: Description/index.ts ---
export const SAFFORD_CHIN_DESCRIPTION = `Safford is an opossum who is part of a "Chin" passel. His interest is employment and finance... and he's been seeking jobs for the past 4 years, after there was a factory explosion in Kansas, due to a greedy owners who only choose capitalism over safety. However; as he took a bus to seek a different job... he saw the results, after a serious explosion. Maybe this factory has been mass-producing products. Today, Safford works as a builder as an only job.`;

export const SAFFORD_CHIN_DIMENSIONS = {
  shoulderHeight: "3 feet, 10.0000088 inches",
  shoulderHeightInches: 46.0000088,
  bodyLength: "6 feet",
  bodyLengthInches: 72.0,
  bodyWidthInches: 28.5,
  headWidthInches: 27.0,
  headHeightInches: 28.0,
  tailLengthInches: 22.0
};

export const parts = {
  head: {
    furryFace: true,
    percentage: 2,
    eyeColor: "Light-brown",
    noseColor: "Black",
    outerEarColor: "Brown",
    innerEarColor: "Brown",
    earOrientation: "Upright",
    headOrientation: "perched forward with focused builder posture in natural orientation"
  },
  body: {
    furColor: "Light-Blue",
    skinColor: "Cream",
    pattern: "None (Solid Light-Blue)"
  },
  limbs: {
    pawColor: "Black",
    pawPadColor: "Black"
  },
  tail: {
    color: "Black",
    furryPercentage: 0
  }
};

// --- Source: General/index.ts ---
export const SaffordChinGeneral = {
  id: "safford_chin",
  name: "Safford Chin",
  title: "The Compact Chin Passel Jack",
  category: "Compact Crafted Opossum",
  passel: "Chin",
  overview: "Safford is an opossum who is part of a 'Chin' passel. His interest is employment and finance... and he's been seeking jobs for the past 4 years, after there was a factory explosion in Kansas, due to a greedy owners who only choose capitalism over safety. However; as he took a bus to seek a different job... he saw the results, after a serious explosion. Maybe this factory has been mass-producing products. Today, Safford works as a builder as an only job.",
  biography: {
    birthPassel: "Chin Passel",
    heritage: "White",
    religion: "Buddhism only",
    kinship: "Brother-in-law to Jalissa Chin",
    vocation: "Builder",
    interests: ["Employment", "Finance", "Construction", "Architecture"],
    adulthoodHeight: "3 feet, 10.0000088 inches",
    voiceSystem: "Opossum-like bark"
  },
  registryPaths: {
    characterFolder: "Characters/Opossums/Safford_Chin/",
    compactCraftedRegistry: "System/Registry/Characters/Opossums/Compact/Crafted/Safford_Chin/",
    passelRegistry: "System/Registry/Characters/Opossums/Passel/Chin/Safford/"
  }
};

// --- Source: Sounds/index.tsx ---
/**
 * Procedural Web Audio synthesizer generating Safford Chin's authentic opossum-like bark.
 * Models a focused resonant saw-pulse down-sweep simulating a builder jack opossum's vocal signature.
 */
export function playSaffordChinBark(ctx?: AudioContext, _isRetro: boolean = false, dest?: AudioNode) {
  try {
    const audioCtx = ctx || (typeof window !== "undefined" && ((window as any).AudioContext || (window as any).webkitAudioContext) ? new ((window as any).AudioContext || (window as any).webkitAudioContext)() : null);
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    const output = dest || audioCtx.destination;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(270, now);
    osc.frequency.exponentialRampToValueAtTime(112, now + 0.13);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.23, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    osc.connect(gain);
    gain.connect(output);

    osc.start(now);
    osc.stop(now + 0.13);
  } catch (e) {
    console.warn("Safford Chin vocal bark synthesis failed gracefully:", e);
  }
}

export const SaffordChinSounds = {
  playChatter: playSaffordChinBark
};

// --- Source: profile.ts ---
export const SaffordChinProfile = {
  name: "Safford Chin",
  type: "Opossum",
  passel: "Chin",
  compact: true,
  isCrafted: true,
  gender: "Male" as const,
  sex: "Jack",
  shoulderHeight: "3 feet, 10.0000088 inches",
  shoulderHeightInches: 46.0000088,
  bodyLength: "6 feet",
  bodyLengthInches: 72.0,
  bodyWidthInches: 28.5,
  headWidthInches: 27.0,
  headHeightInches: 28.0,
  headOrientation: "perched forward with focused builder posture in natural orientation",
  color: {
    base: "Light-Blue",
    hex: "#93C5FD"
  },
  skinColor: "Cream",
  skinHex: "#FFFDD0",
  furryFace: {
    isFurry: true,
    percentage: 2
  },
  noseColor: "Black",
  noseHex: "#000000",
  tail: {
    color: "Black",
    hex: "#000000",
    length: "Conventional"
  },
  eyeColor: "Light-brown",
  eyeHex: "#B5651D",
  earColor: {
    outer: "Brown",
    outerHex: "#8B4513",
    inner: "Brown",
    innerHex: "#8B4513"
  },
  earOrientation: "Upright",
  earLength: "Conventional",
  pawColor: "Black",
  pawHex: "#000000",
  pawPadColor: "Black",
  pawPadHex: "#000000",
  accessories: "None",
  religion: "Buddhism only",
  ethnicity: "White",
  babylonFree: true,
  likes: [
    "Employment",
    "Finance",
    "Building and architecture",
    "Safe working environments",
    "Community construction"
  ]
};

// --- Source: index.ts ---
export const SaffordChinOpossum: OpossumCharacter = {
  id: OpossumId.SAFFORD_CHIN,
  name: "Safford Chin",
  width: 28.5,
  length: 72,
  headWidth: 27,
  headHeight: 28,
  shoulderHeight: "3 feet, 10.0000088 inches",
  color: "Light-Blue",
  eyeColor: "Light-brown",
  noseColor: "Black",
  tailColor: "Black",
  innerEarColor: "Brown",
  gender: "Male",
  sex: "Jack",
  headOrientation: "perched forward with focused builder posture in natural orientation",
  description: SAFFORD_CHIN_DESCRIPTION,
  playChatter: playSaffordChinBark
};

export const SaffordChin = {
  ...SaffordChinProfile,
  description: SAFFORD_CHIN_DESCRIPTION,
  dimensions: SAFFORD_CHIN_DIMENSIONS,
  general: SaffordChinGeneral,
  parts,
  sounds: SaffordChinSounds,
  character: SaffordChinOpossum
};

export default SaffordChinOpossum;
