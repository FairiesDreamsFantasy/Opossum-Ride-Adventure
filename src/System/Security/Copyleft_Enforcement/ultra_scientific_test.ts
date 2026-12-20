/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * Ultra-Scientific Test Suite for Opossum Ride Adventure Copyleft Enforcement
 * & Pirated Switch DRM Cartridge Degradation Modules.
 *
 * Validates:
 *  - Original 6 compliance, Switch DRM cartridge, Server-Side DRM, Optical Disc DRM,
 *    Homebrew exemption, and 24"/12" generic gray opossum scaling tests.
 *  - Browser-free optical discs, OEM homebrew discs, writable CD-R/DVD-R/BD-R/M-DISC,
 *    legitimate digital copies, FreeDOS / Linux Mint / privacy browsers, BIOS types,
 *    modded consoles, WebAssembly 1.0 module parity, and Opossum-isolated Switch
 *    degradation invariants (Josh/Simone/Joseph/Susan, Babylonian carriage, 100x100 ft
 *    Christian home, Prayer & Hymn Hall replacing Tea Room, 13 Christian path levels,
 *    +30% feral pigs, boosted moose & monkey riders, and bottom-left DRM-only watermark).
 */

import {
  evaluateCopyleftCompliance,
  PIRATED_SWITCH_CARTRIDGE_CONFIG,
  DEGRADED_REPLACEMENT_CHARACTERS,
  getDegradedCharacterSpec,
  LEVEL_1_FAIRY_SIGN_CONTENT,
  OFFICIAL_DRM_FREE_URL
} from "./General";
import {
  isPiratedSwitchCartridge,
  buildCopyleftWasmBinary,
  isWasmCopyleftEngineActive,
  computeFnv1aViaWasm,
  evaluateComplianceViaWasm,
  WASM_VEC_CLOSED_CONSOLE_SDK,
  captureRuntimeSnapshot,
  classifyOpenBrowserAndOS,
  assessFirmwareAndBIOS,
  buildDegradedPathEntities,
  OPOSSUM_WATERMARK_CORNER
} from "./index";

export interface TestResult {
  testName: string;
  passed: boolean;
  message: string;
}

export function runUltraScientificCopyleftTests(): TestResult[] {
  const results: TestResult[] = [];

  const originalWindowDesc = Object.getOwnPropertyDescriptor(globalThis, "window");
  const originalNavigatorDesc = Object.getOwnPropertyDescriptor(globalThis, "navigator");

  const mockEnv = (
    userAgent: string,
    winProps: Record<string, any>,
    href: string,
    protocol: string = "https:",
    platform: string = "Win32"
  ) => {
    Object.defineProperty(globalThis, "window", {
      value: {
        location: { href, protocol },
        ...winProps
      },
      configurable: true,
      writable: true
    });
    Object.defineProperty(globalThis, "navigator", {
      value: {
        userAgent,
        platform
      },
      configurable: true,
      writable: true
    });
  };

  const cleanupEnv = () => {
    if (originalWindowDesc) {
      Object.defineProperty(globalThis, "window", originalWindowDesc);
    } else {
      delete (globalThis as any).window;
    }
    if (originalNavigatorDesc) {
      Object.defineProperty(globalThis, "navigator", originalNavigatorDesc);
    } else {
      delete (globalThis as any).navigator;
    }
  };

  // Test 1: Standard open browser environment (compliant)
  try {
    mockEnv(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0",
      {},
      "https://arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/",
      "https:"
    );
    const res1 = evaluateCopyleftCompliance();
    results.push({
      testName: "Standard Open Browser Compliance",
      passed: res1.isCompliant && res1.platformType === "PC_OPEN_BROWSER",
      message: `Passed: Platform is ${res1.platformType}, compliant=${res1.isCompliant}`
    });
  } catch (e: any) {
    results.push({ testName: "Standard Open Browser Compliance", passed: false, message: e.message });
  } finally {
    cleanupEnv();
  }

  // Test 2: Nintendo Switch DRM Cartridge environment
  try {
    mockEnv(
      "Mozilla/5.0 (Nintendo Switch; WebCore) AppleWebKit/601.1 (KHTML, like Gecko)",
      { __NINTENDO_CARTRIDGE__: true, __SWITCH_CARTRIDGE_DRM__: true },
      "https://arcade.fairiesdreamsfantasy.com/switch_cart",
      "https:"
    );
    const res2 = evaluateCopyleftCompliance();
    results.push({
      testName: "Nintendo Switch DRM Cartridge Detection",
      passed:
        !res2.isCompliant &&
        res2.platformType === "NINTENDO_SWITCH_DRM_CARTRIDGE" &&
        res2.canRideOpossum === false &&
        Boolean(res2.drmWatermarkTag?.startsWith("WM:DRM-CART-NX-")),
      message: `Passed: Detected ${res2.platformType}, tag=${res2.drmWatermarkTag}`
    });
  } catch (e: any) {
    results.push({ testName: "Nintendo Switch DRM Cartridge Detection", passed: false, message: e.message });
  } finally {
    cleanupEnv();
  }

  // Test 3: Server-Side DRM & Remote License Wall detection
  try {
    mockEnv("Mozilla/5.0", { __SERVER_DRM__: true }, "https://malicious-drm-server.com/play", "https:");
    const res3 = evaluateCopyleftCompliance();
    results.push({
      testName: "Server-Side DRM Detection",
      passed: !res3.isCompliant && res3.platformType === "SERVER_SIDE_DRM",
      message: `Passed: Detected ${res3.platformType}`
    });
  } catch (e: any) {
    results.push({ testName: "Server-Side DRM Detection", passed: false, message: e.message });
  } finally {
    cleanupEnv();
  }

  // Test 4: Physical Optical Disc DRM infection detection
  try {
    mockEnv("Mozilla/5.0", { __SECURE_DISC__: true }, "file:///cdrom/game/index.html", "file:");
    const res4 = evaluateCopyleftCompliance();
    results.push({
      testName: "Physical Optical Disc DRM Detection",
      passed: !res4.isCompliant && res4.platformType === "PHYSICAL_OPTICAL_DISC_DRM",
      message: `Passed: Detected ${res4.platformType}`
    });
  } catch (e: any) {
    results.push({ testName: "Physical Optical Disc DRM Detection", passed: false, message: e.message });
  } finally {
    cleanupEnv();
  }

  // Test 5: Authorized Homebrew Device exception verification
  try {
    mockEnv(
      "Mozilla/5.0 (Nintendo Switch; HomebrewMenu) RetroArch",
      { __FDF_HOMEBREW_AUTHENTICATED__: true },
      "https://local/homebrew",
      "https:"
    );
    const res5 = evaluateCopyleftCompliance();
    results.push({
      testName: "Authorized Homebrew Device Compliance",
      passed: res5.isCompliant && res5.platformType === "HOMEBREW_DEVICE",
      message: `Passed: Homebrew compliant=${res5.isCompliant}`
    });
  } catch (e: any) {
    results.push({ testName: "Authorized Homebrew Device Compliance", passed: false, message: e.message });
  } finally {
    cleanupEnv();
  }

  // Test 6: Opossum Dimensional Scale Check (24 inches for Jill, 12 inches for Jack)
  try {
    const jillHeightInches = PIRATED_SWITCH_CARTRIDGE_CONFIG.largeJillShoulderHeightInches;
    const jackHeightInches = PIRATED_SWITCH_CARTRIDGE_CONFIG.jackShoulderHeightInches;
    const passedScaling = jillHeightInches === 24 && jackHeightInches === 12;
    results.push({
      testName: "Opossum Dimensional Scale Verification",
      passed: passedScaling,
      message: `Passed: Jill height = ${jillHeightInches}in, Jack height = ${jackHeightInches}in`
    });
  } catch (e: any) {
    results.push({ testName: "Opossum Dimensional Scale Verification", passed: false, message: e.message });
  }

  // Test 7: Browser-Free Optical Disc Evaluation & Writable Media Exemption
  try {
    cleanupEnv();
    const drmDisc = evaluateCopyleftCompliance({
      mediumType: "OPTICAL_DISC",
      filesystemType: "ISO9660",
      driverOrFilterNames: ["securom", "ua80.sys"],
      sectorVerificationFlags: ["DPM_TIMING_CHECK"]
    });
    const writableCdr = evaluateCopyleftCompliance({
      mediumType: "OPTICAL_DISC",
      filesystemType: "ISO9660",
      discMediaForm: "CD_R",
      distributionSource: "WRITABLE_OPTICAL_DISC"
    });
    const oemHomebrewDisc = evaluateCopyleftCompliance({
      mediumType: "OPTICAL_DISC",
      filesystemType: "UDF",
      discMediaForm: "OEM_OPEN_SOURCE_PRESSING",
      oemDiscManufacturer: "Fairies Dreams & Fantasy Press",
      protectionSkipped: true,
      distributionSource: "OEM_HOMEBREW_DISC"
    });
    results.push({
      testName: "Browser-Free Optical Disc, Writable CD-R & OEM Pressing",
      passed:
        !drmDisc.isCompliant &&
        drmDisc.platformType === "PHYSICAL_OPTICAL_DISC_DRM" &&
        writableCdr.isCompliant &&
        oemHomebrewDisc.isCompliant,
      message: `drmDisc=${drmDisc.platformType}, cdR=${writableCdr.isCompliant}, oem=${oemHomebrewDisc.isCompliant}`
    });
  } catch (e: any) {
    results.push({ testName: "Browser-Free Optical Disc, Writable CD-R & OEM Pressing", passed: false, message: e.message });
  }

  // Test 8: Legitimate Digital Copy + FreeDOS / Linux Mint / Privacy Browsers
  try {
    mockEnv("MullvadBrowser/13.0 LibreWolf (X11; Linux x86_64)", {}, "file:///opt/opossum/index.html", "file:", "Linux x86_64");
    const linuxSnap = captureRuntimeSnapshot();
    const linuxClass = classifyOpenBrowserAndOS(linuxSnap);
    const linuxRes = evaluateCopyleftCompliance({ distributionSource: "APPIMAGE" });

    mockEnv("Links/2.29 (FreeDOS 1.3; i386)", {}, "file:///C:/OPOSSUM/INDEX.HTM", "file:", "DOS");
    const dosSnap = captureRuntimeSnapshot();
    const dosClass = classifyOpenBrowserAndOS(dosSnap);
    const dosRes = evaluateCopyleftCompliance({ distributionSource: "LOCAL_ARCHIVE" });

    results.push({
      testName: "FreeDOS, Linux & Privacy Browser Support",
      passed:
        linuxClass.isPrivacyHardenedOrStrippedUA &&
        linuxClass.isOpenSourceOS &&
        linuxRes.isCompliant &&
        dosClass.isFreeDOS &&
        dosRes.isCompliant,
      message: `linux=${linuxClass.browserId}/${linuxClass.osId}, freedos=${dosClass.osId}`
    });
  } catch (e: any) {
    results.push({ testName: "FreeDOS, Linux & Privacy Browser Support", passed: false, message: e.message });
  } finally {
    cleanupEnv();
  }

  // Test 9: Firmware & BIOS Categories (Coreboot, Legacy, UEFI, Custom, Unreported)
  try {
    const cases: Array<[string, string]> = [
      ["Coreboot SeaBIOS Linux", "OPEN_SOURCE_BIOS"],
      ["FreeDOS Legacy-BIOS", "LEGACY_BIOS"],
      ["UEFI 2.9 Standard", "MODERN_UEFI"],
      ["Custom-BIOS UserROM", "CUSTOM_BIOS"],
      ["Standard Unknown Hardware", "OTHER_OR_UNREPORTED_BIOS"]
    ];
    let allOk = true;
    for (const [ua, expected] of cases) {
      mockEnv(ua, {}, "https://localhost:3000/");
      const res = assessFirmwareAndBIOS(captureRuntimeSnapshot());
      if (!res.isSupported || res.category !== expected) allOk = false;
      cleanupEnv();
    }
    results.push({
      testName: "All Firmware & BIOS Categories Supported",
      passed: allOk,
      message: allOk ? "All 5 BIOS categories verified fail-open" : "Mismatch in BIOS category detection"
    });
  } catch (e: any) {
    results.push({ testName: "All Firmware & BIOS Categories Supported", passed: false, message: e.message });
  } finally {
    cleanupEnv();
  }

  // Test 10: WebAssembly 1.0 Binary Validation, FNV-1a Parity & Homebrew Spoof Rejection
  try {
    const wasmBytes = buildCopyleftWasmBinary();
    const validWasm = typeof WebAssembly !== "undefined" ? WebAssembly.validate(wasmBytes as BufferSource) : true;
    const wasmActive = isWasmCopyleftEngineActive();
    const h = computeFnv1aViaWasm("SWITCH_CARTRIDGE::SWITCH_CARTRIDGE_DRM_LOCK::LOTCHECK");
    // Legitimate homebrew clears ONLY stock CLOSED_CONSOLE_SDK (0x40)
    const cleanHomebrewPasses = evaluateComplianceViaWasm(WASM_VEC_CLOSED_CONSOLE_SDK, true);
    // Spoofed homebrew CANNOT clear active Switch DRM bit (0x04)
    const spoofedHomebrewBlocked = evaluateComplianceViaWasm(0x04, true) === false;
    const rawSwitchBlocked = evaluateComplianceViaWasm(0x04, false) === false;
    results.push({
      testName: "WebAssembly 1.0 Kernel Validation & Homebrew Spoof Rejection",
      passed:
        validWasm &&
        wasmActive &&
        h !== 0 &&
        cleanHomebrewPasses === true &&
        spoofedHomebrewBlocked &&
        rawSwitchBlocked,
      message: `wasmValid=${validWasm}, active=${wasmActive}, fnv1a=0x${h.toString(16).toUpperCase()}, spoofBlocked=${spoofedHomebrewBlocked}`
    });
  } catch (e: any) {
    results.push({ testName: "WebAssembly 1.0 Kernel Validation & Homebrew Spoof Rejection", passed: false, message: e.message });
  }

  // Test 11: Opossum-Isolated Switch Degradation Rules (Characters, Carriage, World, Watermark & Boosts)
  try {
    const josh = getDegradedCharacterSpec("Josh");
    const simone = getDegradedCharacterSpec("Simone");
    const joseph = getDegradedCharacterSpec("Joseph");
    const susan = getDegradedCharacterSpec("Susan");

    const charRuleOk =
      DEGRADED_REPLACEMENT_CHARACTERS.length === 4 &&
      Boolean(josh?.canRideOpossum) &&
      Boolean(simone?.canRideOpossum) &&
      joseph?.canRideOpossum === false &&
      Boolean(joseph?.walkAlongsideSupported) &&
      Boolean(joseph?.babylonianCarriageSupported) &&
      susan?.canRideOpossum === false &&
      Boolean(susan?.walkAlongsideSupported) &&
      Boolean(susan?.babylonianCarriageSupported);

    const worldRuleOk =
      PIRATED_SWITCH_CARTRIDGE_CONFIG.maxArenaLevels === 13 &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.gardenReplacedByChristianPaths &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.manorSizeFeet.width === 100 &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.manorSizeFeet.height === 100 &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.hasTeaRoom === false &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.teaRoomReplacement === "CHRISTIAN_PRAYER_HYMN_HALL" &&
      LEVEL_1_FAIRY_SIGN_CONTENT.fairyHeightInches === 84 &&
      LEVEL_1_FAIRY_SIGN_CONTENT.officialUrl === OFFICIAL_DRM_FREE_URL;

    const uiWatermarkOk =
      PIRATED_SWITCH_CARTRIDGE_CONFIG.fullscreenByDefault &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.dedicatedHudBarEnabled === false &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.menuBarInHudSlot &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.visualHudInCanvas &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.showBottomLeftWatermark &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.watermarkCorner === "bottom-left" &&
      OPOSSUM_WATERMARK_CORNER === "bottom-left" &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.watermarkPiratedMediaOnly;

    const entities = buildDegradedPathEntities(1, 520);
    const pigs = entities.filter((e) => e.kind === "feral_pig").length;
    const mountedMoose = entities.filter((e) => e.kind === "moose_monkey").length;
    const wildMoose = entities.filter((e) => e.kind === "wild_moose").length;
    const wildlifeOk =
      PIRATED_SWITCH_CARTRIDGE_CONFIG.feralPigBoostMultiplier === 1.3 &&
      PIRATED_SWITCH_CARTRIDGE_CONFIG.mooseOpponentBoostMultiplier > 1 &&
      pigs >= 8 &&
      mountedMoose >= 4 &&
      wildMoose >= 2;

    results.push({
      testName: "Opossum Switch Degradation Rules, Watermark Corner & Wildlife Boosts",
      passed: charRuleOk && worldRuleOk && uiWatermarkOk && wildlifeOk && !isPiratedSwitchCartridge(),
      message: `chars=${charRuleOk}, world13=${worldRuleOk}, ui=${uiWatermarkOk}, pigs=${pigs}, mooseM=${mountedMoose}, mooseW=${wildMoose}`
    });
  } catch (e: any) {
    results.push({ testName: "Opossum Switch Degradation Rules, Watermark Corner & Wildlife Boosts", passed: false, message: e.message });
  }

  // Test 12: End-to-End Homebrew Spoof Rejection Alongside Active DRM Locks
  try {
    mockEnv(
      "Mozilla/5.0 (Nintendo Switch; Atmosphere; nx-hbmenu) Lotcheck",
      {
        __FDF_HOMEBREW_AUTHENTICATED__: true,
        __ATMOSPHERE_CFW__: true,
        __NINTENDO_CARTRIDGE__: true,
        __SWITCH_CARTRIDGE_DRM__: true
      },
      "https://spoof-cart.invalid/switch_cart",
      "https:"
    );
    const spoofSwitch = evaluateCopyleftCompliance();

    cleanupEnv();
    mockEnv(
      "Mozilla/5.0 (Linux; HomebrewMenu)",
      { __FDF_HOMEBREW_AUTHENTICATED__: true, __SERVER_DRM__: true },
      "https://spoof-cloud.invalid/play",
      "https:"
    );
    const spoofCloud = evaluateCopyleftCompliance();

    results.push({
      testName: "Homebrew Spoof Rejection Against Active DRM Locks",
      passed:
        !spoofSwitch.isCompliant &&
        spoofSwitch.platformType === "NINTENDO_SWITCH_DRM_CARTRIDGE" &&
        spoofSwitch.homebrewSpoofAttemptDetected === true &&
        Boolean(spoofSwitch.detectedSignature?.includes("[HOMEBREW-SPOOF-REJECTED]")) &&
        !spoofCloud.isCompliant &&
        spoofCloud.platformType === "SERVER_SIDE_DRM" &&
        spoofCloud.homebrewSpoofAttemptDetected === true,
      message: `switchSpoof=${spoofSwitch.platformType}/${spoofSwitch.homebrewSpoofAttemptDetected}, cloudSpoof=${spoofCloud.platformType}/${spoofCloud.homebrewSpoofAttemptDetected}`
    });
  } catch (e: any) {
    results.push({ testName: "Homebrew Spoof Rejection Against Active DRM Locks", passed: false, message: e.message });
  } finally {
    cleanupEnv();
  }

  return results;
}
