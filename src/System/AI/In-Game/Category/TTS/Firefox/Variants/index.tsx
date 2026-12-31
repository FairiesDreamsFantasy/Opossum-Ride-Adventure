/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Firefox Voice Variants Catalog
 * Housed strictly inside System/AI/In-Game/Category/TTS/Firefox/Variants/ so
 * Firefox / speech-dispatcher / espeak-ng voice variant rules remain isolated
 * from Chrome, Chrome OS, and other browsers with zero naming collisions.
 *
 * Sorted Female Variant Priority (Primary -> Fallback):
 *   Female 5 (+f5) -> Female 4 (+f4) -> Female 3 (+f3) -> Female 2 (+f2) -> Female 1 (+f1) -> Named Female
 */

export interface FirefoxVoiceVariantRule {
  readonly id: string;
  readonly label: string;
  readonly rank: number;
  readonly bonus: number;
  readonly espeakVariantCode: string;
  readonly pattern: RegExp;
}

export const FIREFOX_FEMALE_VOICE_VARIANTS: readonly FirefoxVoiceVariantRule[] = [
  {
    id: "female5",
    label: "Female 5",
    rank: 1,
    bonus: 150,
    espeakVariantCode: "f5",
    pattern: /(?:^|[^a-z])(?:female[\s_-]*5|f5)(?:$|[^0-9a-z])/i
  },
  {
    id: "female4",
    label: "Female 4",
    rank: 2,
    bonus: 136,
    espeakVariantCode: "f4",
    pattern: /(?:^|[^a-z])(?:female[\s_-]*4|f4)(?:$|[^0-9a-z])/i
  },
  {
    id: "female3",
    label: "Female 3",
    rank: 3,
    bonus: 122,
    espeakVariantCode: "f3",
    pattern: /(?:^|[^a-z])(?:female[\s_-]*3|f3)(?:$|[^0-9a-z])/i
  },
  {
    id: "female2",
    label: "Female 2",
    rank: 4,
    bonus: 108,
    espeakVariantCode: "f2",
    pattern: /(?:^|[^a-z])(?:female[\s_-]*2|f2)(?:$|[^0-9a-z])/i
  },
  {
    id: "female1",
    label: "Female 1",
    rank: 5,
    bonus: 96,
    espeakVariantCode: "f1",
    pattern: /(?:^|[^a-z])(?:female[\s_-]*1|f1)(?:$|[^0-9a-z])/i
  },
  {
    id: "female-generic",
    label: "Named / Generic Female",
    rank: 6,
    bonus: 85,
    espeakVariantCode: "f5",
    pattern:
      /(?:^|[^a-z])female(?=[0-9]|[^a-z]|$)|\b(woman|serena|martha|kate|stephanie|amy|libby|sonia|emma|hazel|susan|fiona|victoria|samantha|karen|moira|aria|jenny|zira|sara|mia|maisie|bella|chloe)\b/i
  }
];

export const FIREFOX_MALE_VARIANT_PATTERN =
  /(?<!fe)(?:^|[^a-z])(?:male[\s_-]*[1-7]?|m[1-7])(?:$|[^0-9a-z])|\b(man|daniel|george|arthur|oliver|ryan|brian|david|mark|alex|fred|thomas|graham|alan|jamie|peter)\b/i;

export function matchFirefoxFemaleVariant(descriptor: string): FirefoxVoiceVariantRule | null {
  for (const variant of FIREFOX_FEMALE_VOICE_VARIANTS) {
    if (variant.pattern.test(descriptor)) {
      return variant;
    }
  }
  return null;
}

export function isFirefoxMaleVariant(descriptor: string): boolean {
  if (matchFirefoxFemaleVariant(descriptor) !== null) return false;
  return FIREFOX_MALE_VARIANT_PATTERN.test(descriptor);
}
