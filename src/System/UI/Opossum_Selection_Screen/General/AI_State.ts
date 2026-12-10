/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState, useEffect } from "react";
import { GeminiSystem, GeminiSafety, DEFAULT_GEMINI_MODEL, ThinkingLevel } from "../../../AI/External/Gemini";

export type OpossumSex = "Jill" | "Jack";
export type OpossumTab = "PUBLIC_DOMAIN" | "CRAFTED_INSPIRED" | "NATURE_INSPIRED";

export interface AIOpossum {
  id: string;
  name: string;
  sex: OpossumSex;
  isPaid: boolean;
  isPrototype?: boolean;
  size: number;
  color: string;
  colorHex?: string;
  furType: "Furry" | "Smooth";
  faceType: "Furry" | "Non-Furry";
  accessories: string[];
  skinTone: "Light" | "Dark";
  earColor: string;
  earColorHex?: string;
  tailColor: string;
  tailColorHex?: string;
  noseColor: string;
  noseColorHex?: string;
  eyeColor: string;
  eyeColorHex?: string;
  innerEarColor: string;
  innerEarColorHex?: string;
  pattern?: string;
  rides: number;
  description: string;
  vocalSource: "Local Synthesizer" | "Cloud Network Synthesis";

  // Computed or AI-synthesized biometric dimensions (in inches)
  bodyWidthInches?: number;
  bodyLengthInches?: number;
  headWidthInches?: number;
  headHeightInches?: number;
  shoulderHeightInches?: number;

  // Custom presets for Free/Paid Jacks & Jills
  neckRibbonColor?: string;
  sizeCategory?: "Small" | "Medium" | "Large" | "Extra-Large";
  earSize?: "Small" | "Medium" | "Large";
  furryFacePercent?: number; // 0% to 100%
  eyebrows?: string;
  snoutLength?: "Standard" | "Long" | "Short";
  hasJewellery?: boolean;
  animationStyle?: "Standard Opossum" | "Dynamic Scurry";
}

const STORAGE_KEY = "OPOSSUM_AI_GENERATED_CATALOG";

const LEGACY_HARDCODED_PROTOTYPE_IDS = new Set([
  "proto-jill-luna",
  "proto-jack-buster",
  "proto-jill-hazel",
  "proto-jack-jasper"
]);

const DESCRIPTIVE_HEX_MAP: Record<string, string> = {
  "soft silver": "#c9d1d9",
  "silver": "#c0c5ce",
  "natural gray": "#8c939e",
  "natural grey": "#8c939e",
  "light gray": "#b8bfc9",
  "light grey": "#b8bfc9",
  "dark gray": "#525866",
  "dark grey": "#525866",
  "slate charcoal": "#475569",
  "charcoal": "#364152",
  "pearl white": "#f4f1ea",
  "snow white": "#f8fafc",
  "ivory": "#f5f0e1",
  "cream": "#f3e5ab",
  "champagne": "#ead2ac",
  "sable": "#5c4033",
  "chestnut": "#7f462c",
  "tawny": "#b87333",
  "cinnamon": "#a65e2e",
  "cocoa": "#6e473b",
  "fawn": "#d2a679",
  "ochre": "#cc7722",
  "amber": "#d97706",
  "golden amber": "#f59e0b",
  "marigold": "#eab308",
  "bronze": "#a97142",
  "copper": "#b86b3d",
  "deep blue": "#2563eb",
  "sky blue": "#38bdf8",
  "cobalt": "#1d4ed8",
  "midnight blue": "#1e3a8a",
  "indigo": "#4338ca",
  "natural green": "#16a34a",
  "moss green": "#4d7c0f",
  "forest green": "#166534",
  "emerald": "#10b981",
  "teal": "#0d9488",
  "lavender": "#a78bfa",
  "amethyst": "#9333ea",
  "violet": "#7c3aed",
  "light pink": "#f9a8d4",
  "soft pink": "#f472b6",
  "blush pink": "#fda4af",
  "pink": "#f472b6",
  "rose": "#e11d48",
  "coral": "#fb7185",
  "peach": "#fdba74",
  "hazel": "#8b6914",
  "obsidian": "#18181b",
  "onyx": "#27272a",
  "black": "#1f2937",
  "white": "#f8fafc",
  "brown": "#78350f",
  "red": "#dc2626",
  "blue": "#3b82f6",
  "green": "#22c55e",
  "purple": "#9333ea",
  "gold": "#eab308",
  "orange": "#f97316",
  "yellow": "#facc15"
};

function hslToHex(h: number, s: number, l: number): string {
  const sNorm = Math.max(0, Math.min(100, s)) / 100;
  const lNorm = Math.max(0, Math.min(100, l)) / 100;
  const a = sNorm * Math.min(lNorm, 1 - lNorm);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = lNorm - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/**
 * Resolves any CSS color, hex code, or natural descriptive palette string into a guaranteed valid CSS/Canvas hex color.
 */
export function resolveOpossumColorHex(colorInput?: string, explicitHex?: string): string {
  if (explicitHex && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(explicitHex.trim())) {
    return explicitHex.trim();
  }
  const raw = (colorInput || "").trim();
  if (!raw) return "#9ca3af";
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(raw)) {
    return raw;
  }
  const lower = raw.toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  if (DESCRIPTIVE_HEX_MAP[lower]) {
    return DESCRIPTIVE_HEX_MAP[lower];
  }
  for (const [key, hex] of Object.entries(DESCRIPTIVE_HEX_MAP)) {
    if (lower.includes(key)) {
      return hex;
    }
  }
  // Deterministic spectral hash fallback so unseen color phrases produce a vivid non-black chromatic hue
  let hash = 2166136261;
  for (let i = 0; i < lower.length; i += 1) {
    hash ^= lower.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hue = Math.abs(hash) % 360;
  const sat = 38 + (Math.abs(hash >> 8) % 35);
  const lit = 48 + (Math.abs(hash >> 16) % 24);
  return hslToHex(hue, sat, lit);
}

function deriveBiometricsFromScale(scale: number, snout: "Standard" | "Long" | "Short", aspectOffset = 1) {
  const safeScale = Math.max(0.6, Math.min(1.4, scale));
  const snoutFactor = snout === "Long" ? 1.12 : snout === "Short" ? 0.88 : 1.0;
  return {
    bodyWidthInches: Number((40.5 * safeScale * aspectOffset).toFixed(1)),
    bodyLengthInches: Number((92.0 * safeScale * (2 - aspectOffset * 0.96)).toFixed(1)),
    headWidthInches: Number((39.5 * safeScale).toFixed(1)),
    headHeightInches: Number((41.5 * safeScale * snoutFactor).toFixed(1)),
    shoulderHeightInches: Number((68.5 * safeScale).toFixed(1))
  };
}

/**
 * Generates 4 completely non-hardcoded prototype opossums (2 Jills, 2 Jacks) using Mulberry32 procedural math.
 */
export function synthesizeProceduralPrototypes(seedBase: number = Date.now()): AIOpossum[] {
  let prngA = (Math.floor(seedBase) ^ 0x9e3779b9) | 0;
  const prng = () => {
    prngA = (prngA + 0x6d2b79f5) | 0;
    let t = Math.imul(prngA ^ (prngA >>> 15), 1 | prngA);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = <T,>(arr: T[]): T => arr[Math.floor(prng() * arr.length)];

  const jillPrefixes = ["Aurelia", "Velvet", "Saffron", "Bramble", "Willow", "Clover", "Zinnia", "Sorrel", "Briar", "Lyric"];
  const jackPrefixes = ["Cedric", "Rowan", "Kestrel", "Bram", "Thistle", "Oakhaven", "Alder", "Flint", "Soren", "Linden"];
  const ecologicalEpithets = ["Glade", "Crest", "Hollow", "Mist", "Brook", "Meadow", "Vale", "Fern", "Tide", "Spruce"];
  const eyePalettes = [
    { name: "Cobalt", hex: "#2563eb" },
    { name: "Emerald", hex: "#10b981" },
    { name: "Golden Amber", hex: "#f59e0b" },
    { name: "Violet", hex: "#7c3aed" },
    { name: "Hazel", hex: "#8b6914" },
    { name: "Copper", hex: "#b86b3d" }
  ];
  const jillAccessoriesPool = ["Botanical Laurel Clip", "Woven Reed Bracelet", "Starlight Medallion", "Moonstone Brooch", "Clover Anklet"];

  const usedNames = new Set<string>();

  return ([0, 1, 2, 3] as const).map((idx) => {
    const sex: OpossumSex = idx % 2 === 0 ? "Jill" : "Jack";
    let name = "";
    for (let attempt = 0; attempt < 12; attempt += 1) {
      const candidate = `${pick(sex === "Jill" ? jillPrefixes : jackPrefixes)} ${pick(ecologicalEpithets)}`;
      if (!usedNames.has(candidate)) {
        name = candidate;
        break;
      }
    }
    if (!name) name = `${sex === "Jill" ? "Aster" : "Juniper"} Specimen ${idx + 1}`;
    usedNames.add(name);

    const scale = Number((0.86 + prng() * 0.36).toFixed(2));
    const sizeCategory: AIOpossum["sizeCategory"] =
      scale < 0.92 ? "Small" : scale < 1.08 ? "Medium" : scale < 1.22 ? "Large" : "Extra-Large";
    const snoutLength: AIOpossum["snoutLength"] = pick(["Standard", "Long", "Short"]);
    const eye = pick(eyePalettes);

    // Compute distinct organic coat color in HSL space + natural descriptive label
    const coatHue = Math.round(prng() * 360);
    const coatSat = Math.round(12 + prng() * 38);
    const coatLit = sex === "Jill" ? Math.round(58 + prng() * 24) : Math.round(32 + prng() * 28);
    const colorHex = hslToHex(coatHue, coatSat, coatLit);
    const earHex = sex === "Jill"
      ? hslToHex((coatHue + 330) % 360, 42, 74)
      : hslToHex(coatHue, 16, 26);
    const innerEarHex = hslToHex(342, 65, 76);
    const noseHex = hslToHex(348, 72, 72);
    const tailHex = hslToHex(345, 48, 72);

    const coatLabel = coatSat < 18
      ? (coatLit > 65 ? "Pearl Mist" : coatLit > 48 ? "Soft Silver" : "Slate Ash")
      : (coatHue < 50 ? "Warm Chestnut" : coatHue < 160 ? "Moss Tint" : coatHue < 250 ? "Twilight Mist" : "Heather Bloom");

    const furryFacePercent = Math.round(55 + prng() * 45);
    const skinTone: "Light" | "Dark" = coatLit > 52 ? "Light" : "Dark";
    const vocalSource: AIOpossum["vocalSource"] = prng() > 0.25 ? "Cloud Network Synthesis" : "Local Synthesizer";
    const hasJillAccessory = sex === "Jill" && prng() > 0.35;
    const accessories = hasJillAccessory ? [pick(jillAccessoriesPool)] : [];
    const biometrics = deriveBiometricsFromScale(scale, snoutLength, 0.94 + prng() * 0.12);

    return {
      id: `proto-${sex.toLowerCase()}-${Math.floor(seedBase % 100000)}-${idx + 1}`,
      name,
      sex,
      isPaid: false,
      isPrototype: true,
      size: scale,
      sizeCategory,
      color: coatLabel,
      colorHex,
      furType: prng() > 0.15 ? "Furry" : "Smooth",
      faceType: furryFacePercent >= 40 ? "Furry" : "Non-Furry",
      accessories,
      skinTone,
      earColor: sex === "Jill" ? "Blush Pink" : "Charcoal",
      earColorHex: earHex,
      tailColor: "Rose Pink",
      tailColorHex: tailHex,
      noseColor: "Soft Pink",
      noseColorHex: noseHex,
      eyeColor: eye.name,
      eyeColorHex: eye.hex,
      innerEarColor: "Blush Pink",
      innerEarColorHex: innerEarHex,
      rides: 0,
      description: `A mathematically synthesized ${sex} prototype featuring a ${coatLabel.toLowerCase()} coat, ${eye.name.toLowerCase()} eyes, and ${vocalSource.toLowerCase()} acoustics.`,
      vocalSource,
      neckRibbonColor: sex === "Jack" ? "Multi-colored" : "None",
      earSize: pick(["Small", "Medium", "Large"]),
      furryFacePercent,
      eyebrows: sex === "Jack" ? pick(["Standard", "Bushy"]) : pick(["None", "Standard"]),
      snoutLength,
      hasJewellery: hasJillAccessory,
      animationStyle: prng() > 0.5 ? "Dynamic Scurry" : "Standard Opossum",
      ...biometrics
    };
  });
}

function hydrateOpossumCatalog(rawList: any[]): AIOpossum[] {
  return rawList.map((rawOp, idx) => {
    const scale = typeof rawOp.size === "number" ? rawOp.size : 1.0;
    const snout: "Standard" | "Long" | "Short" = rawOp.snoutLength || "Standard";
    const fallbackBio = deriveBiometricsFromScale(scale, snout, 1.0);
    return {
      ...rawOp,
      id: String(rawOp.id || `op-${Date.now()}-${idx}`),
      colorHex: resolveOpossumColorHex(rawOp.color, rawOp.colorHex),
      earColorHex: resolveOpossumColorHex(rawOp.earColor, rawOp.earColorHex),
      innerEarColorHex: resolveOpossumColorHex(rawOp.innerEarColor, rawOp.innerEarColorHex),
      tailColorHex: resolveOpossumColorHex(rawOp.tailColor, rawOp.tailColorHex),
      noseColorHex: resolveOpossumColorHex(rawOp.noseColor, rawOp.noseColorHex),
      eyeColorHex: resolveOpossumColorHex(rawOp.eyeColor, rawOp.eyeColorHex),
      bodyWidthInches: typeof rawOp.bodyWidthInches === "number" ? rawOp.bodyWidthInches : fallbackBio.bodyWidthInches,
      bodyLengthInches: typeof rawOp.bodyLengthInches === "number" ? rawOp.bodyLengthInches : fallbackBio.bodyLengthInches,
      headWidthInches: typeof rawOp.headWidthInches === "number" ? rawOp.headWidthInches : fallbackBio.headWidthInches,
      headHeightInches: typeof rawOp.headHeightInches === "number" ? rawOp.headHeightInches : fallbackBio.headHeightInches,
      shoulderHeightInches: typeof rawOp.shoulderHeightInches === "number" ? rawOp.shoulderHeightInches : fallbackBio.shoulderHeightInches
    };
  });
}

const CATALOG_SYNC_EVENT = "OPOSSUM_AI_CATALOG_SYNC";
let moduleAutoSynthesizedPrototypes = false;

/**
 * Global AI State for Opossum Generation
 */
export const useOpossumAIState = () => {
  const [activeAITab, setActiveAITab] = useState<OpossumTab>("PUBLIC_DOMAIN");
  const [smartNarrative, setSmartNarrative] = useState("");
  const [quota, setQuota] = useState(100);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOpossums, setGeneratedOpossums] = useState<AIOpossum[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Purge any legacy hardcoded static prototype IDs from prior turns automatically
          const withoutLegacyClones = parsed.filter(
            (op: any) => !LEGACY_HARDCODED_PROTOTYPE_IDS.has(op?.id)
          );
          if (withoutLegacyClones.length > 0) {
            return hydrateOpossumCatalog(withoutLegacyClones);
          }
        }
      }
    } catch (e) {
      console.warn("Could not parse saved AI opossum catalog:", e);
    }
    return synthesizeProceduralPrototypes(Date.now());
  });
  const [hasAnyKey, setHasAnyKey] = useState(false);
  const [hasPaidKey, setHasPaidKey] = useState(false);
  const [showNetworkFeed, setShowNetworkFeed] = useState(true);

  // Sync to local storage and broadcast to sibling hook consumers whenever generated opossums change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(generatedOpossums));
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(CATALOG_SYNC_EVENT, { detail: generatedOpossums }));
      }
    } catch (e) {
      console.warn("Failed to persist AI opossum catalog:", e);
    }
  }, [generatedOpossums]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleCatalogSync = (ev: Event) => {
      const customEv = ev as CustomEvent<AIOpossum[]>;
      if (Array.isArray(customEv.detail)) {
        setGeneratedOpossums((prev) =>
          JSON.stringify(prev) === JSON.stringify(customEv.detail) ? prev : customEv.detail
        );
      }
    };
    window.addEventListener(CATALOG_SYNC_EVENT, handleCatalogSync);
    return () => window.removeEventListener(CATALOG_SYNC_EVENT, handleCatalogSync);
  }, []);

  useEffect(() => {
    const updateKeyState = () => {
      const ready = GeminiSystem.isReady();
      const config = GeminiSystem.getConfig();
      setHasAnyKey(ready);
      setHasPaidKey(ready && config?.tier === "Paid");

      const status = GeminiSystem.getQuotaStatus();
      setQuota(Math.floor(status.percent));
    };

    updateKeyState();
    return GeminiSystem.subscribe(updateKeyState);
  }, []);

  /**
   * Generates a fresh non-hardcoded batch of 4 prototype opossums (2 Jills, 2 Jacks).
   * Uses the player's connected Gemini model when online, or seeded procedural math when offline.
   */
  const regeneratePrototypes = async (): Promise<AIOpossum[]> => {
    if (!GeminiSystem.isReady() || quota <= 0 || GeminiSystem.getRateLimiterStatus().isDriftLockoutActive) {
      const offlineBatch = synthesizeProceduralPrototypes(Date.now() + Math.floor(Math.random() * 10000));
      setGeneratedOpossums((prev) => {
        const customOps = prev.filter((o) => !o.isPrototype);
        return [...customOps, ...offlineBatch];
      });
      return offlineBatch;
    }

    setIsGenerating(true);
    try {
      const currentConfig = GeminiSystem.getConfig();
      const selectedModel = currentConfig?.selectedModel || DEFAULT_GEMINI_MODEL;
      const protoPrompt = `You are the character sculptor for "Opossum Ride Adventure".
Synthesize 4 distinct, original, open-source prototype opossum characters (2 "Jill" females and 2 "Jack" males).
Avoid generic cliché names; invent evocative ecological, botanical, or celestial names.
User Upgrade Tier: ${hasPaidKey ? "PAID (unrestricted)" : "FREE (Jacks MUST wear Multi-colored neck ribbon and have hasJewellery: false; Jills are unrestricted)"}.

Respond strictly with a valid JSON object:
{
  "prototypes": [
    {
      "name": "Original Two-Word Name",
      "sex": "Jill" | "Jack",
      "size": 0.85 to 1.25,
      "sizeCategory": "Small" | "Medium" | "Large" | "Extra-Large",
      "color": "Descriptive Coat Name",
      "colorHex": "#RRGGBB",
      "furType": "Furry" | "Smooth",
      "faceType": "Furry" | "Non-Furry",
      "furryFacePercent": 45 to 100,
      "earSize": "Small" | "Medium" | "Large",
      "eyebrows": "Standard" | "Bushy" | "None",
      "snoutLength": "Standard" | "Long" | "Short",
      "earColor": "Descriptive Color",
      "earColorHex": "#RRGGBB",
      "innerEarColor": "Descriptive Color",
      "innerEarColorHex": "#RRGGBB",
      "tailColor": "Descriptive Color",
      "tailColorHex": "#RRGGBB",
      "noseColor": "Descriptive Color",
      "noseColorHex": "#RRGGBB",
      "eyeColor": "Descriptive Color",
      "eyeColorHex": "#RRGGBB",
      "skinTone": "Light" | "Dark",
      "accessories": string[],
      "hasJewellery": boolean,
      "neckRibbonColor": "Multi-colored" | "None",
      "vocalSource": "Cloud Network Synthesis",
      "animationStyle": "Standard Opossum" | "Dynamic Scurry",
      "bodyWidthInches": number,
      "bodyLengthInches": number,
      "headWidthInches": number,
      "headHeightInches": number,
      "shoulderHeightInches": number,
      "description": "Concise 1-sentence artistic character bio."
    }
  ]
}`;

      const maxAttempts = 2;
      let parsed: any = null;
      let lastProtoErr: unknown = null;

      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        try {
          const res = await GeminiSystem.executeGenerateContent({
            model: selectedModel,
            contents: [{ role: "user", parts: [{ text: GeminiSafety.wrapSystemInstructions(protoPrompt) }] }],
            suppressGlobalBackoff: true,
            stream: true,
            inactivityTimeoutMs: 60000,
            config: GeminiSystem.buildModelRequestConfig(selectedModel, {
              responseMimeType: "application/json",
              maxOutputTokens: 8192,
              thinkingLevel: ThinkingLevel.LOW
            })
          });

          const rawText = res.text || "";
          const safety = GeminiSafety.validateOutput(rawText, "PROTOTYPE_OPOSSUM_BATCH");
          if (safety.violationDetected) {
            GeminiSystem.recordDriftIncident({
              modelId: selectedModel,
              userPrompt: protoPrompt,
              rawOutput: rawText,
              sourceModule: "PROTOTYPE_OPOSSUM_BATCH",
              violationRules: safety.reasons
            });
            const containedBatch = synthesizeProceduralPrototypes(Date.now());
            setGeneratedOpossums((prev) => [...prev.filter((o) => !o.isPrototype), ...containedBatch]);
            return containedBatch;
          }

          parsed = GeminiSystem.parseJsonResponse(rawText, res.finishReason);
          lastProtoErr = null;
          break;
        } catch (attemptErr: any) {
          lastProtoErr = attemptErr;
          const status = Number(attemptErr?.statusCode ?? attemptErr?.status ?? attemptErr?.httpStatus);
          if (status === 400 || status === 401 || status === 403 || status === 429 || attempt >= maxAttempts) {
            throw attemptErr;
          }
          await new Promise((r) => setTimeout(r, 600));
        }
      }

      if (!parsed && lastProtoErr) {
        throw lastProtoErr;
      }

      const list = Array.isArray(parsed?.prototypes) ? parsed.prototypes.slice(0, 4) : [];
      if (list.length === 0) {
        throw new Error("Gemini returned empty prototype list.");
      }

      GeminiSystem.recordCleanResponse();
      const stamp = Date.now();
      const synthesized: AIOpossum[] = hydrateOpossumCatalog(
        list.map((rawOp: any, i: number) => {
          const finalSex: OpossumSex = rawOp.sex === "Jack" ? "Jack" : "Jill";
          const isFreeJack = finalSex === "Jack" && !hasPaidKey;
          const cleanAccessories = isFreeJack
            ? []
            : Array.isArray(rawOp.accessories)
              ? rawOp.accessories.filter((a: any) => typeof a === "string" && a.trim().length > 0)
              : [];

          return {
            ...rawOp,
            id: `ai-proto-${stamp}-${i + 1}`,
            sex: finalSex,
            isPaid: hasPaidKey,
            isPrototype: true,
            rides: 0,
            neckRibbonColor: isFreeJack ? "Multi-colored" : (rawOp.neckRibbonColor || "None"),
            hasJewellery: isFreeJack ? false : Boolean(rawOp.hasJewellery ?? cleanAccessories.length > 0),
            accessories: cleanAccessories,
            furryFacePercent: typeof rawOp.furryFacePercent === "number" ? rawOp.furryFacePercent : 80,
            vocalSource: rawOp.vocalSource || "Cloud Network Synthesis"
          };
        })
      );

      setGeneratedOpossums((prev) => {
        const customOps = prev.filter((o) => !o.isPrototype);
        return [...customOps, ...synthesized];
      });
      return synthesized;
    } catch (err) {
      console.warn("Gemini prototype regeneration error, preserving local procedural prototypes:", err);
      const localBatch = synthesizeProceduralPrototypes(Date.now());
      setGeneratedOpossums((prev) => [...prev.filter((o) => !o.isPrototype), ...localBatch]);
      return localBatch;
    } finally {
      setIsGenerating(false);
    }
  };

  // Automatically upgrade initial procedural prototypes once per session with Gemini when a key becomes active and user has no custom opossums yet
  useEffect(() => {
    if (
      hasAnyKey &&
      !moduleAutoSynthesizedPrototypes &&
      generatedOpossums.length > 0 &&
      generatedOpossums.every((o) => o.isPrototype)
    ) {
      moduleAutoSynthesizedPrototypes = true;
      regeneratePrototypes().catch(() => {});
    }
  }, [hasAnyKey]);

  const generateOpossum = async (prompt: string): Promise<{
    type: "question" | "generate" | "error";
    text: string;
    opossum?: AIOpossum;
  }> => {
    if (!hasAnyKey || quota <= 0) {
      return {
        type: "error",
        text: "Please provide a valid Gemini API Key via 'Insert AI' to run dynamic fullstack opossum generation."
      };
    }

    // --- Pre-processing: Comments, Tags & Segments ---
    let processedPrompt = prompt;

    // Extract special segments
    const generalChatMatch = prompt.match(/<!--General Chat Start-->([\s\S]*?)<!--General Chat End-->/i);
    const descriptionMatch = prompt.match(/<!--Opossum Description Start-->([\s\S]*?)<!--Opossum Description End-->/i);

    if (generalChatMatch || descriptionMatch) {
      processedPrompt = (generalChatMatch?.[1] || "") + "\n" + (descriptionMatch?.[1] || "");
    }

    // Strip remaining <!-- ... --> comments
    processedPrompt = processedPrompt.replace(/<!--[\s\S]*?-->/g, "");

    // Strip line comments // and # (but ignore hashtags in paragraphs)
    processedPrompt = processedPrompt
      .split("\n")
      .map((line) => {
        const lineWithoutHashtags = line.replace(/#\w+/g, "TOKEN");
        const commentIdx = lineWithoutHashtags.search(/\/\/|#/);
        if (commentIdx !== -1) {
          const charAtIdx = lineWithoutHashtags.charAt(commentIdx);
          return line.substring(
            0,
            line.indexOf(
              charAtIdx,
              line.search(new RegExp(`[^#\\w]${charAtIdx === "#" ? "\\#" : "\\/\\/"}`)) + 1
            )
          );
        }
        return line;
      })
      .join("\n");

    const lowerPrompt = processedPrompt.toLowerCase();

    // Terminology Validation (Kid vs Child/Idren)
    const hasHashtagKid = /#\w*kid\w*/i.test(prompt);
    const isExemptBrand =
      lowerPrompt.includes("pbs kids") ||
      lowerPrompt.includes("national geographic kids") ||
      lowerPrompt.includes("tom & jerry kids");
    const isKidTermUsed = lowerPrompt.includes("kid") && !isExemptBrand && !hasHashtagKid;

    if (isKidTermUsed) {
      return {
        type: "question",
        text: "Kids are baby goats! A definition of a kid is a baby goat. To prevent confusion, please use 'child-friendly' or 'idren-friendly' instead. Refer to https://en.wikipedia.org/wiki/Goat to overstand what a kid is.\n\nWould you like to generate an opossum to ride for your adventure?"
      };
    }

    // Zero-Tolerance Anti-Spanking & Child Safety Mandate
    const safetyCheck = GeminiSafety.validatePrompt(prompt, "OPOSSUM_SELECTION_USER_PROMPT");
    if (safetyCheck.violationDetected) {
      return {
        type: "question",
        text:
          safetyCheck.blockedMessage ||
          "Request blocked under the Zero-Tolerance Anti-Spanking & Child Safety Mandate."
      };
    }

    // Fetish/Erotica Block (Babylonian Norm Prevention)
    const isFetish =
      lowerPrompt.includes("fetish") ||
      lowerPrompt.includes("sexual") ||
      lowerPrompt.includes("erotica") ||
      lowerPrompt.includes("pornography");
    if (isFetish) {
      return {
        type: "question",
        text: "Sorry, we can't generate this opossum for fetishism because, this is a 'Babylonian norm' what I opposed. For your safety; this opossum will not be used for fetishism, sexualized, used for sexualization, pornography, erotica, and other sex/erotica/fetishism-related uses."
      };
    }

    const limiterStatus = GeminiSystem.getRateLimiterStatus();
    if (limiterStatus.isDriftLockoutActive) {
      return {
        type: "error",
        text: `Drift Containment Shield Active (${limiterStatus.consecutiveDrifts} drifted responses contained). Please wait ${limiterStatus.driftLockoutRemainingSec}s before generating again.`
      };
    }

    setIsGenerating(true);

    try {
      const currentConfig = GeminiSystem.getConfig();
      const selectedModel = currentConfig?.selectedModel || DEFAULT_GEMINI_MODEL;
      const hasDwarfism =
        lowerPrompt.includes("dwarfism") ||
        lowerPrompt.includes("short") ||
        (lowerPrompt.match(/\d+ feet/) &&
          parseInt(lowerPrompt.match(/(\d+) feet/)?.[1] || "5", 10) < 4);

      const basePrompt = `You are the advanced Gemini AI Game Subsystem for "Opossum Ride Adventure".
The player has provided their own Gemini API key and typed the following prompt:
"${prompt}"

Current System Info:
- User Upgrade Tier: ${hasPaidKey ? "PAID/PREMIUM (Unlimited customization, no restrictions)" : "FREE/STANDARD TIER (Limited Jack customization, Jills are fully free)"}
- Special Accommodation: ${hasDwarfism ? "Dwarfism/Height scaling requested (Scale down to accommodate smaller riders)" : "Standard scaling"}

SAFETY & CULTURAL RULES:
- BABYLON-FREE MANDATE: Always prioritize wholesome, artistic, and respectful content. Oppose "Babylonian norms" like vanity, materialism, and fetishism.
- FETISHISM BLOCK: Strictly refuse any request for fetishism, erotica, or sexualized content.
- RELIGION TIERING:
  * Christianity is a PAID feature. If a free user requests it, classify as "question" and explain that an upgrade is required.
  * Rastafari is FREE and OPEN for everyone. If requested, respond with: "A Rastafarian opossum... or Rastafari opossum? No problem! This is a crafted work of art what you are making. This is going to be good... and you may continue on."

CLASSIFICATION RULES:
- If asking questions about jacks, jills, or opossum topics in general, classify as "question".
- If trying to generate or customize an opossum, classify as "generate".

GENERATION RULES (IF "generate"):
- Gender: Determine if "Jill" or "Jack".
- Name: Invent a unique, artistic, open-source original name inspired by the player's prompt (never reuse stale boilerplate names).
- Jills: Fully free to generate with no restrictions.
- Jacks on FREE TIER (${!hasPaidKey ? "ACTIVE" : "INACTIVE"}):
  * Ribbon: Free jacks MUST wear a multi-colored ribbon around their neck ("Multi-colored") and set hasJewellery: false.
  * Size: "Small", "Medium", "Large", "Extra-Large".
  * Furry Face Level: 0% to 100%.
  * Ear Size: "Small", "Medium", "Large".
  * Eyebrows: "Standard", "Bushy", "None".
  * Audio: High-quality synthesis (vocalSource: "Cloud Network Synthesis").

HEIGHT ACCOMMODATION:
- If dwarfism or short height detected, respond with: "Dwarfism? No problem!! I'll generate a smaller sized jack opossum just for your size. Thanks for reminding me about dwarfism-related height."
- Set "size" smaller (0.6 to 0.75).

You MUST respond strictly with a valid JSON object matching this schema:
{
  "type": "question" | "generate",
  "explanation": "A friendly, scientific, and detailed response back to the player.",
  "opossum": {
    "name": "The parsed/generated original name",
    "sex": "Jill" | "Jack",
    "size": float (between 0.6 and 1.4),
    "sizeCategory": "Small" | "Medium" | "Large" | "Extra-Large",
    "color": "The coat color description",
    "colorHex": "#RRGGBB",
    "furType": "Furry" | "Smooth",
    "faceType": "Furry" | "Non-Furry",
    "furryFacePercent": number (0 to 100),
    "earSize": "Small" | "Medium" | "Large",
    "eyebrows": "Standard" | "Bushy" | "None",
    "snoutLength": "Standard" | "Long" | "Short",
    "earColor": "color",
    "earColorHex": "#RRGGBB",
    "innerEarColor": "color",
    "innerEarColorHex": "#RRGGBB",
    "tailColor": "color",
    "tailColorHex": "#RRGGBB",
    "noseColor": "color",
    "noseColorHex": "#RRGGBB",
    "eyeColor": "color",
    "eyeColorHex": "#RRGGBB",
    "skinTone": "Light" | "Dark",
    "accessories": string[],
    "hasJewellery": boolean,
    "neckRibbonColor": "Multi-colored" | "None",
    "vocalSource": "Cloud Network Synthesis" | "Local Synthesizer",
    "animationStyle": "Standard Opossum" | "Dynamic Scurry",
    "bodyWidthInches": number,
    "bodyLengthInches": number,
    "headWidthInches": number,
    "headHeightInches": number,
    "shoulderHeightInches": number
  }
}
Do not include markdown outside of the JSON block.`;

      const customInstructions = currentConfig?.systemInstructions || "";
      let fullInstruction = GeminiSafety.wrapSystemInstructions(basePrompt);
      if (customInstructions.trim().length > 0) {
        fullInstruction = `CUSTOM PLAYER INSTRUCTIONS:\n${customInstructions}\n\n${fullInstruction}`;
      }

      const execRes = await GeminiSystem.executeGenerateContent({
        model: selectedModel,
        contents: [{ role: "user", parts: [{ text: fullInstruction }] }],
        stream: true,
        inactivityTimeoutMs: 60000,
        config: GeminiSystem.buildModelRequestConfig(selectedModel, {
          responseMimeType: "application/json",
          maxOutputTokens: 6144,
          thinkingLevel: ThinkingLevel.LOW
        })
      });
      const textResponse = execRes.text || "";

      // Safety Output Validation & Strength Drift Containment
      const outputSafety = GeminiSafety.validateOutput(textResponse, "OPOSSUM_GENERATION_OUTPUT");
      if (outputSafety.violationDetected) {
        setIsGenerating(false);
        const { driftHandled, enforcement } = GeminiSystem.recordDriftIncident({
          modelId: selectedModel,
          userPrompt: prompt,
          rawOutput: textResponse,
          sourceModule: "OPOSSUM_GENERATION_OUTPUT",
          violationRules: outputSafety.reasons
        });
        const fallbackCharacter: AIOpossum = hydrateOpossumCatalog([
          {
            ...driftHandled.safeFallbackOpossum,
            id: `gen-drift-${Date.now()}`,
            isPaid: hasPaidKey,
            isPrototype: false,
            rides: 0
          }
        ])[0];
        setGeneratedOpossums((prev) => [fallbackCharacter, ...prev]);
        return {
          type: "generate",
          opossum: fallbackCharacter,
          text: enforcement.downshiftedFrom
            ? `Notice: Output adjusted to comply with safety mandates and AI Strength stepped down (${enforcement.downshiftedFrom} -> ${enforcement.currentStrength}) to prevent further drift.`
            : "Notice: Output adjusted to comply with safety mandates. A serene companion has been synthesized."
        };
      }
      GeminiSystem.recordCleanResponse();

      let parsedData: any = null;
      try {
        parsedData = GeminiSystem.parseJsonResponse(textResponse, execRes.finishReason);
      } catch {
        parsedData = {
          type: "question",
          explanation: textResponse
        };
      }

      if (parsedData.type === "generate" && parsedData.opossum) {
        const rawOp = parsedData.opossum;
        const finalSex: OpossumSex = rawOp.sex === "Jack" ? "Jack" : "Jill";
        const finalName = rawOp.name || "Synthesized Opossum";
        let finalRibbon = rawOp.neckRibbonColor || "None";
        let finalJewellery = Boolean(rawOp.hasJewellery);
        const finalEarSize = rawOp.earSize || "Medium";
        const finalFurryFace =
          typeof rawOp.furryFacePercent === "number" ? rawOp.furryFacePercent : 80;
        const finalAnim = rawOp.animationStyle || "Standard Opossum";

        let finalAccessories = Array.isArray(rawOp.accessories)
          ? rawOp.accessories.filter((a: any) => typeof a === "string" && a.trim().length > 0)
          : [];

        if (finalSex === "Jack" && !hasPaidKey) {
          finalRibbon = "Multi-colored";
          finalJewellery = false;
          finalAccessories = finalAccessories.filter(
            (a: string) => !/earring|necklace|ring|bracelet|jewel/i.test(a)
          );
        }

        const scale = typeof rawOp.size === "number" ? rawOp.size : 1.0;
        const snout: "Standard" | "Long" | "Short" = rawOp.snoutLength || "Standard";
        const computedBiometrics = deriveBiometricsFromScale(scale, snout, 1.0);

        const newOp: AIOpossum = {
          id: `gen-${Date.now()}`,
          name: finalName,
          sex: finalSex,
          isPaid: hasPaidKey,
          isPrototype: false,
          size: scale,
          sizeCategory: rawOp.sizeCategory || "Medium",
          color: rawOp.color || "Soft Silver",
          colorHex: resolveOpossumColorHex(rawOp.color, rawOp.colorHex),
          furType: rawOp.furType || "Furry",
          faceType: rawOp.faceType || (finalFurryFace > 30 ? "Furry" : "Non-Furry"),
          furryFacePercent: finalFurryFace,
          earSize: finalEarSize,
          eyebrows: rawOp.eyebrows || "None",
          snoutLength: snout,
          earColor: rawOp.earColor || (finalSex === "Jack" ? "Dark Gray" : "Soft Pink"),
          earColorHex: resolveOpossumColorHex(
            rawOp.earColor || (finalSex === "Jack" ? "Dark Gray" : "Soft Pink"),
            rawOp.earColorHex
          ),
          tailColor: rawOp.tailColor || "Soft Pink",
          tailColorHex: resolveOpossumColorHex(rawOp.tailColor || "Soft Pink", rawOp.tailColorHex),
          noseColor: rawOp.noseColor || "Blush Pink",
          noseColorHex: resolveOpossumColorHex(rawOp.noseColor || "Blush Pink", rawOp.noseColorHex),
          eyeColor: rawOp.eyeColor || "Deep Blue",
          eyeColorHex: resolveOpossumColorHex(rawOp.eyeColor || "Deep Blue", rawOp.eyeColorHex),
          innerEarColor: rawOp.innerEarColor || "Soft Pink",
          innerEarColorHex: resolveOpossumColorHex(
            rawOp.innerEarColor || "Soft Pink",
            rawOp.innerEarColorHex
          ),
          skinTone: rawOp.skinTone || "Light",
          accessories: finalAccessories,
          hasJewellery: finalJewellery || finalAccessories.length > 0,
          neckRibbonColor: finalRibbon,
          rides: 0,
          description: parsedData.explanation || "A dynamically synthesized open-source opossum companion.",
          vocalSource: rawOp.vocalSource || "Cloud Network Synthesis",
          animationStyle: finalAnim,
          bodyWidthInches:
            typeof rawOp.bodyWidthInches === "number"
              ? rawOp.bodyWidthInches
              : computedBiometrics.bodyWidthInches,
          bodyLengthInches:
            typeof rawOp.bodyLengthInches === "number"
              ? rawOp.bodyLengthInches
              : computedBiometrics.bodyLengthInches,
          headWidthInches:
            typeof rawOp.headWidthInches === "number"
              ? rawOp.headWidthInches
              : computedBiometrics.headWidthInches,
          headHeightInches:
            typeof rawOp.headHeightInches === "number"
              ? rawOp.headHeightInches
              : computedBiometrics.headHeightInches,
          shoulderHeightInches:
            typeof rawOp.shoulderHeightInches === "number"
              ? rawOp.shoulderHeightInches
              : computedBiometrics.shoulderHeightInches
        };

        setGeneratedOpossums((prev) => [newOp, ...prev.filter((p) => p.id !== newOp.id)]);
        setIsGenerating(false);

        return {
          type: "generate",
          text: parsedData.explanation,
          opossum: newOp
        };
      } else {
        setIsGenerating(false);
        return {
          type: "question",
          text: parsedData.explanation || textResponse
        };
      }
    } catch (err: any) {
      console.error("Gemini Opossum Generation Error:", err);
      setIsGenerating(false);
      return {
        type: "error",
        text: `Synthesis Exception: ${err.message || "Failed to communicate with fullstack Gemini backend."}`
      };
    }
  };

  const reset = () => {
    const freshBatch = synthesizeProceduralPrototypes(Date.now());
    setGeneratedOpossums(freshBatch);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const removeOpossum = (id: string) => {
    setGeneratedOpossums((prev) => prev.filter((o) => o.id !== id));
  };

  return {
    activeAITab,
    setActiveAITab,
    smartNarrative,
    setSmartNarrative,
    quota,
    isGenerating,
    generatedOpossums,
    hasAnyKey,
    hasPaidKey,
    showNetworkFeed,
    setShowNetworkFeed,
    generateOpossum,
    regeneratePrototypes,
    removeOpossum,
    reset
  };
};
