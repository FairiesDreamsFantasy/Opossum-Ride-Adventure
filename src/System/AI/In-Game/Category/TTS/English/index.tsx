/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — In-Game AI English Language & Dialect Catalog
 * Houses structured English language profiles (English RP, English UK, US,
 * Australia, Canada, New Zealand, Ireland, India, South Africa, Singapore,
 * Philippines, Caribbean, Generic English) and explicit regional sub-dialect
 * guards (West Midlands / wmids / English WM, Lancaster, Scotland) so
 * Firefox / speech-dispatcher / espeak-ng never suffer unintended language shifts.
 */

export type EnglishDialectTier =
  | "primary_rp"
  | "primary_uk"
  | "standard_international"
  | "generic_english"
  | "excluded_regional";

export interface EnglishLanguageProfile {
  readonly id: string;
  readonly label: string;
  readonly tier: EnglishDialectTier;
  readonly bcp47Tags: readonly string[];
  readonly descriptorPattern: RegExp;
  readonly strictRPScore: number;
  readonly chromeDesktopScore: number;
  readonly excludedFromStandardUK: boolean;
}

/**
 * Explicit regional sub-dialect guard profiles.
 * Checked FIRST so sub-dialects whose BCP-47 tag begins with "en-gb-"
 * (such as en-gb-x-gbcwmd "English (West Midlands)" / "English wmids" / "English WM")
 * can NEVER match standard English UK or English RP.
 */
export const EXCLUDED_REGIONAL_ENGLISH_PROFILES: readonly EnglishLanguageProfile[] = [
  {
    id: "en-gb-x-gbcwmd",
    label: "English (West Midlands / wmids)",
    tier: "excluded_regional",
    bcp47Tags: ["en-gb-x-gbcwmd", "en-wmids", "en-gb-wmids"],
    descriptorPattern:
      /\b(west\s*midlands?|wmids|english\s*wm|gbcwmd|midlands)\b|en[-_]gb[-_]x[-_]gbcwmd/i,
    strictRPScore: -420,
    chromeDesktopScore: -320,
    excludedFromStandardUK: true
  },
  {
    id: "en-gb-x-gbclan",
    label: "English (Lancaster)",
    tier: "excluded_regional",
    bcp47Tags: ["en-gb-x-gbclan"],
    descriptorPattern: /\b(lancaster|gbclan)\b|en[-_]gb[-_]x[-_]gbclan/i,
    strictRPScore: -380,
    chromeDesktopScore: -280,
    excludedFromStandardUK: true
  },
  {
    id: "en-gb-scotland",
    label: "English (Scotland)",
    tier: "excluded_regional",
    bcp47Tags: ["en-gb-scotland", "en-gb-x-scotland"],
    descriptorPattern: /\b(scotland|scottish)\b|en[-_]gb[-_](?:x[-_])?scotland/i,
    strictRPScore: -340,
    chromeDesktopScore: -240,
    excludedFromStandardUK: true
  }
];

/**
 * Canonical English language catalog sorted by priority for Opossum Ride Adventure:
 *   1. English (Received Pronunciation / RP)
 *   2. English (UK / Great Britain)
 *   3. Standard International English variants (US, Australia, Canada, NZ, Ireland, India, South Africa, Singapore, Philippines, Caribbean)
 *   4. Generic English fallback
 */
export const ENGLISH_LANGUAGE_CATALOG: readonly EnglishLanguageProfile[] = [
  {
    id: "en-gb-x-rp",
    label: "English (Received Pronunciation)",
    tier: "primary_rp",
    bcp47Tags: ["en-gb-x-rp"],
    descriptorPattern:
      /\b(received\s*pronunciation|english\s*\(rp\)|rp\s*english)\b|en[-_]gb[-_]x[-_]rp/i,
    strictRPScore: 260,
    chromeDesktopScore: 175,
    excludedFromStandardUK: false
  },
  {
    id: "en-gb",
    label: "English (United Kingdom / UK)",
    tier: "primary_uk",
    bcp47Tags: ["en-gb", "en-uk"],
    descriptorPattern:
      /\b(uk\s*english|english\s*\(?(?:uk|united\s*kingdom|great\s*britain|britain|british|england)\)?|united\s*kingdom|great\s*britain|british\s*english)\b/i,
    strictRPScore: 245,
    chromeDesktopScore: 165,
    excludedFromStandardUK: false
  },
  {
    id: "en-us",
    label: "English (United States)",
    tier: "standard_international",
    bcp47Tags: ["en-us"],
    descriptorPattern:
      /\b(us\s*english|english\s*\(?(?:us|usa|america|united\s*states)\)?|united\s*states|american\s*english)\b/i,
    strictRPScore: 30,
    chromeDesktopScore: 45,
    excludedFromStandardUK: false
  },
  {
    id: "en-au",
    label: "English (Australia)",
    tier: "standard_international",
    bcp47Tags: ["en-au"],
    descriptorPattern: /\b(australia|australian)\b/i,
    strictRPScore: 28,
    chromeDesktopScore: 40,
    excludedFromStandardUK: false
  },
  {
    id: "en-ca",
    label: "English (Canada)",
    tier: "standard_international",
    bcp47Tags: ["en-ca"],
    descriptorPattern: /\b(canada|canadian)\b/i,
    strictRPScore: 28,
    chromeDesktopScore: 40,
    excludedFromStandardUK: false
  },
  {
    id: "en-nz",
    label: "English (New Zealand)",
    tier: "standard_international",
    bcp47Tags: ["en-nz"],
    descriptorPattern: /\b(new\s*zealand)\b/i,
    strictRPScore: 26,
    chromeDesktopScore: 38,
    excludedFromStandardUK: false
  },
  {
    id: "en-ie",
    label: "English (Ireland)",
    tier: "standard_international",
    bcp47Tags: ["en-ie"],
    descriptorPattern: /\b(ireland|irish)\b/i,
    strictRPScore: 26,
    chromeDesktopScore: 38,
    excludedFromStandardUK: false
  },
  {
    id: "en-in",
    label: "English (India)",
    tier: "standard_international",
    bcp47Tags: ["en-in"],
    descriptorPattern: /\b(india|indian)\b/i,
    strictRPScore: 22,
    chromeDesktopScore: 34,
    excludedFromStandardUK: false
  },
  {
    id: "en-za",
    label: "English (South Africa)",
    tier: "standard_international",
    bcp47Tags: ["en-za"],
    descriptorPattern: /\b(south\s*africa|south\s*african)\b/i,
    strictRPScore: 22,
    chromeDesktopScore: 34,
    excludedFromStandardUK: false
  },
  {
    id: "en-sg",
    label: "English (Singapore)",
    tier: "standard_international",
    bcp47Tags: ["en-sg"],
    descriptorPattern: /\b(singapore)\b/i,
    strictRPScore: 20,
    chromeDesktopScore: 32,
    excludedFromStandardUK: false
  },
  {
    id: "en-ph",
    label: "English (Philippines)",
    tier: "standard_international",
    bcp47Tags: ["en-ph"],
    descriptorPattern: /\b(philippines|filipino)\b/i,
    strictRPScore: 20,
    chromeDesktopScore: 32,
    excludedFromStandardUK: false
  },
  {
    id: "en-jm",
    label: "English (Caribbean / Jamaica)",
    tier: "standard_international",
    bcp47Tags: ["en-jm", "en-029", "en-tt", "en-bb"],
    descriptorPattern: /\b(caribbean|jamaica|jamaican)\b/i,
    strictRPScore: 24,
    chromeDesktopScore: 36,
    excludedFromStandardUK: false
  },
  {
    id: "en",
    label: "English (Generic)",
    tier: "generic_english",
    bcp47Tags: ["en"],
    descriptorPattern: /\benglish\b/i,
    strictRPScore: 15,
    chromeDesktopScore: 25,
    excludedFromStandardUK: false
  }
];

export interface EnglishLanguageClassification {
  readonly isEnglish: boolean;
  readonly profile: EnglishLanguageProfile | null;
  readonly isPrimaryUKOrRP: boolean;
  readonly isExcludedRegional: boolean;
}

export function normalizeBcp47Tag(rawLang: string | undefined | null): string {
  return (rawLang || "").trim().toLowerCase().replace(/_/g, "-");
}

/**
 * Deterministically classifies a voice's language & descriptor against the
 * English language catalog.
 * Step 1: Check excluded regional sub-dialects FIRST (West Midlands / wmids / English WM,
 *         Lancaster, Scotland) so they never masquerade as standard English UK or RP.
 * Step 2: Check exact BCP-47 tag match against ENGLISH_LANGUAGE_CATALOG.
 * Step 3: Check descriptor match against ENGLISH_LANGUAGE_CATALOG for English voices.
 */
export function classifyEnglishLanguage(
  rawLang: string | undefined | null,
  descriptor: string
): EnglishLanguageClassification {
  const lang = normalizeBcp47Tag(rawLang);
  const combined = `${lang} ${descriptor || ""}`;

  // Step 1: Guard against regional sub-dialects (wmids / West Midlands, Lancaster, Scotland)
  for (const regional of EXCLUDED_REGIONAL_ENGLISH_PROFILES) {
    if (
      regional.bcp47Tags.includes(lang) ||
      regional.descriptorPattern.test(combined)
    ) {
      return {
        isEnglish: true,
        profile: regional,
        isPrimaryUKOrRP: false,
        isExcludedRegional: true
      };
    }
  }

  const looksEnglish = lang === "en" || lang.startsWith("en-");
  if (!looksEnglish) {
    return {
      isEnglish: false,
      profile: null,
      isPrimaryUKOrRP: false,
      isExcludedRegional: false
    };
  }

  // Step 2: Exact BCP-47 tag match (e.g. "en-gb-x-rp", "en-gb", "en-us", "en-au", "en-ca")
  for (const profile of ENGLISH_LANGUAGE_CATALOG) {
    if (profile.bcp47Tags.includes(lang)) {
      // Distinguish English RP declared under a plain "en-gb" lang tag by checking descriptor
      if (profile.id === "en-gb" && ENGLISH_LANGUAGE_CATALOG[0].descriptorPattern.test(descriptor)) {
        const rpProfile = ENGLISH_LANGUAGE_CATALOG[0];
        return {
          isEnglish: true,
          profile: rpProfile,
          isPrimaryUKOrRP: true,
          isExcludedRegional: false
        };
      }
      return {
        isEnglish: true,
        profile,
        isPrimaryUKOrRP: profile.tier === "primary_rp" || profile.tier === "primary_uk",
        isExcludedRegional: false
      };
    }
  }

  // Step 3: Descriptor fallback for other English sub-tags (e.g. en-GB-x-..., en-001)
  for (const profile of ENGLISH_LANGUAGE_CATALOG) {
    if (profile.descriptorPattern.test(combined)) {
      return {
        isEnglish: true,
        profile,
        isPrimaryUKOrRP: profile.tier === "primary_rp" || profile.tier === "primary_uk",
        isExcludedRegional: false
      };
    }
  }

  const generic = ENGLISH_LANGUAGE_CATALOG[ENGLISH_LANGUAGE_CATALOG.length - 1];
  return {
    isEnglish: true,
    profile: generic,
    isPrimaryUKOrRP: false,
    isExcludedRegional: false
  };
}
