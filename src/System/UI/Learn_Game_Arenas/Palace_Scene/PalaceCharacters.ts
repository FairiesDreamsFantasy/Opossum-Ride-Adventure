/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Grand Palace Hall Architectural & 40-Opossum Companion Specification
 * - 20-foot vaulted palace ceiling with gilded ribs and chandeliers
 * - Checked black-and-white marble flooring
 * - Rugged woven runner paths in all 7 colors of the rainbow with arranged triangles
 * - Series of palace walls and grand doors featuring meaningful varying tile art
 * - Grand stairway leading to an illuminated upstairs tatami room
 * - 24 unique bipedal Jill Opossums in large family-friendly gowns with aprons
 * - 16 unique bipedal Jack Opossums in imperial emperor attire carrying quilts up the stairway to the upstairs tatami room
 */

export interface RainbowPathColor {
  readonly index: number;
  readonly name: string;
  readonly hex: string;
  readonly trimHex: string;
}

export interface PalaceTileArtwork {
  readonly id: string;
  readonly title: string;
  readonly placement: "west_wall" | "north_west_door" | "center_left_wall" | "center_right_wall" | "north_east_door" | "east_stair_wall";
  readonly motif: "star_compass" | "botanical_lotus" | "mountain_river" | "sunburst_medallion" | "prism_chevron" | "tatami_crane";
  readonly primaryHex: string;
  readonly secondaryHex: string;
  readonly accentHex: string;
  readonly description: string;
}

export interface PalaceJillOpossum {
  readonly id: string;
  readonly number: number;
  readonly name: string;
  readonly furColor: string;
  readonly furHex: string;
  readonly earInnerHex: string;
  readonly gownName: string;
  readonly gownPrimaryHex: string;
  readonly gownTrimHex: string;
  readonly apronHex: string;
  readonly apronTrimHex: string;
  readonly posture: "standing" | "walking";
  readonly sceneX: number; // 0..1440 SVG coordinate
  readonly sceneY: number; // 0..900 SVG coordinate
  readonly scale: number;
  readonly roleNote: string;
}

export interface PalaceJackEmperorOpossum {
  readonly id: string;
  readonly number: number;
  readonly name: string;
  readonly furColor: string;
  readonly furHex: string;
  readonly earInnerHex: string;
  readonly emperorRobeName: string;
  readonly robePrimaryHex: string;
  readonly robeTrimHex: string;
  readonly crownHex: string;
  readonly sashHex: string;
  readonly quiltName: string;
  readonly quiltPrimaryHex: string;
  readonly quiltPatternHex: string;
  readonly posture: "ascending" | "carrying_landing";
  readonly stairStep: number; // 1..16 climbing toward upstairs tatami room
  readonly sceneX: number; // 0..1440 SVG coordinate
  readonly sceneY: number; // 0..900 SVG coordinate
  readonly scale: number;
}

export const RAINBOW_TRIANGLE_PATH_COLORS: readonly RainbowPathColor[] = [
  { index: 1, name: "Crimson Red", hex: "#dc2626", trimHex: "#fecaca" },
  { index: 2, name: "Tangerine Orange", hex: "#ea580c", trimHex: "#fed7aa" },
  { index: 3, name: "Saffron Yellow", hex: "#eab308", trimHex: "#fef08a" },
  { index: 4, name: "Emerald Green", hex: "#16a34a", trimHex: "#bbf7d0" },
  { index: 5, name: "Royal Blue", hex: "#2563eb", trimHex: "#bfdbfe" },
  { index: 6, name: "Deep Indigo", hex: "#4f46e5", trimHex: "#c7d2fe" },
  { index: 7, name: "Imperial Violet", hex: "#9333ea", trimHex: "#e9d5ff" }
] as const;

export const PALACE_TILE_ARTWORKS: readonly PalaceTileArtwork[] = [
  {
    id: "tile_star_compass",
    title: "Eight-Point Acoustic Compass Tile Mosaic",
    placement: "west_wall",
    motif: "star_compass",
    primaryHex: "#1e3a8a",
    secondaryHex: "#d97706",
    accentHex: "#f8fafc",
    description: "Glazed cobalt and gold geometric compass tiles charting directional echoes across every biome."
  },
  {
    id: "tile_botanical_lotus",
    title: "Sanctuary Botanical Lotus Door Relief",
    placement: "north_west_door",
    motif: "botanical_lotus",
    primaryHex: "#065f46",
    secondaryHex: "#fbbf24",
    accentHex: "#d1fae5",
    description: "Arched palace doorway framed by emerald ceramic lotus petals honoring the Garden and Grand Orchard."
  },
  {
    id: "tile_mountain_river",
    title: "Alpine Peak & River Ceramic Fresco",
    placement: "center_left_wall",
    motif: "mountain_river",
    primaryHex: "#0f766e",
    secondaryHex: "#e2e8f0",
    accentHex: "#38bdf8",
    description: "Layered hand-cut slate and turquoise tiles depicting mountain ridges and cool moose waterways."
  },
  {
    id: "tile_sunburst_medallion",
    title: "Sovereign Sunburst Medallion Wall",
    placement: "center_right_wall",
    motif: "sunburst_medallion",
    primaryHex: "#92400e",
    secondaryHex: "#f59e0b",
    accentHex: "#fef3c7",
    description: "Warm amber terracotta and gold sunburst mosaic illuminating the palace's acoustic corridor."
  },
  {
    id: "tile_prism_chevron",
    title: "Seven-Spectrum Prism Doorway",
    placement: "north_east_door",
    motif: "prism_chevron",
    primaryHex: "#581c87",
    secondaryHex: "#f472b6",
    accentHex: "#fde047",
    description: "Ceremonial doorway inlaid with triangular prismatic ceramic tiles echoing the 7-color runner paths."
  },
  {
    id: "tile_tatami_crane",
    title: "Upstairs Tatami Lantern & Quilt Tapestry",
    placement: "east_stair_wall",
    motif: "tatami_crane",
    primaryHex: "#7c2d12",
    secondaryHex: "#d4af37",
    accentHex: "#ecfccb",
    description: "Stairway gallery wall tiles guiding the 16 Emperor Jack Opossums toward the upstairs tatami room."
  }
] as const;

export const PALACE_HALL_CONFIG = {
  hallName: "The Grand Acoustic Palace Hall",
  ceilingHeightFeet: 20,
  floorPattern: "Checked Black & White Marble Tiles",
  runnerPathDescription: "Rugged woven 7-color rainbow runner paths adorned with arranged geometric triangles",
  rainbowColorCount: 7,
  jillOpossumCount: 24,
  jackEmperorOpossumCount: 16,
  totalOpossumCompanions: 40,
  upstairsDestination: "Upstairs Tatami Room (reached via the Grand Palace Stairway)",
  wallArtCount: PALACE_TILE_ARTWORKS.length
} as const;

/**
 * 24 Unique Bipedal Jill Opossums
 * Each stands or walks upright wearing a large, family-friendly gown/dress assembly with a crisp apron.
 */
export const PALACE_JILL_OPOSSUMS: readonly PalaceJillOpossum[] = [
  {
    id: "jill_01_celeste",
    number: 1,
    name: "Celeste",
    furColor: "Silver Mist",
    furHex: "#d4d4d8",
    earInnerHex: "#f9a8d4",
    gownName: "Sapphire Ballroom Assembly",
    gownPrimaryHex: "#1d4ed8",
    gownTrimHex: "#93c5fd",
    apronHex: "#ffffff",
    apronTrimHex: "#fbbf24",
    posture: "standing",
    sceneX: 88,
    sceneY: 575,
    scale: 1.0,
    roleNote: "Welcomes visitors beside the West Compass Tile Wall."
  },
  {
    id: "jill_02_marigold",
    number: 2,
    name: "Marigold",
    furColor: "Warm Cream",
    furHex: "#f5e6c8",
    earInnerHex: "#fda4af",
    gownName: "Amber Sunburst Gown",
    gownPrimaryHex: "#d97706",
    gownTrimHex: "#fde68a",
    apronHex: "#fffbeb",
    apronTrimHex: "#b45309",
    posture: "walking",
    sceneX: 158,
    sceneY: 642,
    scale: 1.06,
    roleNote: "Walks upright along the red-and-orange triangle runner."
  },
  {
    id: "jill_03_rosalind",
    number: 3,
    name: "Rosalind",
    furColor: "Pearl Gray",
    furHex: "#e4e4e7",
    earInnerHex: "#f472b6",
    gownName: "Crimson Velvet Gown",
    gownPrimaryHex: "#b91c1c",
    gownTrimHex: "#fca5a5",
    apronHex: "#fef2f2",
    apronTrimHex: "#eab308",
    posture: "standing",
    sceneX: 232,
    sceneY: 545,
    scale: 0.94,
    roleNote: "Stands beside the Botanical Lotus arched palace door."
  },
  {
    id: "jill_04_verbena",
    number: 4,
    name: "Verbena",
    furColor: "Cinnamon Buff",
    furHex: "#d6b08c",
    earInnerHex: "#fbcfe8",
    gownName: "Emerald Meadow Gown",
    gownPrimaryHex: "#15803d",
    gownTrimHex: "#86efac",
    apronHex: "#f0fdf4",
    apronTrimHex: "#ca8a04",
    posture: "walking",
    sceneX: 302,
    sceneY: 618,
    scale: 1.02,
    roleNote: "Strolls upright guiding acoustic listeners across the checkerboard floor."
  },
  {
    id: "jill_05_ophelia",
    number: 5,
    name: "Ophelia",
    furColor: "Dove Slate",
    furHex: "#a1a1aa",
    earInnerHex: "#f9a8d4",
    gownName: "Royal Lavender Gown",
    gownPrimaryHex: "#7e22ce",
    gownTrimHex: "#d8b4fe",
    apronHex: "#faf5ff",
    apronTrimHex: "#f59e0b",
    posture: "standing",
    sceneX: 368,
    sceneY: 530,
    scale: 0.92,
    roleNote: "Admires the Alpine Peak & River ceramic tile fresco."
  },
  {
    id: "jill_06_camellia",
    number: 6,
    name: "Camellia",
    furColor: "Snow Ivory",
    furHex: "#fafafa",
    earInnerHex: "#f472b6",
    gownName: "Rose Blossom Gown",
    gownPrimaryHex: "#be185d",
    gownTrimHex: "#f9a8d4",
    apronHex: "#fff1f2",
    apronTrimHex: "#fbbf24",
    posture: "walking",
    sceneX: 438,
    sceneY: 688,
    scale: 1.1,
    roleNote: "Steps upright along the yellow triangular path segment."
  },
  {
    id: "jill_07_coraline",
    number: 7,
    name: "Coraline",
    furColor: "Honey Apricot",
    furHex: "#e8c49a",
    earInnerHex: "#fda4af",
    gownName: "Teal Lagoon Gown",
    gownPrimaryHex: "#0f766e",
    gownTrimHex: "#5eead4",
    apronHex: "#f0fdfa",
    apronTrimHex: "#eab308",
    posture: "standing",
    sceneX: 505,
    sceneY: 560,
    scale: 0.96,
    roleNote: "Maintains the palace's acoustic silence near the center gallery."
  },
  {
    id: "jill_08_mirabelle",
    number: 8,
    name: "Mirabelle",
    furColor: "Ash Pewter",
    furHex: "#9ca3af",
    earInnerHex: "#fbcfe8",
    gownName: "Sunflower Gold Gown",
    gownPrimaryHex: "#ca8a04",
    gownTrimHex: "#fef08a",
    apronHex: "#fefce8",
    apronTrimHex: "#92400e",
    posture: "walking",
    sceneX: 572,
    sceneY: 636,
    scale: 1.04,
    roleNote: "Walks upright across the emerald green triangle path."
  },
  {
    id: "jill_09_seraphina",
    number: 9,
    name: "Seraphina",
    furColor: "Champagne Blonde",
    furHex: "#efe0c4",
    earInnerHex: "#f9a8d4",
    gownName: "Cobalt Starlight Gown",
    gownPrimaryHex: "#1e40af",
    gownTrimHex: "#bfdbfe",
    apronHex: "#eff6ff",
    apronTrimHex: "#f59e0b",
    posture: "standing",
    sceneX: 642,
    sceneY: 528,
    scale: 0.92,
    roleNote: "Stands beneath the central chandelier beneath the 20-foot vault."
  },
  {
    id: "jill_10_dahlia",
    number: 10,
    name: "Dahlia",
    furColor: "Cocoa Sable",
    furHex: "#8c6d56",
    earInnerHex: "#fda4af",
    gownName: "Coral Peony Gown",
    gownPrimaryHex: "#c2410c",
    gownTrimHex: "#fdba74",
    apronHex: "#fff7ed",
    apronTrimHex: "#eab308",
    posture: "walking",
    sceneX: 708,
    sceneY: 704,
    scale: 1.12,
    roleNote: "Walks upright along the foreground black-and-white tiles."
  },
  {
    id: "jill_11_hyacinth",
    number: 11,
    name: "Hyacinth",
    furColor: "Frost Silver",
    furHex: "#cbd5e1",
    earInnerHex: "#f472b6",
    gownName: "Indigo Evening Gown",
    gownPrimaryHex: "#3730a3",
    gownTrimHex: "#a5b4fc",
    apronHex: "#eef2ff",
    apronTrimHex: "#fbbf24",
    posture: "standing",
    sceneX: 774,
    sceneY: 572,
    scale: 0.98,
    roleNote: "Guards the Sovereign Sunburst Medallion wall mosaic."
  },
  {
    id: "jill_12_linnea",
    number: 12,
    name: "Linnea",
    furColor: "Caramel Fawn",
    furHex: "#c69c72",
    earInnerHex: "#fbcfe8",
    gownName: "Forest Pine Gown",
    gownPrimaryHex: "#166534",
    gownTrimHex: "#bbf7d0",
    apronHex: "#f0fdf4",
    apronTrimHex: "#d97706",
    posture: "walking",
    sceneX: 840,
    sceneY: 646,
    scale: 1.05,
    roleNote: "Walks upright near the blue and indigo triangular runner intersection."
  },
  {
    id: "jill_13_evangeline",
    number: 13,
    name: "Evangeline",
    furColor: "Moonlight White",
    furHex: "#f4f4f5",
    earInnerHex: "#f9a8d4",
    gownName: "Burgundy Regal Gown",
    gownPrimaryHex: "#881337",
    gownTrimHex: "#fda4af",
    apronHex: "#fff1f2",
    apronTrimHex: "#f59e0b",
    posture: "standing",
    sceneX: 904,
    sceneY: 538,
    scale: 0.93,
    roleNote: "Frames the Seven-Spectrum Prism palace doorway."
  },
  {
    id: "jill_14_magnolia",
    number: 14,
    name: "Magnolia",
    furColor: "Smoky Charcoal",
    furHex: "#71717a",
    earInnerHex: "#f472b6",
    gownName: "Turquoise Sky Gown",
    gownPrimaryHex: "#0369a1",
    gownTrimHex: "#7dd3fc",
    apronHex: "#f0f9ff",
    apronTrimHex: "#fbbf24",
    posture: "walking",
    sceneX: 966,
    sceneY: 696,
    scale: 1.1,
    roleNote: "Walks upright inspecting the violet triangular woven runner."
  },
  {
    id: "jill_15_azalea",
    number: 15,
    name: "Azalea",
    furColor: "Bisque Rose",
    furHex: "#e6cfc3",
    earInnerHex: "#fb7185",
    gownName: "Orchid Plum Gown",
    gownPrimaryHex: "#86198f",
    gownTrimHex: "#f0abfc",
    apronHex: "#fdf4ff",
    apronTrimHex: "#eab308",
    posture: "standing",
    sceneX: 122,
    sceneY: 742,
    scale: 1.14,
    roleNote: "Stands in the west foreground checking arena surface tiles."
  },
  {
    id: "jill_16_wisteria",
    number: 16,
    name: "Wisteria",
    furColor: "Misty Lilac-Gray",
    furHex: "#c4b5c9",
    earInnerHex: "#f9a8d4",
    gownName: "Periwinkle Satin Gown",
    gownPrimaryHex: "#4338ca",
    gownTrimHex: "#c7d2fe",
    apronHex: "#eef2ff",
    apronTrimHex: "#f59e0b",
    posture: "walking",
    sceneX: 256,
    sceneY: 760,
    scale: 1.15,
    roleNote: "Walks upright across the rainbow triangle border."
  },
  {
    id: "jill_17_clementine",
    number: 17,
    name: "Clementine",
    furColor: "Golden Ochre",
    furHex: "#dbb27b",
    earInnerHex: "#fda4af",
    gownName: "Tangerine Orchard Gown",
    gownPrimaryHex: "#ea580c",
    gownTrimHex: "#fed7aa",
    apronHex: "#fff7ed",
    apronTrimHex: "#15803d",
    posture: "standing",
    sceneX: 386,
    sceneY: 748,
    scale: 1.14,
    roleNote: "Stands gracefully honoring the Grand Orchard acoustic rooms."
  },
  {
    id: "jill_18_rosemary",
    number: 18,
    name: "Rosemary",
    furColor: "Pebble Taupe",
    furHex: "#a8a29e",
    earInnerHex: "#fbcfe8",
    gownName: "Sage Botanical Gown",
    gownPrimaryHex: "#3f6212",
    gownTrimHex: "#bef264",
    apronHex: "#f7fee7",
    apronTrimHex: "#ca8a04",
    posture: "walking",
    sceneX: 526,
    sceneY: 764,
    scale: 1.15,
    roleNote: "Walks upright beside the central black-and-white marble inlay."
  },
  {
    id: "jill_19_beatrice",
    number: 19,
    name: "Beatrice",
    furColor: "Alabaster Cream",
    furHex: "#f3efe6",
    earInnerHex: "#f9a8d4",
    gownName: "Cerulean Pavilion Gown",
    gownPrimaryHex: "#0284c7",
    gownTrimHex: "#bae6fd",
    apronHex: "#f0f9ff",
    apronTrimHex: "#eab308",
    posture: "standing",
    sceneX: 654,
    sceneY: 742,
    scale: 1.13,
    roleNote: "Stands attentively near the center acoustic compass axis."
  },
  {
    id: "jill_20_lavinia",
    number: 20,
    name: "Lavinia",
    furColor: "Chestnut Brown",
    furHex: "#7c5a46",
    earInnerHex: "#fda4af",
    gownName: "Ruby Garland Gown",
    gownPrimaryHex: "#9f1239",
    gownTrimHex: "#fecdd3",
    apronHex: "#fff1f2",
    apronTrimHex: "#fbbf24",
    posture: "walking",
    sceneX: 790,
    sceneY: 768,
    scale: 1.16,
    roleNote: "Walks upright preparing fresh linen ribbons for the tatami room."
  },
  {
    id: "jill_21_cordelia",
    number: 21,
    name: "Cordelia",
    furColor: "Silver Birch",
    furHex: "#d6d3d1",
    earInnerHex: "#f472b6",
    gownName: "Jade Imperial Gown",
    gownPrimaryHex: "#047857",
    gownTrimHex: "#6ee7b7",
    apronHex: "#ecfdf5",
    apronTrimHex: "#f59e0b",
    posture: "standing",
    sceneX: 912,
    sceneY: 752,
    scale: 1.14,
    roleNote: "Cheers on the Emperor Jack Opossums ascending the grand stairway."
  },
  {
    id: "jill_22_aurelia",
    number: 22,
    name: "Aurelia",
    furColor: "Warm Sand",
    furHex: "#dec59d",
    earInnerHex: "#fbcfe8",
    gownName: "Marigold Brocade Gown",
    gownPrimaryHex: "#b45309",
    gownTrimHex: "#fcd34d",
    apronHex: "#fffbeb",
    apronTrimHex: "#78350f",
    posture: "walking",
    sceneX: 1020,
    sceneY: 626,
    scale: 1.02,
    roleNote: "Walks upright near the foot of the grand stairway."
  },
  {
    id: "jill_23_sylvia",
    number: 23,
    name: "Sylvia",
    furColor: "Obsidian Frost",
    furHex: "#52525b",
    earInnerHex: "#f9a8d4",
    gownName: "Amethyst Velvet Gown",
    gownPrimaryHex: "#6b21a8",
    gownTrimHex: "#e9d5ff",
    apronHex: "#faf5ff",
    apronTrimHex: "#eab308",
    posture: "standing",
    sceneX: 1042,
    sceneY: 764,
    scale: 1.14,
    roleNote: "Holds the acoustic lantern at the base of the stairway balustrade."
  },
  {
    id: "jill_24_genevieve",
    number: 24,
    name: "Genevieve",
    furColor: "Ivory Pearl",
    furHex: "#e7e5e4",
    earInnerHex: "#fda4af",
    gownName: "Rosewood Heritage Gown",
    gownPrimaryHex: "#9d174d",
    gownTrimHex: "#fbcfe8",
    apronHex: "#fdf2f8",
    apronTrimHex: "#fbbf24",
    posture: "standing",
    sceneX: 1120,
    sceneY: 726,
    scale: 1.08,
    roleNote: "Coordinates the quilt procession from the lower palace landing."
  }
] as const;

/**
 * 16 Unique Bipedal Jack Opossums in Imperial Emperor Attire
 * Each stands or walks upright carrying a folded quilt up the Grand Palace Stairway
 * toward the warm illuminated Upstairs Tatami Room.
 */
export const PALACE_JACK_EMPEROR_OPOSSUMS: readonly PalaceJackEmperorOpossum[] = [
  {
    id: "jack_01_augustus",
    number: 1,
    name: "Emperor Augustus",
    furColor: "Silver Ash",
    furHex: "#cbd5e1",
    earInnerHex: "#f9a8d4",
    emperorRobeName: "Imperial Crimson & Gold Dragon Robe",
    robePrimaryHex: "#991b1b",
    robeTrimHex: "#fbbf24",
    crownHex: "#facc15",
    sashHex: "#1e3a8a",
    quiltName: "Ruby Starlight Quilt",
    quiltPrimaryHex: "#dc2626",
    quiltPatternHex: "#fef08a",
    posture: "carrying_landing",
    stairStep: 16,
    sceneX: 1368,
    sceneY: 222,
    scale: 0.72
  },
  {
    id: "jack_02_leopold",
    number: 2,
    name: "Emperor Leopold",
    furColor: "Warm Chestnut",
    furHex: "#8d6a53",
    earInnerHex: "#fda4af",
    emperorRobeName: "Sovereign Cobalt Silk Robe",
    robePrimaryHex: "#1e3a8a",
    robeTrimHex: "#fcd34d",
    crownHex: "#fbbf24",
    sashHex: "#dc2626",
    quiltName: "Saffron Patchwork Quilt",
    quiltPrimaryHex: "#eab308",
    quiltPatternHex: "#1d4ed8",
    posture: "carrying_landing",
    stairStep: 15,
    sceneX: 1326,
    sceneY: 246,
    scale: 0.74
  },
  {
    id: "jack_03_constantine",
    number: 3,
    name: "Emperor Constantine",
    furColor: "Snow Pearl",
    furHex: "#f4f4f5",
    earInnerHex: "#f472b6",
    emperorRobeName: "Byzantine Tyrian Purple Robe",
    robePrimaryHex: "#581c87",
    robeTrimHex: "#facc15",
    crownHex: "#fde047",
    sashHex: "#0f766e",
    quiltName: "Emerald Lattice Quilt",
    quiltPrimaryHex: "#16a34a",
    quiltPatternHex: "#fef3c7",
    posture: "ascending",
    stairStep: 14,
    sceneX: 1296,
    sceneY: 278,
    scale: 0.76
  },
  {
    id: "jack_04_maximilian",
    number: 4,
    name: "Emperor Maximilian",
    furColor: "Smoky Graphite",
    furHex: "#64748b",
    earInnerHex: "#fbcfe8",
    emperorRobeName: "Imperial Jade & Gold Robe",
    robePrimaryHex: "#065f46",
    robeTrimHex: "#fbbf24",
    crownHex: "#f59e0b",
    sashHex: "#b91c1c",
    quiltName: "Cobalt Wave Quilt",
    quiltPrimaryHex: "#2563eb",
    quiltPatternHex: "#e0f2fe",
    posture: "ascending",
    stairStep: 13,
    sceneX: 1272,
    sceneY: 312,
    scale: 0.78
  },
  {
    id: "jack_05_frederick",
    number: 5,
    name: "Emperor Frederick",
    furColor: "Honey Caramel",
    furHex: "#d4a373",
    earInnerHex: "#fda4af",
    emperorRobeName: "Sovereign Amber Brocade Robe",
    robePrimaryHex: "#92400e",
    robeTrimHex: "#fef08a",
    crownHex: "#fbbf24",
    sashHex: "#1e40af",
    quiltName: "Indigo Blossom Quilt",
    quiltPrimaryHex: "#4f46e5",
    quiltPatternHex: "#fde68a",
    posture: "ascending",
    stairStep: 12,
    sceneX: 1250,
    sceneY: 346,
    scale: 0.8
  },
  {
    id: "jack_06_hadrian",
    number: 6,
    name: "Emperor Hadrian",
    furColor: "Misty Dove",
    furHex: "#a1a1aa",
    earInnerHex: "#f9a8d4",
    emperorRobeName: "Midnight Obsidian & Gold Robe",
    robePrimaryHex: "#18181b",
    robeTrimHex: "#facc15",
    crownHex: "#fde047",
    sashHex: "#9333ea",
    quiltName: "Tangerine Sun Quilt",
    quiltPrimaryHex: "#ea580c",
    quiltPatternHex: "#ffedd5",
    posture: "ascending",
    stairStep: 11,
    sceneX: 1230,
    sceneY: 380,
    scale: 0.82
  },
  {
    id: "jack_07_valerian",
    number: 7,
    name: "Emperor Valerian",
    furColor: "Bisque Cream",
    furHex: "#efe2ce",
    earInnerHex: "#f472b6",
    emperorRobeName: "Burgundy Imperial Mantle",
    robePrimaryHex: "#881337",
    robeTrimHex: "#fcd34d",
    crownHex: "#fbbf24",
    sashHex: "#047857",
    quiltName: "Violet Prism Quilt",
    quiltPrimaryHex: "#9333ea",
    quiltPatternHex: "#f3e8ff",
    posture: "ascending",
    stairStep: 10,
    sceneX: 1212,
    sceneY: 414,
    scale: 0.84
  },
  {
    id: "jack_08_aurelian",
    number: 8,
    name: "Emperor Aurelian",
    furColor: "Copper Cinnamon",
    furHex: "#b07d62",
    earInnerHex: "#fda4af",
    emperorRobeName: "Teal Palace Dynasty Robe",
    robePrimaryHex: "#115e59",
    robeTrimHex: "#fbbf24",
    crownHex: "#facc15",
    sashHex: "#ea580c",
    quiltName: "Scarlet Diamond Quilt",
    quiltPrimaryHex: "#ef4444",
    quiltPatternHex: "#fef9c3",
    posture: "ascending",
    stairStep: 9,
    sceneX: 1196,
    sceneY: 448,
    scale: 0.86
  },
  {
    id: "jack_09_octavian",
    number: 9,
    name: "Emperor Octavian",
    furColor: "Frost Slate",
    furHex: "#94a3b8",
    earInnerHex: "#fbcfe8",
    emperorRobeName: "Indigo Celestial Emperor Robe",
    robePrimaryHex: "#312e81",
    robeTrimHex: "#fde047",
    crownHex: "#fbbf24",
    sashHex: "#e11d48",
    quiltName: "Meadow Moss Quilt",
    quiltPrimaryHex: "#22c55e",
    quiltPatternHex: "#dcfce7",
    posture: "ascending",
    stairStep: 8,
    sceneX: 1180,
    sceneY: 482,
    scale: 0.88
  },
  {
    id: "jack_10_justinian",
    number: 10,
    name: "Emperor Justinian",
    furColor: "Alabaster Mist",
    furHex: "#e5e7eb",
    earInnerHex: "#f9a8d4",
    emperorRobeName: "Golden Sun Dynasty Robe",
    robePrimaryHex: "#a16207",
    robeTrimHex: "#fef9c3",
    crownHex: "#facc15",
    sashHex: "#1d4ed8",
    quiltName: "Ocean Sapphire Quilt",
    quiltPrimaryHex: "#0284c7",
    quiltPatternHex: "#bae6fd",
    posture: "ascending",
    stairStep: 7,
    sceneX: 1166,
    sceneY: 516,
    scale: 0.9
  },
  {
    id: "jack_11_theodosius",
    number: 11,
    name: "Emperor Theodosius",
    furColor: "Dark Espresso",
    furHex: "#5c473b",
    earInnerHex: "#fda4af",
    emperorRobeName: "Royal Emerald Court Robe",
    robePrimaryHex: "#14532d",
    robeTrimHex: "#fbbf24",
    crownHex: "#f59e0b",
    sashHex: "#db2777",
    quiltName: "Apricot Chevron Quilt",
    quiltPrimaryHex: "#f97316",
    quiltPatternHex: "#fff7ed",
    posture: "ascending",
    stairStep: 6,
    sceneX: 1154,
    sceneY: 550,
    scale: 0.92
  },
  {
    id: "jack_12_claudius",
    number: 12,
    name: "Emperor Claudius",
    furColor: "Warm Taupe",
    furHex: "#b8a99a",
    earInnerHex: "#f472b6",
    emperorRobeName: "Scarlet Ceremonial Robe",
    robePrimaryHex: "#b91c1c",
    robeTrimHex: "#fde68a",
    crownHex: "#facc15",
    sashHex: "#4338ca",
    quiltName: "Amethyst Floral Quilt",
    quiltPrimaryHex: "#7e22ce",
    quiltPatternHex: "#f5d0fe",
    posture: "ascending",
    stairStep: 5,
    sceneX: 1144,
    sceneY: 584,
    scale: 0.94
  },
  {
    id: "jack_13_marcus",
    number: 13,
    name: "Emperor Marcus",
    furColor: "Pewter Gray",
    furHex: "#78716c",
    earInnerHex: "#fbcfe8",
    emperorRobeName: "Deep Sapphire Scholar Robe",
    robePrimaryHex: "#1d4ed8",
    robeTrimHex: "#fbbf24",
    crownHex: "#fde047",
    sashHex: "#15803d",
    quiltName: "Gold Honeycomb Quilt",
    quiltPrimaryHex: "#d97706",
    quiltPatternHex: "#fef3c7",
    posture: "ascending",
    stairStep: 4,
    sceneX: 1136,
    sceneY: 618,
    scale: 0.96
  },
  {
    id: "jack_14_trajan",
    number: 14,
    name: "Emperor Trajan",
    furColor: "Golden Sand",
    furHex: "#d8be92",
    earInnerHex: "#f9a8d4",
    emperorRobeName: "Plum Imperial Brocade Robe",
    robePrimaryHex: "#701a75",
    robeTrimHex: "#fcd34d",
    crownHex: "#fbbf24",
    sashHex: "#0284c7",
    quiltName: "Rosewood Mosaic Quilt",
    quiltPrimaryHex: "#be123c",
    quiltPatternHex: "#ffe4e6",
    posture: "ascending",
    stairStep: 3,
    sceneX: 1132,
    sceneY: 652,
    scale: 0.98
  },
  {
    id: "jack_15_antoninus",
    number: 15,
    name: "Emperor Antoninus",
    furColor: "Silver Quartz",
    furHex: "#d4d4d8",
    earInnerHex: "#fda4af",
    emperorRobeName: "Azure Royal Sovereign Robe",
    robePrimaryHex: "#0369a1",
    robeTrimHex: "#facc15",
    crownHex: "#fde047",
    sashHex: "#b45309",
    quiltName: "Jade Tatami Border Quilt",
    quiltPrimaryHex: "#059669",
    quiltPatternHex: "#d1fae5",
    posture: "ascending",
    stairStep: 2,
    sceneX: 1152,
    sceneY: 690,
    scale: 1.0
  },
  {
    id: "jack_16_solomon",
    number: 16,
    name: "Emperor Solomon",
    furColor: "Charcoal Velvet",
    furHex: "#44403c",
    earInnerHex: "#f472b6",
    emperorRobeName: "Grand Rainbow-Trimmed Emperor Robe",
    robePrimaryHex: "#4c1d95",
    robeTrimHex: "#fbbf24",
    crownHex: "#facc15",
    sashHex: "#dc2626",
    quiltName: "Seven-Color Prism Tatami Quilt",
    quiltPrimaryHex: "#2563eb",
    quiltPatternHex: "#fde047",
    posture: "ascending",
    stairStep: 1,
    sceneX: 1196,
    sceneY: 734,
    scale: 1.04
  }
] as const;
