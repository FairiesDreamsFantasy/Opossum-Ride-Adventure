/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { OpossumCharacter } from "../types";
import { AIOpossum, resolveOpossumColorHex } from "../System/UI/Opossum_Selection_Screen/General/AI_State";
import { DedicatedSFXSynthesizer } from "../System/Sound/SFX";

let sfxSynthesizer: DedicatedSFXSynthesizer | null = null;

/**
 * Converts a synthesized AI Opossum into a standard OpossumCharacter
 * for use within the game engine with authentic marsupial bio-acoustics and dynamic proportions.
 */
export const convertAItoCharacter = (aiOp: AIOpossum): OpossumCharacter => {
  const baseScale = typeof aiOp.size === "number" && aiOp.size > 0 ? aiOp.size : 1.0;
  const snoutFactor = aiOp.snoutLength === "Long" ? 1.12 : aiOp.snoutLength === "Short" ? 0.88 : 1.0;

  const width =
    typeof aiOp.bodyWidthInches === "number" && aiOp.bodyWidthInches > 0
      ? aiOp.bodyWidthInches
      : Number((40.5 * baseScale).toFixed(1));
  const length =
    typeof aiOp.bodyLengthInches === "number" && aiOp.bodyLengthInches > 0
      ? aiOp.bodyLengthInches
      : Number((92.0 * baseScale).toFixed(1));
  const headWidth =
    typeof aiOp.headWidthInches === "number" && aiOp.headWidthInches > 0
      ? aiOp.headWidthInches
      : Number((39.5 * baseScale).toFixed(1));
  const headHeight =
    typeof aiOp.headHeightInches === "number" && aiOp.headHeightInches > 0
      ? aiOp.headHeightInches
      : Number((41.5 * baseScale * snoutFactor).toFixed(1));
  const shoulderInches =
    typeof aiOp.shoulderHeightInches === "number" && aiOp.shoulderHeightInches > 0
      ? aiOp.shoulderHeightInches
      : Number((68.5 * baseScale).toFixed(1));

  const hydratedAiData: AIOpossum = {
    ...aiOp,
    colorHex: resolveOpossumColorHex(aiOp.color, aiOp.colorHex),
    earColorHex: resolveOpossumColorHex(aiOp.earColor, aiOp.earColorHex),
    innerEarColorHex: resolveOpossumColorHex(aiOp.innerEarColor, aiOp.innerEarColorHex),
    tailColorHex: resolveOpossumColorHex(aiOp.tailColor, aiOp.tailColorHex),
    noseColorHex: resolveOpossumColorHex(aiOp.noseColor, aiOp.noseColorHex),
    eyeColorHex: resolveOpossumColorHex(aiOp.eyeColor, aiOp.eyeColorHex)
  };

  const playChatterFn = (ctx: AudioContext, _isRetro: boolean, dest: AudioNode) => {
    if (!sfxSynthesizer) {
      sfxSynthesizer = new DedicatedSFXSynthesizer();
    }
    const sex = aiOp.sex;
    const vocalSource = aiOp.vocalSource || "Cloud Network Synthesis";
    if (sex === "Jill" || sex?.toLowerCase() === "female") {
      sfxSynthesizer.playCloudJillChatter(ctx, dest, baseScale, vocalSource);
    } else {
      sfxSynthesizer.playCloudJackGrunt(ctx, dest, baseScale, vocalSource);
    }
  };

  return {
    id: aiOp.id,
    name: aiOp.name,
    width,
    length,
    headWidth,
    headHeight,
    shoulderHeight: `${shoulderInches.toFixed(1)} inches`,
    color: aiOp.color,
    eyeColor: aiOp.eyeColor,
    noseColor: aiOp.noseColor,
    tailColor: aiOp.tailColor,
    earColor: aiOp.earColor,
    innerEarColor: aiOp.innerEarColor,
    gender: aiOp.sex === "Jill" ? "Female" : "Male",
    sex: aiOp.sex,
    size: baseScale,
    headOrientation: aiOp.snoutLength ? `${aiOp.snoutLength} Snout` : "Standard",
    description:
      aiOp.description ||
      `A synthesized ${aiOp.sex} opossum with a ${aiOp.color} coat and ${aiOp.vocalSource} vocal signature.`,
    isAI: true,
    isAIGenerated: true,
    aiData: hydratedAiData,
    playChatter: playChatterFn
  };
};

export default convertAItoCharacter;
