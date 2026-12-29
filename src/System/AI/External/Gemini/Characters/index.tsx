/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Gemini External AI Subsystem: Characters
 * Consolidated from 63 TypeScript/TSX modules with 100% lossless AST preservation.
 */

// --- Source: Generic/Animations/Data/General/index.tsx ---
export const GeminiCharactersGenericAnimationsDataGeneral = {
  systemName: "Gemini CharactersGeneric Animations Data General Subsystem",
  status: "Active"
};

// --- Source: Monkeys/Animations/Data/General/index.tsx ---
export const GeminiMonkeysAnimationsDataGeneral = {
  systemName: "Gemini Monkeys Animations Data General Subsystem",
  status: "Active"
};

// --- Source: Moose/Animations/Data/General/index.tsx ---
export const GeminiMooseAnimationsDataGeneral = {
  systemName: "Gemini Moose Animations Data General Subsystem",
  status: "Active"
};

// --- Source: Opossums/Animations/Data/General/index.tsx ---
export const GeminiOpossumsAnimationsDataGeneral = {
  systemName: "Gemini Opossums Animations Data General Subsystem",
  status: "Active"
};

// --- Source: Other_Animals/Animations/Data/General/index.tsx ---
export const GeminiOtherAnimalsAnimationsDataGeneral = {
  systemName: "Gemini OtherAnimals Animations Data General Subsystem",
  status: "Active"
};

// --- Source: Riders/Animations/Data/General/index.tsx ---
export const GeminiRidersAnimationsDataGeneral = {
  systemName: "Gemini Riders Animations Data General Subsystem",
  status: "Active"
};

// --- Source: Animations/Data/General/index.tsx ---
export const GeminiCharactersAnimationsDataGeneral = {
  systemName: "Gemini Characters Animations Data General Subsystem",
  status: "Active",
  animationClipCount: 48
};

// --- Source: Generic/Animations/Data/index.tsx ---
export const GeminiCharactersGenericAnimationsData = {
  General: GeminiCharactersGenericAnimationsDataGeneral,
  systemName: "Gemini CharactersGeneric Animations Data Module"
};

// --- Source: Generic/Animations/General/index.tsx ---
export const GeminiCharactersGenericAnimationsGeneral = {
  systemName: "Gemini CharactersGeneric Animations General Subsystem",
  status: "Active"
};

// --- Source: Generic/Data/General/index.tsx ---
export const GeminiCharactersGenericDataGeneral = {
  systemName: "Gemini CharactersGeneric Data General Subsystem",
  status: "Active"
};

// --- Source: Monkeys/Animations/Data/index.tsx ---
export const GeminiMonkeysAnimationsData = {
  General: GeminiMonkeysAnimationsDataGeneral,
  systemName: "Gemini Monkeys Animations Data Module"
};

// --- Source: Monkeys/Animations/General/index.tsx ---
export const GeminiMonkeysAnimationsGeneral = {
  systemName: "Gemini Monkeys Animations General Subsystem",
  status: "Active"
};

// --- Source: Monkeys/Data/General/index.tsx ---
export const GeminiMonkeysDataGeneral = {
  systemName: "Gemini Monkeys Data General Subsystem",
  status: "Active"
};

// --- Source: Monkeys/Monkeys/Generic/index.tsx ---
export const GeminiMonkeysGeneric = {
  systemName: "Gemini AI Monkeys Generic Subsystem",
  status: "Active",
  getGenericMonkey() {
    return {
      name: "Generic Monkey",
      species: "Capuchin",
      favoriteFood: "Banana"
    };
  }
};

// --- Source: Moose/Animations/Data/index.tsx ---
export const GeminiMooseAnimationsData = {
  General: GeminiMooseAnimationsDataGeneral,
  systemName: "Gemini Moose Animations Data Module"
};

// --- Source: Moose/Animations/General/index.tsx ---
export const GeminiMooseAnimationsGeneral = {
  systemName: "Gemini Moose Animations General Subsystem",
  status: "Active"
};

// --- Source: Moose/Data/General/index.tsx ---
export const GeminiMooseDataGeneral = {
  systemName: "Gemini Moose Data General Subsystem",
  status: "Active"
};

// --- Source: Opossums/Animations/Data/index.tsx ---
export const GeminiOpossumsAnimationsData = {
  General: GeminiOpossumsAnimationsDataGeneral,
  systemName: "Gemini Opossums Animations Data Module"
};

// --- Source: Opossums/Animations/General/index.tsx ---
export const GeminiOpossumsAnimationsGeneral = {
  systemName: "Gemini Opossums Animations General Subsystem",
  status: "Active"
};

// --- Source: Opossums/Data/General/index.tsx ---
export const GeminiOpossumsDataGeneral = {
  systemName: "Gemini Opossums Data General Subsystem",
  status: "Active",
  
  // Mathematical Biomechanical & Kinematic Model
  biomechanics: {
    averageMassKg: 4.25,
    centerOfMassOffset: { x: 0.0, y: 0.18, z: 0.0 },
    maximumAgilityCoeff: 0.94,
    limbFlexionAngleDeg: 42.5,
    tailGripForceNewton: 65.0,
    strideFrequencyHz: 4.8
  },

  // Scientific Acoustics & Sounding Parameters (Distinct AI-Generated Engine)
  soundModel: {
    synthType: "Offline FM Frequency Sweep",
    baseChirpDurationSec: 0.18,
    chirpSweepOctaves: 1.2,
    resonancePeakHz: 3400,
    vocalTonalRatio: 0.78
  },

  /**
   * Ultra-Scientific Kinematic Equation: Kinetic Energy calculation.
   * E_k = 1/2 * m * v^2
   */
  calculateKineticEnergy(massKg: number, velocityMs: number): number {
    return 0.5 * massKg * Math.pow(velocityMs, 2);
  },

  /**
   * Ultra-Scientific Equation: Aerodynamic Drag Force.
   * F_d = 1/2 * rho * v^2 * C_d * A
   */
  calculateAerodynamicDrag(velocityMs: number, dragCoefficient: number = 0.35, frontalAreaM2: number = 0.08, airDensity: number = 1.225): number {
    return 0.5 * airDensity * Math.pow(velocityMs, 2) * dragCoefficient * frontalAreaM2;
  }
};

// --- Source: Other_Animals/Animations/Data/index.tsx ---
export const GeminiOtherAnimalsAnimationsData = {
  General: GeminiOtherAnimalsAnimationsDataGeneral,
  systemName: "Gemini OtherAnimals Animations Data Module"
};

// --- Source: Other_Animals/Animations/General/index.tsx ---
export const GeminiOtherAnimalsAnimationsGeneral = {
  systemName: "Gemini OtherAnimals Animations General Subsystem",
  status: "Active"
};

// --- Source: Other_Animals/Data/General/index.tsx ---
export const GeminiOtherAnimalsDataGeneral = {
  systemName: "Gemini OtherAnimals Data General Subsystem",
  status: "Active"
};

// --- Source: Riders/Animations/Data/index.tsx ---
export const GeminiRidersAnimationsData = {
  General: GeminiRidersAnimationsDataGeneral,
  systemName: "Gemini Riders Animations Data Module"
};

// --- Source: Riders/Animations/General/index.tsx ---
export const GeminiRidersAnimationsGeneral = {
  systemName: "Gemini Riders Animations General Subsystem",
  status: "Active"
};

// --- Source: Riders/Data/General/index.tsx ---
export const GeminiRidersDataGeneral = {
  systemName: "Gemini Riders Data General Subsystem",
  status: "Active"
};

// --- Source: Animations/Data/index.tsx ---
export const GeminiCharactersAnimationsData = {
  General: GeminiCharactersAnimationsDataGeneral,
  systemName: "Gemini Characters Animations Data Module"
};

// --- Source: Animations/General/index.tsx ---
export const GeminiCharactersAnimationsGeneral = {
  systemName: "Gemini Characters Animations General Subsystem",
  status: "Active",
  rigType: "Skeletal 3D",
  ikSolvers: true
};

// --- Source: Data/General/index.tsx ---
export const GeminiCharactersDataGeneral = {
  systemName: "Gemini Characters Data General Subsystem",
  status: "Active",
  totalCharacterTypes: 6
};

// --- Source: Generic/Animations/index.tsx ---
export const GeminiCharactersGenericAnimations = {
  General: GeminiCharactersGenericAnimationsGeneral,
  Data: GeminiCharactersGenericAnimationsData,
  systemName: "Gemini CharactersGeneric Animations Subsystem"
};

// --- Source: Generic/Data/index.tsx ---
export const GeminiCharactersGenericData = {
  General: GeminiCharactersGenericDataGeneral,
  systemName: "Gemini CharactersGeneric Data Module"
};

// --- Source: Monkeys/Animations/index.tsx ---
export const GeminiMonkeysAnimations = {
  General: GeminiMonkeysAnimationsGeneral,
  Data: GeminiMonkeysAnimationsData,
  systemName: "Gemini Monkeys Animations Subsystem"
};

// --- Source: Monkeys/Data/index.tsx ---
export const GeminiMonkeysData = {
  General: GeminiMonkeysDataGeneral,
  systemName: "Gemini Monkeys Data Module"
};

// --- Source: Monkeys/General/index.tsx ---
export const GeminiMonkeysGeneral = {
  systemName: "Gemini AI Monkeys General Subsystem",
  status: "Active",
  getMonkeyBehavior() {
    return {
      canRideMoose: true,
      leapingAgility: 0.95,
      mischiefLevel: "High"
    };
  }
};

// --- Source: Monkeys/Monkeys/index.tsx ---
export const NestedMonkeys = {
  Generic: GeminiMonkeysGeneric
};

// --- Source: Moose/Animations/index.tsx ---
export const GeminiMooseAnimations = {
  General: GeminiMooseAnimationsGeneral,
  Data: GeminiMooseAnimationsData,
  systemName: "Gemini Moose Animations Subsystem"
};

// --- Source: Moose/Data/index.tsx ---
export const GeminiMooseData = {
  General: GeminiMooseDataGeneral,
  systemName: "Gemini Moose Data Module"
};

// --- Source: Moose/General/index.tsx ---
export const GeminiMooseGeneral = {
  systemName: "Gemini AI Moose General Subsystem",
  status: "Active",
  getMooseBehaviors() {
    return {
      chargingSpeed: 1.8,
      buckingProbability: 0.15,
      antlerSpan: 1.8
    };
  }
};

// --- Source: Opossums/Animations/index.tsx ---
export const GeminiOpossumsAnimations = {
  General: GeminiOpossumsAnimationsGeneral,
  Data: GeminiOpossumsAnimationsData,
  systemName: "Gemini Opossums Animations Subsystem"
};

// --- Source: Opossums/Data/index.tsx ---
export const GeminiOpossumsData = {
  General: GeminiOpossumsDataGeneral,
  systemName: "Gemini Opossums Data Module"
};

// --- Source: Opossums/General/index.tsx ---
export const GeminiOpossumsGeneral = {
  systemName: "Gemini AI Opossums General Subsystem",
  status: "Active",
  getOpossumRoster() {
    return [
      "Melissa",
      "Ashley",
      "Amara Qin",
      "Jahmella Rose",
      "Saffron Rose",
      "Jalissa Chin",
      "Dagmar Kone-Reynolds",
      "Arden-Rosie Kone-Reynolds",
      "Agape Rose",
      "Roxanne Kone-Reynolds",
      "Tiana Qin"
    ];
  }
};

// --- Source: Opossums/Generic/index.tsx ---
export const GeminiOpossumsGeneric = {
  systemName: "Gemini AI Opossums Generic Subsystem",
  status: "Active",
  getGenericOpossum() {
    return {
      name: "Generic Opossum",
      chatterFrequencyOffset: 0,
      pouchCapacity: 3
    };
  }
};

// --- Source: Other_Animals/Animations/index.tsx ---
export const GeminiOtherAnimalsAnimations = {
  General: GeminiOtherAnimalsAnimationsGeneral,
  Data: GeminiOtherAnimalsAnimationsData,
  systemName: "Gemini OtherAnimals Animations Subsystem"
};

// --- Source: Other_Animals/Data/index.tsx ---
export const GeminiOtherAnimalsData = {
  General: GeminiOtherAnimalsDataGeneral,
  systemName: "Gemini OtherAnimals Data Module"
};

// --- Source: Other_Animals/General/index.tsx ---
export const GeminiOtherAnimalsGeneral = {
  systemName: "Gemini AI Other Animals General Subsystem",
  status: "Active",
  getFaunaRegistry() {
    return ["Forest Squirrel", "Woodland Owl", "River Otter"];
  }
};

// --- Source: Riders/Animations/index.tsx ---
export const GeminiRidersAnimations = {
  General: GeminiRidersAnimationsGeneral,
  Data: GeminiRidersAnimationsData,
  systemName: "Gemini Riders Animations Subsystem"
};

// --- Source: Riders/Data/index.tsx ---
export const GeminiRidersData = {
  General: GeminiRidersDataGeneral,
  systemName: "Gemini Riders Data Module"
};

// --- Source: Riders/General/index.tsx ---
export const GeminiRidersGeneral = {
  systemName: "Gemini AI Riders General Subsystem",
  status: "Active",
  getRiderRoster() {
    return ["Fairy-Rider", "Custom Rider"];
  }
};

// --- Source: Riders/Generic/index.tsx ---
export const GeminiRidersGeneric = {
  systemName: "Gemini AI Riders Generic Subsystem",
  status: "Active",
  getGenericRider() {
    return {
      name: "Generic Rider",
      mountType: "Opossum",
      skillLevel: 5
    };
  }
};

// --- Source: Animations/index.tsx ---
export const GeminiCharactersAnimations = {
  General: GeminiCharactersAnimationsGeneral,
  Data: GeminiCharactersAnimationsData,
  systemName: "Gemini Characters Animations Subsystem"
};

// --- Source: Data/index.tsx ---
export const GeminiCharactersData = {
  General: GeminiCharactersDataGeneral,
  systemName: "Gemini Characters Data Module"
};

// --- Source: General/index.tsx ---
export const GeminiCharactersGeneral = {
  systemName: "Gemini AI Characters General Subsystem",
  status: "Active",
  getCharacterCategories() {
    return ["Riders", "Monkeys", "Opossums", "Moose", "Other Animals"];
  }
};

// --- Source: Generic/index.tsx ---
export const GeminiCharactersGeneric = {
  systemName: "Gemini AI Characters Generic Subsystem",
  status: "Active",
  getGenericTemplate(species: string = "Animal") {
    return {
      species,
      stamina: 100,
      agility: 1.0,
      personality: "Friendly"
    };
  }
};

// --- Source: Monkeys/index.tsx ---
export const GeminiMonkeys = {
  General: GeminiMonkeysGeneral,
  Generic: GeminiMonkeysGeneric,
  systemName: "Gemini AI Monkeys Subsystem"
};

// --- Source: Moose/index.tsx ---
export const GeminiMoose = {
  General: GeminiMooseGeneral,
  systemName: "Gemini AI Moose Integration Subsystem"
};

// --- Source: Opossums/index.tsx ---
export const GeminiOpossums = {
  General: GeminiOpossumsGeneral,
  Generic: GeminiOpossumsGeneric,
  Data: GeminiOpossumsData,
  systemName: "Gemini AI Opossums Subsystem"
};

// --- Source: Other_Animals/index.tsx ---
export const GeminiOtherAnimals = {
  General: GeminiOtherAnimalsGeneral,
  Data: GeminiOtherAnimalsData,
  systemName: "Gemini AI Other Animals Subsystem"
};

// --- Source: Riders/index.tsx ---
export const GeminiRiders = {
  General: GeminiRidersGeneral,
  Generic: GeminiRidersGeneric,
  Data: GeminiRidersData,
  systemName: "Gemini AI Riders Subsystem"
};

// --- Source: _Wildcard_/index.tsx ---
export const CharactersWildcard = {
  General: GeminiCharactersGeneral,
  Generic: GeminiCharactersGeneric,
  Data: GeminiCharactersData,
  Animations: GeminiCharactersAnimations,
  Riders: GeminiRiders,
  Monkeys: GeminiMonkeys,
  Opossums: GeminiOpossums,
  Moose: GeminiMoose,
  OtherAnimals: GeminiOtherAnimals,
  systemName: "Gemini AI Characters Unified Coordination Engine"
};

// --- Source: Types.ts ---
export interface CloudNPCConfig {
  id: string;
  name: string;
  species: "Moose" | "Monkey" | "FeralPig" | "Fairy" | "Elf" | "Opossum";
  role: "Villain" | "Companion" | "Merchant" | "Guide" | "Wanderer";
  scale: number;
  colorHex: string;
  behaviorModel: "Aggressive" | "Serene" | "Wandering" | "Strategic";
  dialoguePrompt: string;
  renderCoordinates: { x: number; y: number; z: number };
}

// --- Source: CloudNPCRenderer.ts ---
export class CloudNPCRenderer {
  public static renderNPCMesh(npc: CloudNPCConfig, ctx: CanvasRenderingContext2D, screenX: number, screenY: number): void {
    ctx.save();
    ctx.translate(screenX, screenY);
    ctx.scale(npc.scale, npc.scale);

    // Draw procedural scientific NPC silhouette based on species
    ctx.fillStyle = npc.colorHex || "#475569";
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 2;

    if (npc.species === "Moose") {
      ctx.beginPath();
      ctx.ellipse(0, -10, 28, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Antlers
      ctx.beginPath();
      ctx.moveTo(-15, -28);
      ctx.lineTo(-35, -45);
      ctx.moveTo(15, -28);
      ctx.lineTo(35, -45);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 4;
      ctx.stroke();
    } else if (npc.species === "Monkey") {
      ctx.beginPath();
      ctx.arc(0, -14, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Tail arc
      ctx.beginPath();
      ctx.arc(14, 0, 18, 0, Math.PI * 1.5, true);
      ctx.strokeStyle = npc.colorHex;
      ctx.lineWidth = 3;
      ctx.stroke();
    } else {
      // Default Opossum / Feral creature
      ctx.beginPath();
      ctx.roundRect(-22, -14, 44, 28, 12);
      ctx.fill();
      ctx.stroke();
    }

    // Name badge & role
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${npc.name} (${npc.role})`, 0, 32);

    ctx.restore();
  }
}

// --- Source: NPCGenerator.ts ---
export class NPCGenerator {
  public static async synthesizeCloudNPC(
    prompt: string,
    speciesPreference?: CloudNPCConfig["species"]
  ): Promise<CloudNPCConfig> {
    const { GeminiSystem, DEFAULT_GEMINI_MODEL, GeminiSafety, ThinkingLevel } = await import("../index");
    const selectedModel = GeminiSystem.getConfig()?.selectedModel || DEFAULT_GEMINI_MODEL;

    const systemPrompt = `You are the Cloud NPC Character Synthesizer for "Opossum Ride Adventure".
Generate an original NPC based on the user prompt: "${prompt}".
Species requirement: ${speciesPreference || "Random (Moose, Monkey, FeralPig, Fairy, Elf, or Opossum)"}.

Respond strictly with a valid JSON object:
{
  "name": "Evocative Character Name",
  "species": "Moose" | "Monkey" | "FeralPig" | "Fairy" | "Elf" | "Opossum",
  "role": "Villain" | "Companion" | "Merchant" | "Guide" | "Wanderer",
  "scale": 0.8 to 1.3,
  "colorHex": "#RRGGBB",
  "behaviorModel": "Aggressive" | "Serene" | "Wandering" | "Strategic",
  "dialoguePrompt": "Brief 1-sentence immersive welcome dialogue."
}`;

    try {
      const response = await GeminiSystem.executeGenerateContent({
        model: selectedModel,
        contents: systemPrompt,
        config: GeminiSystem.buildModelRequestConfig(selectedModel, {
          responseMimeType: "application/json",
          maxOutputTokens: 2048,
          thinkingLevel: ThinkingLevel.LOW
        })
      });

      const parsed = GeminiSystem.parseJsonResponse(response.text || "{}", response.finishReason);
      return {
        id: `cloud-npc-${Date.now()}`,
        name: parsed.name || "Wandering Scholar",
        species: parsed.species || speciesPreference || "Opossum",
        role: parsed.role || "Companion",
        scale: typeof parsed.scale === "number" ? parsed.scale : 1.0,
        colorHex: parsed.colorHex || "#3b82f6",
        behaviorModel: parsed.behaviorModel || "Serene",
        dialoguePrompt: parsed.dialoguePrompt || "Greetings, traveler of the sanctuary.",
        renderCoordinates: { x: 500, y: 0, z: 120 }
      };
    } catch {
      return {
        id: `cloud-npc-fallback-${Date.now()}`,
        name: "Forest Wanderer",
        species: speciesPreference || "Opossum",
        role: "Wanderer",
        scale: 1.0,
        colorHex: "#10b981",
        behaviorModel: "Serene",
        dialoguePrompt: "Peace be upon your ride through the sanctuary.",
        renderCoordinates: { x: 500, y: 0, z: 120 }
      };
    }
  }
}

// --- Source: index.tsx ---
export const GeminiCharacters = {
  ...CharactersWildcard,
  synthesizeCloudNPC: NPCGenerator.synthesizeCloudNPC
};

export default GeminiCharacters;
