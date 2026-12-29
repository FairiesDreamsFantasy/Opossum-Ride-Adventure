/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Kids
 *
 * # Juvenile Goat Kids (`src/Characters/Goats/Kids/`)
 *
 * A **kid** is a juvenile goat. This folder defines the six juvenile caprine kids who accompany the 16 adult core cameos across the hillside pastures of *The Goat Farm* (`goat_farm`, World 1 Level 14):
 *
 * 1. **Pip** (Female, Snowy Cream, companion to **Snowy**)
 * 2. **Clover** (Female, Tri-Patch, companion to **Patches**)
 * 3. **Pebble** (Male, Slate Grey, companion to **Alpine**)
 * 4. **Bramble** (Male, Warm Russet, companion to **Willow**)
 * 5. **Sprout** (Female, Apricot Spotted, companion to **Freckles**)
 * 6. **Sunny** (Male, Honey Gold, companion to **Bella**)
 *
 * - **Standardized Biometrics**: `4.1 feet` length × `2.8 feet` height × `31 inches` chest × `19 inches` width (`size: "kid"`, `renderScale: 0.56`).
 * - **Voice & Ambience**: Uses soft high-register kid bleat synthesis (`405–470 Hz`, `GenericKidSynthesizer` harmonic curve) attenuated gently for pasture calm.
 * - **Herd Behavior**: Kids remain paired with their social herd clusters off-path, hopping playfully around grassy knolls and grazing peacefully near adult goats.
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const GOAT_KID_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.15,
  trot: 1.75,
  canter: 2.4,
  gallop: 3.1,
  viriable: 1.9,
  interval: 170
};

export const GOAT_KID_AUDIO_PARAMS: Record<string, GoatCameoAudioParams> = {
  kid_pip: { baseFreq: 455, duration: 0.36, fmRate: 17, fmDepth: 0.05, oscType: "sawtooth", filterFreq: 920, filterType: "bandpass", filterQ: 3.5, pitchSweepRatio: 1.06 },
  kid_clover: { baseFreq: 430, duration: 0.38, fmRate: 16, fmDepth: 0.05, oscType: "triangle", secondOscType: "sawtooth", secondOscFreqRatio: 2.0, pitchSweepRatio: 0.96 },
  kid_pebble: { baseFreq: 405, duration: 0.40, fmRate: 15, fmDepth: 0.05, oscType: "sawtooth", filterFreq: 860, filterType: "bandpass", filterQ: 3.5, pitchSweepRatio: 0.94 },
  kid_bramble: { baseFreq: 415, duration: 0.38, fmRate: 16, fmDepth: 0.05, oscType: "triangle", pitchSweepRatio: 1.04 },
  kid_sprout: { baseFreq: 470, duration: 0.34, fmRate: 18, fmDepth: 0.06, oscType: "sawtooth", filterFreq: 950, filterType: "bandpass", filterQ: 3.5, pitchSweepRatio: 1.08 },
  kid_sunny: { baseFreq: 445, duration: 0.37, fmRate: 16, fmDepth: 0.04, oscType: "sine", secondOscType: "triangle", secondOscFreqRatio: 2.0, pitchSweepRatio: 1.02 }
};

export const GOAT_KID_PALETTES: Record<string, GoatCameoPalette> = {
  kid_pip: {
    coatPrimary: "#FFFBEB",
    coatSecondary: "#FDE68A",
    bellyColor: "#FFFFFF",
    earOuter: "#FEF3C7",
    earInner: "#FCE7F3",
    hornColorHex: "#FDE68A",
    hornStyle: "kid_nub",
    eyeColorHex: "#FBBF24",
    hoofColor: "#475569",
    muzzleColor: "#FDE2E4",
    pattern: "solid"
  },
  kid_clover: {
    coatPrimary: "#FFFBEB",
    coatSecondary: "#92400E",
    coatMarkings: "#374151",
    bellyColor: "#FEF3C7",
    earOuter: "#78350F",
    earInner: "#FBCFE8",
    hornColorHex: "#E7E5E4",
    hornStyle: "kid_nub",
    eyeColorHex: "#78350F",
    hoofColor: "#334155",
    muzzleColor: "#FDE68A",
    pattern: "tricolor"
  },
  kid_pebble: {
    coatPrimary: "#CBD5E1",
    coatSecondary: "#64748B",
    coatMarkings: "#475569",
    bellyColor: "#E2E8F0",
    earOuter: "#64748B",
    earInner: "#E2E8F0",
    hornColorHex: "#94A3B8",
    hornStyle: "kid_nub",
    eyeColorHex: "#7DD3FC",
    hoofColor: "#1E293B",
    muzzleColor: "#94A3B8",
    pattern: "bicolor_alpine"
  },
  kid_bramble: {
    coatPrimary: "#B45309",
    coatSecondary: "#78350F",
    coatMarkings: "#FEF3C7",
    bellyColor: "#D97706",
    earOuter: "#78350F",
    earInner: "#FDE68A",
    hornColorHex: "#D6D3D1",
    hornStyle: "kid_nub",
    eyeColorHex: "#22C55E",
    hoofColor: "#451A03",
    muzzleColor: "#D97706",
    pattern: "dappled"
  },
  kid_sprout: {
    coatPrimary: "#FFEDD5",
    coatSecondary: "#C2410C",
    coatMarkings: "#9A3412",
    bellyColor: "#FED7AA",
    earOuter: "#EA580C",
    earInner: "#FDE68A",
    hornColorHex: null,
    hornStyle: "none",
    eyeColorHex: "#A16207",
    hoofColor: "#451A03",
    muzzleColor: "#FED7AA",
    pattern: "spotted"
  },
  kid_sunny: {
    coatPrimary: "#FEF08A",
    coatSecondary: "#EAB308",
    bellyColor: "#FEF9C3",
    earOuter: "#FACC15",
    earInner: "#FBCFE8",
    hornColorHex: "#FDE047",
    hornStyle: "kid_nub",
    eyeColorHex: "#3B82F6",
    hoofColor: "#78350F",
    muzzleColor: "#FEF08A",
    pattern: "solid"
  }
};

// --- Source: Description.ts ---
export interface GoatKidTemplate extends GoatCameoDescription {
  companionAdultId: string;
}

export const GOAT_KID_DESCRIPTIONS: GoatKidTemplate[] = [
  {
    id: "kid_pip",
    name: "Pip",
    gender: "female",
    ageClass: "kid",
    color: "Snowy Cream",
    hornColor: "Tiny Nubs",
    eyeColor: "Amber",
    companionAdultId: "snowy",
    text: [
      "Pip is a lively juvenile goat kid who trots eagerly beside Snowy along grassy farm knolls.",
      "Light on her cloven hooves, Pip loves practicing tiny hops on low wooden pasture blocks and greeting nearby goats with gentle high-pitched kid bleats."
    ],
    cameoOrigin: "Opossum Ride Adventure x Goat Ride Adventure Caprine Herd"
  },
  {
    id: "kid_clover",
    name: "Clover",
    gender: "female",
    ageClass: "kid",
    color: "Tri-Patch",
    hornColor: "Tiny Nubs",
    eyeColor: "Brown",
    companionAdultId: "patches",
    text: [
      "Clover is a friendly juvenile kid patterned in cream and chestnut patches beside herd anchor Patches.",
      "Curious and calm, she alternates between nibbling clover patches and curling near adult does."
    ],
    cameoOrigin: "Opossum Ride Adventure x Goat Ride Adventure Caprine Herd"
  },
  {
    id: "kid_pebble",
    name: "Pebble",
    gender: "male",
    ageClass: "kid",
    color: "Slate Grey",
    hornColor: "Budding Nubs",
    eyeColor: "Ice Blue",
    companionAdultId: "alpine",
    text: [
      "Pebble is a sure-footed young billy kid learning mountain balance under Alpine's watchful eye.",
      "He enjoys standing atop flat pasture stones and calling softly to neighboring herd packs."
    ],
    cameoOrigin: "Opossum Ride Adventure x Goat Ride Adventure Caprine Herd"
  },
  {
    id: "kid_bramble",
    name: "Bramble",
    gender: "male",
    ageClass: "kid",
    color: "Warm Russet",
    hornColor: "Budding Nubs",
    eyeColor: "Green",
    companionAdultId: "willow",
    text: [
      "Bramble is a compact dappled-russet goat kid who shadows Willow around clover borders.",
      "Even at a young age, he displays agile footing over rocky soil and grassy pasture rises."
    ],
    cameoOrigin: "Opossum Ride Adventure x Goat Ride Adventure Caprine Herd"
  },
  {
    id: "kid_sprout",
    name: "Sprout",
    gender: "female",
    ageClass: "kid",
    color: "Apricot Spotted",
    hornColor: "None",
    eyeColor: "Hazel",
    companionAdultId: "freckles",
    text: [
      "Sprout is a playful spotted juvenile kid who shares Freckles's love of nimble hops in open pasture.",
      "She keeps strictly clear of wagon tracks, bonding happily with nearby adult goats and kids."
    ],
    cameoOrigin: "Opossum Ride Adventure x Goat Ride Adventure Caprine Herd"
  },
  {
    id: "kid_sunny",
    name: "Sunny",
    gender: "male",
    ageClass: "kid",
    color: "Honey Gold",
    hornColor: "Tiny Nubs",
    eyeColor: "Blue",
    companionAdultId: "bella",
    text: [
      "Sunny is a bright honey-cream kid who stays close to Bella and Aurum in the sunniest pasture corner.",
      "He grazes attentively with soft, cheerful kid bleats that blend gently into the hillside breeze."
    ],
    cameoOrigin: "Opossum Ride Adventure x Goat Ride Adventure Caprine Herd"
  }
];

// --- Source: Dimensions.ts ---
export const GOAT_KID_DIMENSIONS: GoatCameoDimensions = {
  length: "4.1 feet",
  height: "2.8 feet",
  chest: "31 inches",
  width: "19 inches",
  size: "kid",
  lengthMeters: 1.25,
  heightMeters: 0.85,
  widthMeters: 0.48,
  renderScale: 0.56
};

// --- Source: Movements.ts ---
export const GOAT_KID_MOVEMENTS = {
  gait: GOAT_KID_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.55,
  grazingDriftSpeedMps: 0.28,
  grazeFrequencyMultiplier: 0.9,
  socialChatterRate: 1.35,
  rampAgility: 1.3
};

// --- Source: index.ts ---
export interface GoatKidCameoProfile extends GoatCameoProfile {
  companionAdultId: string;
}

export const GOAT_KIDS: GoatKidCameoProfile[] = GOAT_KID_DESCRIPTIONS.map((desc) => ({
  id: desc.id,
  name: desc.name,
  gender: desc.gender,
  ageClass: "kid",
  color: desc.color,
  hornColor: desc.hornColor,
  eyeColor: desc.eyeColor,
  description: desc.text,
  cameoOrigin: desc.cameoOrigin,
  companionAdultId: desc.companionAdultId,
  dimensions: GOAT_KID_DIMENSIONS,
  audio: GOAT_KID_AUDIO_PARAMS[desc.id],
  gait: GOAT_KID_GAIT_FREQUENCIES,
  palette: GOAT_KID_PALETTES[desc.id],
  grazePreference: {
    grazeFrequencyMultiplier: GOAT_KID_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: GOAT_KID_MOVEMENTS.socialChatterRate,
    rampAgility: GOAT_KID_MOVEMENTS.rampAgility
  }
}));
