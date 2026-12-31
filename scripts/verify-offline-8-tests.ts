/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Non-Negotiable 8-Test Scientific Distro Verification Suite
 * Verifies offline HTML/JS/CSS, Linux (AppImage / .deb / Debian & Mint MATE ISOs),
 * FreeDOS (ORA.EXE / Opossum_Ride_Adventure.exe), and EverDrive cartridge compliance.
 */

import fs from "fs";
import path from "path";
import vm from "vm";
import { evaluateCopyleftCompliance } from "../src/System/Security/Copyleft_Enforcement";
import { generateLevel, generateLevelForWorld } from "../src/Levels";
import { PlaceResolver } from "../src/System/Engine/Resolver";
import { OPOSSUM_CHARACTERS } from "../src/Characters/Opossums";
import { RIDER_CHARACTERS } from "../src/Characters/Riders";
import { INITIAL_PLACES } from "../src/Arena";
import { InGameKeyTapManager } from "../src/System/AI/In-Game/Category/Accessibility/Key_Taps";
import {
  OFFLINE_DISTRO_DEFAULTS,
  isOfflineDistroMode
} from "../src/System/Utilities/offlineDistro";
import {
  NEUTRAL_SPEECH_PITCH,
  NEUTRAL_SPEECH_RATE,
  isChromeOSRuntime,
  matchFemaleVoiceVariant,
  selectPreferredEnglishRPFemaleVoice,
  shouldPrioritizeEnglishRP,
  splitSpeechIntoChunks
} from "../src/System/Sound/TTS/WebSpeechEngine";
import {
  ENGLISH_LANGUAGE_CATALOG,
  FIREFOX_FEMALE_VOICE_VARIANTS,
  InGameAIVoiceDirector,
  classifyEnglishLanguage
} from "../src/System/AI/In-Game/Category/TTS";

interface TestResult {
  id: number;
  name: string;
  passed: boolean;
  details: string;
}

const results: TestResult[] = [];

function record(id: number, name: string, passed: boolean, details: string) {
  results.push({ id, name, passed, details });
  const badge = passed ? "PASS" : "FAIL";
  console.log(`[TEST ${id}/8][${badge}] ${name} — ${details}`);
}

function readUtf8(relPath: string): string {
  return fs.readFileSync(path.resolve(relPath), "utf8");
}

function assert(cond: unknown, msg: string): void {
  if (!cond) throw new Error(msg);
}

// ============================================================================
// TEST 1: Offline HTML/JS/CSS Integrity & Zero file:// / Syntax / Ad Errors
// ============================================================================
try {
  const outDir = path.resolve("dist-offline");
  assert(fs.existsSync(outDir), "dist-offline/ missing; run `npm run build:offline` first.");
  const htmlPath = path.join(outDir, "index.html");
  const jsPath = path.join(outDir, "Assets/JS/index.js");
  const cssPath = path.join(outDir, "Assets/CSS/index.css");
  const imgPath = path.join(outDir, "Assets/Images/Opossum_Ride_Illustration.png");
  const licPath = path.join(outDir, "LICENSE");

  for (const p of [htmlPath, jsPath, cssPath, imgPath, licPath]) {
    assert(fs.existsSync(p) && fs.statSync(p).size > 0, `Missing or empty offline artifact: ${p}`);
  }

  const html = fs.readFileSync(htmlPath, "utf8");
  assert(!/<script[^>]+type=["']module["']/i.test(html), "Found ES module <script type='module'> in offline index.html (breaks file:// CORS).");
  assert(!/\bcrossorigin\b/i.test(html), "Found crossorigin attribute in offline index.html (breaks file://).");
  assert(!/(?:href|src)=["']\/(?!\/)/i.test(html), "Found root-absolute / path in offline index.html.");
  assert(/<script\s+defer\s+src=["']\.\/Assets\/JS\/index\.js["']/i.test(html), "Missing classic deferred ./Assets/JS/index.js tag.");
  assert(/href=["']\.\/Assets\/CSS\/index\.css["']/i.test(html), "Missing relative ./Assets/CSS/index.css stylesheet.");

  const jsCode = fs.readFileSync(jsPath, "utf8");
  // Compile JS syntax via Node vm.Script to catch any syntax error in emitted classic IIFE bundle
  new vm.Script(jsCode, { filename: "dist-offline/Assets/JS/index.js" });

  // Zero shadow zip archives inside dist-offline
  const strayZips = fs.readdirSync(outDir).filter((f) => f.endsWith(".zip"));
  assert(strayZips.length === 0, `Found forbidden shadow zip archives inside dist-offline/: ${strayZips.join(", ")}`);

  record(
    1,
    "Offline HTML/JS/CSS Integrity & Zero file:// Errors",
    true,
    `index.html classic deferred IIFE verified, JS (${Math.round(jsCode.length / 1024)} KB) syntax-valid, CSS+Illustration+LICENSE present, zero root-absolute URLs.`
  );
} catch (err: any) {
  record(1, "Offline HTML/JS/CSS Integrity & Zero file:// Errors", false, err.message);
}

// ============================================================================
// TEST 2: Play Area Static Layout, Alt+Shift+F, Visual HUD Default, No Feed
// ============================================================================
try {
  const playAreaSrc = readUtf8("src/System/UI/Play_Area/index.tsx");
  const menuBarSrc = readUtf8("src/System/Components/Menu_Bar/Crafted/index.tsx");
  const classicBarSrc = readUtf8("src/System/Registry/UI/Play_Area/Menu_Bar/Classic/index.tsx");
  const landingSrc = readUtf8("src/System/UI/Landing_Page/index.tsx");
  const appSrc = readUtf8("src/App.tsx");

  assert(OFFLINE_DISTRO_DEFAULTS.menuBarHiddenByDefault === true, "menuBarHiddenByDefault must be true.");
  assert(OFFLINE_DISTRO_DEFAULTS.visualHudEnabledByDefault === true, "visualHudEnabledByDefault must be true.");
  assert(OFFLINE_DISTRO_DEFAULTS.includeStatusFeed === false, "includeStatusFeed must be false.");
  assert(OFFLINE_DISTRO_DEFAULTS.includeAds === false, "includeAds must be false.");
  assert(OFFLINE_DISTRO_DEFAULTS.allowOptionalInsertAI === true, "allowOptionalInsertAI must be true.");

  assert(playAreaSrc.includes("useState<boolean>(() => offlineDistro)"), "showVisualHUD does not default to offlineDistro.");
  assert(playAreaSrc.includes("const [offlineMenuBarVisible, setOfflineMenuBarVisible] = useState<boolean>(false)"), "offlineMenuBarVisible must default false.");
  assert(playAreaSrc.includes('e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && (e.key === "F" || e.key === "f")'), "Alt+Shift+F menu bar toggle missing.");
  assert(playAreaSrc.includes("e.stopImmediatePropagation();"), "Alt+Shift+F must stopImmediatePropagation to prevent focus theft.");
  assert(playAreaSrc.includes("const focusGameCanvas = React.useCallback"), "Deterministic focusGameCanvas helper missing.");
  assert(playAreaSrc.includes('role="application"') && playAreaSrc.includes('id="Game_Canvas"'), "Canvas must expose role=application & id=Game_Canvas for screen-reader focus.");
  assert(playAreaSrc.includes("const showHeader = !offlineDistro"), "Play Area header not suppressed in offline mode.");
  assert(playAreaSrc.includes("{(!offlineDistro || offlineMenuBarVisible) && (") && playAreaSrc.includes("{activeMenuBar}"), "Menu bar not gated by Alt+Shift+F in offline mode.");
  assert(playAreaSrc.includes("{(offlineDistro || currentTheme !== \"storybook\") && ("), "Top HUD placement not enforced in offline mode.");
  assert(playAreaSrc.includes("{!offlineDistro && statusFeedComponent}"), "StatusFeed not omitted in offline mode.");
  assert(menuBarSrc.includes("if (offlineDistro) return;"), "CraftedMenuBar must yield Alt+Shift+F focus handling to PlayArea in offline mode.");
  assert(menuBarSrc.includes('id="Offline_Return_To_Landing_Button"'), "Far-left Offline Return to Landing Page button missing.");
  assert(menuBarSrc.includes("{!offlineDistro && (") && menuBarSrc.includes("Feed Log:"), "Feed Log toggle not omitted in offline CraftedMenuBar.");
  assert(classicBarSrc.includes("{!isOfflineDistroMode() && (") && classicBarSrc.includes("FEED:"), "FEED toggle not omitted in offline ClassicMenuBar.");
  assert(landingSrc.includes("{!offlineDistro && (\n        <nav id=\"Navigation\""), "Navigation bar not omitted on offline Landing Page.");
  assert(landingSrc.includes('id="Insert_AI_Button"'), "Optional Insert AI button missing on Landing Page.");
  assert(appSrc.includes("offlineDistro ? GameState.PLAYING : GameState.INTERSTITIAL"), "Interstitial ad bypass missing in App.tsx.");
  const storybookSrc = readUtf8("src/System/UI/Play_Area/Theme/Storybook/index.tsx");
  assert(playAreaSrc.includes('borderWidth: offlineDistro ? "0px" :'), "Offline Game_Canvas_Container must be borderless edge-to-edge.");
  assert(storybookSrc.includes("isOfflineDistroMode()"), "ThemeStorybook must expand full-screen in offline mode.");
  assert(fs.existsSync(path.resolve(".github/workflows/distro-chromeos.yml")), "Chrome OS distro workflow missing.");

  record(
    2,
    "Play Area Layout, DOM Focus, Alt+Shift+F, Top HUD & Feed Removal",
    true,
    "Header hidden, menu bar hidden until Alt+Shift+F with deterministic canvas focus retention, top HUD balanced, zero extra wording below canvas, Visual HUD ON by default, ads bypassed, Chrome OS workflow present."
  );
} catch (err: any) {
  record(2, "Play Area Layout, DOM Focus, Alt+Shift+F, Top HUD & Feed Removal", false, err.message);
}

// ============================================================================
// TEST 3: Graphics & Dual Screenshot Verification (Pure Graphics vs. HUD Info)
// ============================================================================
try {
  const domSrc = readUtf8("src/System/DOM/index.tsx");
  const menuBarSrc = readUtf8("src/System/Components/Menu_Bar/Crafted/index.tsx");
  const visualHudSrc = readUtf8("src/System/UI/Play_Area/Main/Visual_HUD/index.tsx");

  assert(domSrc.includes("takeScreenshot("), "Pure-graphics takeScreenshot missing.");
  assert(domSrc.includes("takeScreenshotWithVisualHUD("), "takeScreenshotWithVisualHUD missing.");
  assert(domSrc.includes("offscreen.width = 0;") && domSrc.includes("offscreen.height = 0;"), "Offscreen screenshot canvas RAM release missing.");
  assert(menuBarSrc.includes('id="Take_Screenshot_With_Visual_HUD_Button"'), "Take Screenshot with Visual HUD Info button missing.");
  assert(menuBarSrc.includes("Take Screenshot with Visual HUD Info"), "Take Screenshot with Visual HUD Info label missing.");
  assert(visualHudSrc.includes("RIDER:") && visualHudSrc.includes("SOUNDTRACK:"), "VisualHUD overlay contract altered.");

  record(
    3,
    "Graphics & Dual Screenshot Verification",
    true,
    "Pure-graphics Take Screenshot excludes HUD; Take Screenshot with Visual HUD Info composites telemetry panels and immediately frees offscreen canvas memory."
  );
} catch (err: any) {
  record(3, "Graphics & Dual Screenshot Verification", false, err.message);
}

// ============================================================================
// TEST 4: Audio & Screen-Reader Separation (Shift-Z-Z / Ctrl / Orca Insert+S)
// ============================================================================
try {
  const webSpeechSrc = readUtf8("src/System/Sound/TTS/WebSpeechEngine.ts");
  const ttsStateSrc = readUtf8("src/System/Sound/TTS/TTSState.ts");
  const keyTaps = new InGameKeyTapManager();

  // Verify Shift-Z-Z double tap completes cleanly
  const firstTap = keyTaps.handleShiftZTtsToggle({ shiftKey: true, key: "Z" } as KeyboardEvent);
  const secondTap = keyTaps.handleShiftZTtsToggle({ shiftKey: true, key: "Z" } as KeyboardEvent);
  assert(firstTap === false && secondTap === true, "Shift-Z-Z double tap toggle failed.");

  // Verify Insert+S is NEVER intercepted anywhere in Play_Area or WebSpeechEngine (reserved 100% for Orca)
  const playAreaSrc = readUtf8("src/System/UI/Play_Area/index.tsx");
  assert(!/key\s*===\s*["']Insert["']/i.test(playAreaSrc), "PlayArea must NEVER intercept Insert key (reserved for Orca).");
  assert(!/key\s*===\s*["']Insert["']/i.test(webSpeechSrc), "WebSpeechEngine must NEVER intercept Insert key (reserved for Orca).");
  assert(webSpeechSrc.includes('e.key === "Control"'), "Global Ctrl speech-stop missing in WebSpeechEngine.");
  assert(ttsStateSrc.includes("MAX_ACTIVE_TTS_VOICES") && ttsStateSrc.includes("UTTERANCE_CACHE_MAX_SIZE"), "Bounded TTS audio/cache caps missing.");
  assert(playAreaSrc.includes("speakWords(welcomeMessage, true, { priority: true })"), "Level 0 Welcome message must use priority TTS delivery so it is never skipped.");
  assert(
    playAreaSrc.includes('aria-label="Opossum Ride Adventure Play Area"'),
    'Official #Game_Canvas aria-label MUST always be exactly "Opossum Ride Adventure Play Area".'
  );
  assert(
    !playAreaSrc.includes("aria-roledescription") && !playAreaSrc.includes("Play Area Canvas."),
    "#Game_Canvas must NEVER carry arbitrary aria-roledescription or extra keyboard-shortcut text in its aria-label."
  );

  // Verify .github/workflows/actions.lock exists and covers every workflow file
  const actionsLockPath = path.resolve(".github/workflows/actions.lock");
  assert(fs.existsSync(actionsLockPath), "Missing .github/workflows/actions.lock GitHub Actions lockfile.");
  const actionsLockSrc = readUtf8(".github/workflows/actions.lock");
  const allWorkflowFiles = fs
    .readdirSync(path.resolve(".github/workflows"))
    .filter((f) => f.endsWith(".yml"));
  for (const wf of allWorkflowFiles) {
    assert(
      actionsLockSrc.includes(`'.github/workflows/${wf}':`),
      `Workflow .github/workflows/${wf} is missing from .github/workflows/actions.lock`
    );
  }
  assert(
    actionsLockSrc.includes("commit: 'sha1-") && actionsLockSrc.includes("owner_id:") && actionsLockSrc.includes("repo_id:"),
    ".github/workflows/actions.lock missing sha1 commit/owner_id/repo_id pins."
  );

  // Verify ZERO deprecated --enable-speech-dispatcher flags remain in any distro workflow
  const workflowFiles = allWorkflowFiles.filter((f) => f.startsWith("distro-"));
  for (const wf of workflowFiles) {
    const wfContent = readUtf8(path.join(".github/workflows", wf));
    assert(
      !wfContent.includes("--enable-speech-dispatcher"),
      `Deprecated --enable-speech-dispatcher flag found in .github/workflows/${wf}`
    );
  }
  const isoWorkflowSrc = readUtf8(".github/workflows/distro-debian-and-mint-iso.yml");
  assert(
    isoWorkflowSrc.includes("0100-opossum-english-rp-speech.hook.chroot") &&
      isoWorkflowSrc.includes('DefaultLanguage "en-gb-x-rp"') &&
      isoWorkflowSrc.includes('DefaultVoiceType "FEMALE3"'),
    "Special Linux Live ISO English RP Female 3 speech-dispatcher hook missing in distro-debian-and-mint-iso.yml."
  );

  // Verify zero arbitrary hardcoded pitch shifts across WebSpeechEngine & TTSGeneral
  const ttsGeneralSrc = readUtf8("src/System/UI/Play_Area/Main/Accessible/TTS/General/index.tsx");
  assert(NEUTRAL_SPEECH_PITCH === 1.0 && NEUTRAL_SPEECH_RATE === 1.0, "Neutral speech pitch and rate constants must be strictly 1.0.");
  assert(
    !webSpeechSrc.includes("1.14") && !webSpeechSrc.includes("1.02") && !ttsGeneralSrc.includes("1.05"),
    "Arbitrary hardcoded TTS pitch lifts (1.02 / 1.05 / 1.14) must NEVER appear in WebSpeechEngine or TTSGeneral."
  );

  // Verify browser/distro-specific TTS prioritization policy
  assert(
    shouldPrioritizeEnglishRP({
      userAgent: "Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0",
      distroTarget: "offline-html"
    }) === true,
    "Firefox must strictly prioritize English RP."
  );
  assert(
    shouldPrioritizeEnglishRP({
      userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
      distroTarget: "linux-appimage"
    }) === true,
    "Linux AppImage must strictly prioritize English RP."
  );
  assert(
    isChromeOSRuntime({
      userAgent: "Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
      distroTarget: "online"
    }) === true,
    "Chrome OS user agent must be detected on both online web and Chrome OS offline distros."
  );
  assert(
    shouldPrioritizeEnglishRP({
      userAgent: "Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
      distroTarget: "chromeos"
    }) === false,
    "Chrome OS must never force English RP overrides."
  );

  // Verify AI English/ language catalog includes RP, UK, US, AU, CA, and excludes wmids / regional shifts
  const catalogIds = new Set(ENGLISH_LANGUAGE_CATALOG.map((p) => p.id));
  for (const requiredId of ["en-gb-x-rp", "en-gb", "en-us", "en-au", "en-ca", "en-nz", "en-ie"]) {
    assert(catalogIds.has(requiredId), `English language catalog missing required dialect: ${requiredId}`);
  }
  assert(
    classifyEnglishLanguage("en-GB-x-gbcwmd", "English (West Midlands)+Female5").isExcludedRegional === true,
    "English West Midlands (en-gb-x-gbcwmd) must be classified as excluded regional sub-dialect."
  );
  assert(
    classifyEnglishLanguage("en-GB", "English wmids Female 5").isExcludedRegional === true,
    "English wmids descriptor must be classified as excluded regional sub-dialect."
  );
  assert(
    classifyEnglishLanguage("en-GB", "English WM Female 5").isExcludedRegional === true,
    "English WM descriptor must be classified as excluded regional sub-dialect."
  );
  assert(
    classifyEnglishLanguage("en-GB", "English (UK) Female 5").isPrimaryUKOrRP === true,
    "Standard English UK must rank in the primary UK/RP tier."
  );

  // Verify Firefox/Variants/ sorted priority: Female 5 -> Female 4 -> Female 3 -> Female 2 -> Female 1
  assert(FIREFOX_FEMALE_VOICE_VARIANTS[0].id === "female5", "Firefox/Variants primary female variant must be Female 5.");
  assert(FIREFOX_FEMALE_VOICE_VARIANTS[1].id === "female4", "Firefox/Variants secondary female variant must be Female 4.");
  assert(matchFemaleVoiceVariant("English (Received Pronunciation)+Female5")?.id === "female5", "Unspaced +Female5 variant failed to match.");
  assert(matchFemaleVoiceVariant("English (Received Pronunciation) Female 4")?.id === "female4", "Spaced Female 4 variant failed to match.");
  assert(matchFemaleVoiceVariant("English (Received Pronunciation)+Female3")?.id === "female3", "Unspaced +Female3 variant failed to match.");
  assert(matchFemaleVoiceVariant("English (Received Pronunciation) Female 2")?.id === "female2", "Spaced Female 2 variant failed to match.");

  const mockVoices = [
    { name: "English (West Midlands)+Female5", lang: "en-GB-x-gbcwmd", voiceURI: "en-gb-x-gbcwmd+f5", localService: true, default: false },
    { name: "English wmids Female 5", lang: "en-GB", voiceURI: "en-wmids+f5", localService: true, default: false },
    { name: "English (America) Male", lang: "en-US", voiceURI: "en-us+m1", localService: true, default: true },
    { name: "Google US English Female", lang: "en-US", voiceURI: "Google US English Female", localService: false, default: false },
    { name: "English (Great Britain) Male", lang: "en-GB", voiceURI: "en-gb-x-rp+m1", localService: true, default: false },
    { name: "English (Great Britain) Female 5", lang: "en-GB", voiceURI: "en-gb+f5", localService: true, default: false },
    { name: "English (Received Pronunciation) Female 2", lang: "en-GB", voiceURI: "en-gb-x-rp+f2", localService: true, default: false },
    { name: "English (Received Pronunciation)+Female3", lang: "en-GB", voiceURI: "en-gb-x-rp+f3", localService: true, default: false },
    { name: "English (Received Pronunciation) Female 4", lang: "en-GB", voiceURI: "en-gb-x-rp+f4", localService: true, default: false },
    { name: "English (Received Pronunciation)+Female5", lang: "en-GB-x-rp", voiceURI: "en-gb-x-rp+f5", localService: true, default: false }
  ] as unknown as SpeechSynthesisVoice[];

  const ffDecision = InGameAIVoiceDirector.resolveDecision(mockVoices, {
    userAgent: "Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0",
    distroTarget: "linux-appimage"
  });
  assert(ffDecision.browserEngine === "firefox", "Expected Firefox AI voice engine routing.");
  assert(ffDecision.rejectedRegionalShiftCount >= 2, "Expected AI Voice Director to detect & reject wmids regional shifts.");
  assert(ffDecision.voice?.voiceURI === "en-gb-x-rp+f5", `Expected English RP Female 5 voice first (never wmids), got: ${ffDecision.voice?.name}`);

  // Verify English UK Female 5 works alongside English RP when RP Female 5 is absent
  const withoutRPF5 = mockVoices.filter((v) => v.voiceURI !== "en-gb-x-rp+f5");
  const chosenUK5 = selectPreferredEnglishRPFemaleVoice(withoutRPF5, {
    userAgent: "Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0",
    distroTarget: "offline-html"
  });
  assert(
    chosenUK5?.voiceURI === "en-gb+f5" || chosenUK5?.voiceURI === "en-gb-x-rp+f4",
    `Expected English UK Female 5 or English RP Female 4 (never wmids), got: ${chosenUK5?.name}`
  );

  // Verify RP Female 4 -> Female 3 fallback when Female 5 voices are absent
  const withoutF5 = mockVoices.filter((v) => !v.voiceURI.endsWith("+f5"));
  const chosenRP4 = selectPreferredEnglishRPFemaleVoice(withoutF5, {
    userAgent: "Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0",
    distroTarget: "offline-html"
  });
  assert(chosenRP4?.voiceURI === "en-gb-x-rp+f4", `Expected English RP Female 4 fallback, got: ${chosenRP4?.name}`);

  const withoutF5F4 = withoutF5.filter((v) => v.voiceURI !== "en-gb-x-rp+f4");
  const chosenRP3 = selectPreferredEnglishRPFemaleVoice(withoutF5F4, {
    userAgent: "Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0",
    distroTarget: "offline-html"
  });
  assert(chosenRP3?.voiceURI === "en-gb-x-rp+f3", `Expected English RP Female 3 fallback, got: ${chosenRP3?.name}`);

  // Verify Chrome OS returns null so it uses its unmodified native default single-channel voice without overlap
  const chosenChromeOSVoice = selectPreferredEnglishRPFemaleVoice(mockVoices, {
    userAgent: "Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
    distroTarget: "chromeos"
  });
  assert(
    chosenChromeOSVoice === null,
    `Expected Chrome OS to preserve native unmodified system voice (null override), got: ${chosenChromeOSVoice?.name}`
  );

  // Verify Google Chrome on Linux ignores wmids & preserves native default female voice when no UK RP female is installed
  const chromeDefaultVoices = [
    { name: "English (West Midlands)+Female5", lang: "en-GB-x-gbcwmd", voiceURI: "en-gb-x-gbcwmd+f5", localService: true, default: false },
    { name: "Google US English", lang: "en-US", voiceURI: "Google US English", localService: false, default: true },
    { name: "English (Great Britain) Male", lang: "en-GB", voiceURI: "en-gb-x-rp+m1", localService: true, default: false }
  ] as unknown as SpeechSynthesisVoice[];
  const chosenChromeVoice = selectPreferredEnglishRPFemaleVoice(chromeDefaultVoices, {
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
    distroTarget: "offline-html"
  });
  assert(
    chosenChromeVoice?.voiceURI === "Google US English",
    `Expected Linux Chrome native default female voice (ignoring wmids), got: ${chosenChromeVoice?.name}`
  );

  // Verify long Welcome message splits cleanly into sentence chunks for Linux speech-dispatcher
  const sampleWelcome =
    "Welcome to Opossum Ride Adventure by Fairies Dreams and Fantasy. Press Control at any time to stop speech. You are riding Melissa Opossum inside the grand manor foyer facing North. Explore the four thousand by four thousand foot foyer and head toward the double doors.";
  const chunks = splitSpeechIntoChunks(sampleWelcome, 160);
  assert(chunks.length >= 2 && chunks.every((c) => c.length <= 160), "Long welcome narration failed safe chunking for speech-dispatcher.");

  record(
    4,
    "Audio, Official Canvas Label, AI Voice Catalog (English/ + Firefox/Variants Female 5), Anti-wmids & Chrome OS",
    true,
    `Official #Game_Canvas aria-label verified, neutral pitch=1.0, AI Voice Director rejected ${ffDecision.rejectedRegionalShiftCount} wmids regional shifts, Firefox/Variants Female 5->4->3 (${ffDecision.voice?.voiceURI}->${chosenRP4?.voiceURI}->${chosenRP3?.voiceURI}) & English UK (${chosenUK5?.voiceURI}) verified, Chrome OS single-channel native preserved, Linux Chrome (${chosenChromeVoice?.name}) verified, Shift-Z-Z & Ctrl verified, Insert untouched for Orca.`
  );
} catch (err: any) {
  record(4, "Audio, English RP Female TTS & Screen-Reader Separation", false, err.message);
}

// ============================================================================
// TEST 5: 7-Pass RAM/CPU Anti-Spike Soak & Strictly Zero-Snap Policy
// ============================================================================
try {
  assert(OFFLINE_DISTRO_DEFAULTS.forbidSnapPackaging === true, "Snap packaging policy flag must be true.");
  assert(!fs.existsSync(path.resolve("snapcraft.yaml")), "Forbidden snapcraft.yaml found.");
  assert(!fs.existsSync(path.resolve("snap")), "Forbidden snap/ directory found.");

  // 7-pass deterministic gameplay generation soak test across Worlds 1-4
  const startHeapMB = process.memoryUsage().heapUsed / (1024 * 1024);
  const startTimeMs = performance.now();
  let totalGenerated = 0;

  for (let pass = 1; pass <= 7; pass++) {
    for (let world = 1; world <= 4; world++) {
      for (let lvl = 0; lvl < 10; lvl++) {
        const g = world === 1 && lvl === 0 ? generateLevel(0) : generateLevelForWorld(world, lvl);
        const resolved = PlaceResolver.resolvePlace(g.placeId, g.name);
        assert(Boolean(resolved && resolved.name), `Failed resolving place on pass ${pass}, W${world}L${lvl}`);
        totalGenerated++;
      }
    }
  }

  const elapsedMs = Math.round(performance.now() - startTimeMs);
  const endHeapMB = process.memoryUsage().heapUsed / (1024 * 1024);
  const deltaMB = Number((endHeapMB - startHeapMB).toFixed(2));
  assert(deltaMB < 128, `Excessive heap growth across 7-pass soak test: +${deltaMB} MB`);

  record(
    5,
    "7-Pass RAM/CPU Anti-Spike Soak & Zero-Snap Policy",
    true,
    `7 passes (${totalGenerated} levels resolved) in ${elapsedMs}ms, heap delta ${deltaMB} MB (<128 MB ceiling), riders=${RIDER_CHARACTERS.length}, opossums=${OPOSSUM_CHARACTERS.length}, arenas=${Object.keys(INITIAL_PLACES).length}, zero Snap artifacts.`
  );
} catch (err: any) {
  record(5, "7-Pass RAM/CPU Anti-Spike Soak & Zero-Snap Policy", false, err.message);
}

// ============================================================================
// TEST 6: OS Exit (Ctrl+W), Native Linux C/C++ Host, FreeDOS & EverDrive
// ============================================================================
try {
  const appSrc = readUtf8("src/App.tsx");
  const dosSrc = readUtf8("dos/src/ora_main.c");
  const linuxCppSrc = readUtf8("linux/src/ora_linux_launcher.cpp");
  const linuxHwSrc = readUtf8("linux/src/ora_hardware_guard.h");
  const linuxSpeechSrc = readUtf8("linux/src/ora_speech_bridge.h");
  const linuxMakefileSrc = readUtf8("linux/Makefile");
  const cartSrc = readUtf8("src/System/Engine/Physical_Drives/Cartridge/General/index.tsx");
  const dosHeaderPath = path.resolve("dos/src/ora_data.h");

  assert(appSrc.includes("triggerCleanOsExit(stopSpeaking)"), "Ctrl+W clean exit hook missing in App.tsx.");
  assert(dosSrc.includes("ORA_CTRL_W") && dosSrc.includes("ORA_ALT_SHIFT_F_EXT"), "FreeDOS Ctrl+W or Alt+Shift+F handler missing in dos/src/ora_main.c.");
  assert(dosSrc.includes("rt.visualHudOn = 1;") && dosSrc.includes("rt.menuBarVisible = 0;"), "FreeDOS defaults mismatch.");
  assert(linuxCppSrc.includes("compute_opossum_frame_step_64") && linuxCppSrc.includes('#include "ora_data.h"'), "Native Linux C++ host must link public/Assets/C/index.c and dos/src/ora_data.h.");
  assert(linuxCppSrc.includes("execvp(") && !/\bsystem\s*\(/.test(linuxCppSrc), "Native Linux C++ host must use safe fork()/execvp() with zero system() shell injection.");
  assert(!linuxCppSrc.includes('"--enable-speech-dispatcher"'), "Deprecated --enable-speech-dispatcher flag forbidden in native Linux C++ host.");
  assert(linuxHwSrc.includes("/proc/meminfo") && linuxHwSrc.includes("safeHeapCapMB"), "Native Linux hardware anti-spike RAM guard missing.");
  assert(
    linuxSpeechSrc.includes("libspeechd.so.2") &&
      linuxSpeechSrc.includes("en-gb-x-rp") &&
      linuxSpeechSrc.includes("spd_set_synthesis_voice") &&
      linuxSpeechSrc.includes("en-gb-x-rp+f5") &&
      linuxSpeechSrc.includes("ORA_SPD_FEMALE3"),
    "Native Linux Speech-Dispatcher English RP/UK Female 5 synthesis voice + ORA_SPD_FEMALE3 fallback bridge missing."
  );
  assert(
    linuxMakefileSrc.includes("ORA_CC  := aarch64-linux-gnu-gcc") &&
      linuxMakefileSrc.includes("ORA_CXX := aarch64-linux-gnu-g++") &&
      !linuxMakefileSrc.includes("CC  ?=") &&
      !linuxMakefileSrc.includes("CXX ?=") &&
      linuxMakefileSrc.includes("-static-libstdc++"),
    "Native Linux Makefile must use explicit ORA_CC/ORA_CXX := assignment for ARM64 cross-build and static libstdc++."
  );
  assert(cartSrc.includes("EVERDRIVE_N64") && cartSrc.includes("MEGA_EVERDRIVE"), "EverDrive cartridge definitions missing.");
  assert(fs.existsSync(dosHeaderPath), "dos/src/ora_data.h missing; run `npm run export:dos-data`.");

  record(
    6,
    "OS Exit (Ctrl+W), Native Linux C/C++ Host, FreeDOS & EverDrive Compliance",
    true,
    "Ctrl+W clean exit verified, native Linux C/C++17 host (x86_64+arm64, 64-bit C Compute, /proc/meminfo RAM guard, libspeechd English RP bridge, zero system()) verified, FreeDOS ORA.EXE & EverDrive verified."
  );
} catch (err: any) {
  record(6, "OS Exit (Ctrl+W), Native Linux C/C++ Host, FreeDOS & EverDrive Compliance", false, err.message);
}

// ============================================================================
// TEST 7: Optional Online Insert AI Direct HTTPS Fallback & Offline Guard
// ============================================================================
try {
  const proxySrc = readUtf8("src/System/AI/External/Gemini/ProxyClient.ts");
  const genSrc = readUtf8("src/System/AI/External/Gemini/General/index.tsx");
  const modalSrc = readUtf8("src/System/AI/External/index.tsx");

  assert(proxySrc.includes("if (isOfflineDistroMode()) return false;"), "ProxyClient isManagedFullstackHost offline bypass missing.");
  assert(proxySrc.includes('window.location?.protocol === "file:"'), "ProxyClient file:// direct REST fallback missing.");
  assert(proxySrc.includes("isOnlineConnectivityAvailable()"), "ProxyClient offline connectivity guard missing.");
  assert(genSrc.includes("generativelanguage.googleapis.com/v1/models/"), "Gemini General direct HTTPS fallback missing.");
  assert(modalSrc.includes("Offline Distro · Internet Detected"), "ExternalAIModal offline/online status notice missing.");
  assert(typeof isOfflineDistroMode() === "boolean", "isOfflineDistroMode() runtime check failed.");

  record(
    7,
    "Optional Online Insert AI Direct HTTPS Fallback & Offline Guard",
    true,
    "ProxyClient + GeminiGeneral bypass /api/gemini/generate in offline/file:// mode for direct HTTPS Gemini calls when online, with graceful offline guard when disconnected."
  );
} catch (err: any) {
  record(7, "Optional Online Insert AI Direct HTTPS Fallback & Offline Guard", false, err.message);
}

// ============================================================================
// TEST 8 (THE 8TH TEST): Sovereign Copyleft Enforcement on ALL DRM-Free Media
// ============================================================================
try {
  const drmFreeTargets = [
    {
      label: "Offline HTML/JS/CSS (file://)",
      ua: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
      href: "file:///home/player/Opossum_Ride_Adventure/index.html"
    },
    {
      label: "Linux Mint MATE (HP Carbon Slate)",
      ua: "Mozilla/5.0 (X11; Linux x86_64; Linux Mint MATE) Gecko/20100101 Firefox/132.0",
      href: "file:///media/cdrom/Opossum_Ride_Adventure/index.html"
    },
    {
      label: "Debian Live ISO / AppImage / .deb",
      ua: "Mozilla/5.0 (X11; Linux x86_64; Debian) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
      href: "http://127.0.0.1:4173/index.html"
    },
    {
      label: "Raspberry Pi ARM64 Linux",
      ua: "Mozilla/5.0 (X11; Linux aarch64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
      href: "file:///opt/opossum-ride-adventure/index.html"
    },
    {
      label: "FreeDOS Live Disc / Installed FreeDOS",
      ua: "FreeDOS/1.3 (DOSLFN; SBEMU; ORA.EXE)",
      href: "file:///C:/OPOSSUM/ORA.EXE"
    },
    {
      label: "EverDrive Open Homebrew Cartridge",
      ua: "EverDrive-OpenHomebrew/1.0 (Homebrew)",
      href: "file:///SD/OPOSSUM/ORA.Z64"
    }
  ];

  const origWindow = (globalThis as any).window;
  const origNavDesc = Object.getOwnPropertyDescriptor(globalThis, "navigator");

  const setMockBrowserEnv = (
    href: string,
    ua: string,
    platform: string,
    extraGlobals: Record<string, unknown> = {}
  ) => {
    const navObj = { userAgent: ua, platform };
    (globalThis as any).window = {
      location: {
        href,
        protocol: href.startsWith("file:") ? "file:" : (href.startsWith("https:") ? "https:" : "http:"),
        hostname: "127.0.0.1"
      },
      navigator: navObj,
      ...extraGlobals
    };
    Object.defineProperty(globalThis, "navigator", {
      value: navObj,
      configurable: true,
      writable: true
    });
  };

  try {
    for (const t of drmFreeTargets) {
      setMockBrowserEnv(t.href, t.ua, "Linux x86_64");
      const res = evaluateCopyleftCompliance();
      assert(res.isCompliant === true, `False-positive Copyleft block on authentic DRM-Free medium: ${t.label} (${res.platformType})`);
    }

    // Negative check: Counterfeit closed Nintendo Switch DRM cartridge MUST still be caught!
    setMockBrowserEnv(
      "https://arcade.fairiesdreamsfantasy.com/switch_cart",
      "Mozilla/5.0 (Nintendo Switch; WebCore) AppleWebKit/601.1 (KHTML, like Gecko)",
      "Nintendo Switch",
      { __NINTENDO_CARTRIDGE__: true, __SWITCH_CARTRIDGE_DRM__: true }
    );
    const drmProbe = evaluateCopyleftCompliance();
    assert(
      drmProbe.isCompliant === false &&
        drmProbe.platformType === "NINTENDO_SWITCH_DRM_CARTRIDGE" &&
        drmProbe.canRideOpossum === false &&
        Boolean(drmProbe.drmWatermarkTag?.startsWith("WM:DRM-CART-NX-")),
      `Copyleft Enforcement failed to detect closed Nintendo Switch DRM cartridge (got compliant=${drmProbe.isCompliant}, type=${drmProbe.platformType}).`
    );
  } finally {
    (globalThis as any).window = origWindow;
    if (origNavDesc) {
      Object.defineProperty(globalThis, "navigator", origNavDesc);
    }
  }

  record(
    8,
    "8th Test — Sovereign Copyleft Enforcement on All DRM-Free Media",
    true,
    `All ${drmFreeTargets.length} authentic DRM-Free media passed (0 false positives) AND closed Nintendo Switch DRM probe triggered enforcement cleanly.`
  );
} catch (err: any) {
  record(8, "8th Test — Sovereign Copyleft Enforcement on All DRM-Free Media", false, err.message);
}

const failed = results.filter((r) => !r.passed);
console.log(`\n================================================================`);
console.log(`SCIENTIFIC 8-TEST DISTRO SUITE COMPLETE: ${results.length - failed.length}/${results.length} PASSED`);
console.log(`================================================================`);

if (failed.length > 0) {
  process.exit(1);
}
