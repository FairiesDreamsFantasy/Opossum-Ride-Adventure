/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 * 
 * Opossum Ride Adventure - Pre-Flight Boot Sentinel
 * Scientific degassing & self-healing engine for development server lifecycle.
 * Inspired by controlled degassing columns (Lake Nyos safety principles).
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { execFileSync } from 'child_process';

const ROOT_DIR = process.cwd();
const REPO_URL = 'https://github.com/FairiesDreamsFantasy/Opossum-Ride-Adventure.git';
const SHADOW_ARCHIVES = new Set(['opossum-ride-adventure.zip']);
const LOCK_ID = crypto.createHash('sha1').update(ROOT_DIR).digest('hex').slice(0, 12);
const LOCK_PATH = path.join(os.tmpdir(), `opossum-sentinel-${LOCK_ID}.lock`);
const LOCK_TIMEOUT_MS = 45000;
const STALE_LOCK_MS = 45000;
const SLEEP_BUF = new Int32Array(new SharedArrayBuffer(4));

function sleepMs(ms) {
  Atomics.wait(SLEEP_BUF, 0, 0, ms);
}

function isProcessAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err && err.code === 'EPERM';
  }
}

function releaseSentinelLock() {
  try {
    if (!fs.existsSync(LOCK_PATH)) return;
    const raw = fs.readFileSync(LOCK_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && parsed.pid === process.pid) {
      fs.rmSync(LOCK_PATH, { force: true });
    }
  } catch {
    // Ignore already-released lock cleanup errors
  }
}

function acquireSentinelLock() {
  const deadline = Date.now() + LOCK_TIMEOUT_MS;
  let loggedWait = false;

  while (Date.now() < deadline) {
    try {
      const fd = fs.openSync(LOCK_PATH, 'wx');
      const payload = JSON.stringify({ pid: process.pid, ts: Date.now(), root: ROOT_DIR });
      fs.writeFileSync(fd, payload, 'utf8');
      fs.closeSync(fd);
      return true;
    } catch (err) {
      if (!err || err.code !== 'EEXIST') {
        throw err;
      }

      // Inspect lock ownership/staleness before waiting
      try {
        const raw = fs.readFileSync(LOCK_PATH, 'utf8');
        const info = JSON.parse(raw);
        const ageMs = Date.now() - Number(info?.ts || 0);
        if (!isProcessAlive(Number(info?.pid)) || ageMs > STALE_LOCK_MS) {
          fs.rmSync(LOCK_PATH, { force: true });
          continue;
        }
      } catch {
        // Lock file may be mid-write or concurrently released; wait briefly
      }

      if (!loggedWait) {
        console.log('⏳ [Sentinel] Another boot check is running; waiting for lock...');
        loggedWait = true;
      }
      sleepMs(150);
    }
  }

  console.warn('⚠️ [Sentinel] Timed out waiting for concurrent boot lock; continuing.');
  return false;
}

console.log('⚡ [Sentinel] Running pre-flight dev server integrity check...');

// 1. Purge rogue shadow archives (.zip) across root, public/, and dist/, plus stale dist/assets shadow dir
function degasShadowArchives(targetDir) {
  if (!fs.existsSync(targetDir)) return;
  try {
    const entries = fs.readdirSync(targetDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(targetDir, entry.name);
      if (entry.isFile() && entry.name.endsWith('.zip')) {
        fs.rmSync(fullPath, { force: true });
        console.log(`🧹 [Sentinel] Degassed shadow archive: ${path.relative(ROOT_DIR, fullPath)}`);
      }
    }
  } catch (err) {
    console.warn(`⚠️ [Sentinel] Non-critical warning scanning ${targetDir}:`, err.message);
  }
}

degasShadowArchives(ROOT_DIR);
degasShadowArchives(path.join(ROOT_DIR, 'public'));
degasShadowArchives(path.join(ROOT_DIR, 'dist'));

const lowercaseDistAssets = path.join(ROOT_DIR, 'dist', 'assets');
if (fs.existsSync(lowercaseDistAssets) && fs.existsSync(path.join(ROOT_DIR, 'dist', 'Assets'))) {
  fs.rmSync(lowercaseDistAssets, { recursive: true, force: true });
  console.log('🧹 [Sentinel] Removed lowercase shadow directory: dist/assets');
}

// 2. Detect container wake-up truncation across critical source modules & functional src/ file floor
// Counts non-AGENTS.md functional source files (~3,768 files) under the 14-shield architecture
// and folder-retained flattened Characters, Arenas, Play Area Themes & Gemini External AI Subsystems (+ Registry mirrors).
const MIN_EXPECTED_SRC_FILES = 3500;
const STRATEGIC_AGENTS_SHIELDS = new Set([
  'AGENTS.md',
  'scripts/AGENTS.md',
  'src/AGENTS.md',
  'src/Arena/AGENTS.md',
  'src/Characters/AGENTS.md',
  'src/Levels/AGENTS.md',
  'src/World/AGENTS.md',
  'src/System/AGENTS.md',
  'src/System/AI/AGENTS.md',
  'src/System/Engine/AGENTS.md',
  'src/System/Sound/AGENTS.md',
  'src/System/UI/AGENTS.md',
  'src/System/Security/AGENTS.md',
  'src/System/Registry/AGENTS.md'
]);

const FLATTENED_JILL_NAMES = new Set([
  'Agape_Rose',
  'Amara_Qin',
  'Arden-Rosie_Kone-Reynolds',
  'Ashley_Opossum',
  'Callie_Rose',
  'Camryn_Opossum',
  'Dagmar_Kone-Reynolds',
  'Daisy_Rose',
  'Dale_Jasmine',
  'Jacinta_Opossum',
  'Jahmella_Rose',
  'Jalissa_Chin',
  'Jamie_Jasmine',
  'Kady_Rose',
  'Melissa_Opossum',
  'Olivia_Chin',
  'Qi_Jasmine',
  'Roxanne_Kone-Reynolds',
  'Ruth_Kone-Reynolds',
  'Saffron_Rose',
  'Sandra_Opossum',
  'Stacey_Jasmin',
  'Tiana_Qin',
  'Wanda_Opossum'
]);

const FLATTENED_JACK_NAMES = new Set([
  'Arnold_Rose',
  'Drake_Kone_Reynolds',
  'Eugene_Rose',
  'Isaac_Opossum',
  'Ivan_Opossum',
  'Melvin_Qin',
  'Rudy_Kone-Reynolds',
  'Safford_Chin'
]);

const FLATTENED_RIDER_NAMES = new Set([
  'Angela_Blake',
  'Edward',
  'Fairy-Rider',
  'Femmy',
  'George_Blake',
  'Mary',
  'Sean_White',
  'Shannon_White'
]);

const FLATTENED_MONKEY_NAMES = new Set([
  'Colt_Gray',
  'Jared_Andrews',
  'Kendra_Curtis'
]);

const FLATTENED_MOOSE_NAMES = new Set([
  'Angelica',
  'Balthazar',
  'Darrell',
  'Ethan',
  'Joseph',
  'Omarosa',
  'Payton',
  'Rebecca',
  'Susanna-Belili',
  'Tristan'
]);

const FLATTENED_GARDEN_SUB_ARENAS = new Set([
  'Botanical_Maze',
  'Butterfly_Sanctuary',
  'Edible_Berry_Garden',
  'Orchid_Glasshouse',
  'Zen_Stone_Garden'
]);

const FLATTENED_GARDEN_HELPERS = new Set([
  'Animations',
  'Description',
  'Sounds'
]);

const FLATTENED_GOAT_NAMES = new Set([
  'Alpine',
  'Aurum',
  'Bella',
  'Dusty',
  'Freckles',
  'Ginger',
  'Goliath',
  'Kids',
  'Luna',
  'Obsidian',
  'Patches',
  'Quicksilver',
  'Ruby',
  'Shadow',
  'Snowy',
  'Thunder',
  'Willow'
]);

const FLATTENED_FARM_SUB_ARENAS = new Set([
  'Cattle_Farm',
  'Chicken_Farm',
  'Duck_Farm',
  'Goat_Farm',
  'Goose_Farm',
  'Horse_Farm',
  'Sheep_Farm'
]);

const FLATTENED_FARM_HELPERS = new Set([
  'Animations',
  'Description'
]);

const FLATTENED_CROP_SUB_ARENAS = new Set([
  'Amaranth_Field',
  'Barley_Field',
  'Buckwheat_Field',
  'Corn_Field',
  'Millet_Field',
  'Oats_Field',
  'Quinoa_Field',
  'Rice_Field',
  'Rye_Field',
  'Sorghum_Field',
  'Spelt_Field',
  'Wheat_Field'
]);

const FLATTENED_CROP_HELPERS = new Set([
  'Animations',
  'Description',
  'General',
  'Sounds'
]);

const FLATTENED_WILDERNESS_BIOMES = new Set([
  'Desert',
  'Forest',
  'Mountains',
  'Plain'
]);

const FLATTENED_WILDERNESS_HELPERS = new Set([
  'Animations',
  'Description',
  'Sounds'
]);

const FLATTENED_WILDERNESS_ROOT_BRIDGES = new Set([
  'C_Plus_Plus.ts',
  'C_Sharp.ts',
  'Python.ts',
  'Rust.ts'
]);

const FLATTENED_GEMINI_SUBSYSTEMS = new Set([
  'World',
  'Registry',
  'Characters',
  'Visuals',
  'Input',
  'Items',
  'Sound',
  'UI',
  'Arenas',
  'Building_Blocks',
  'Ceiling',
  'Doors',
  'Elevators',
  'Flooring',
  'Obstacles',
  'Ramps_and_Stairways',
  'Walls_and_Barriers',
  'Windows'
]);

const FLATTENED_SIMULATED_MINES = new Set([
  'Simulated_Diamond_Mine',
  'Simulated_Emerald_Mine',
  'Simulated_Gold_Mine',
  'Simulated_Salt_Mine',
  'Simulated_Silver_Mine'
]);

const FLATTENED_CAVE_SUB_ARENAS = new Set([
  'Rainbow_Tile_Cave',
  'Rasta-Cave'
]);

const FLATTENED_CAVE_HELPERS = new Set([
  'Animations',
  'Description',
  'Sounds'
]);

const FLATTENED_PLAY_AREA_THEMES = new Set([
  'Dark',
  'Forest',
  'Garden',
  'Light',
  'Quilted',
  'Storybook'
]);

function isSupersededFlattenedJillPath(relPath) {
  const prefix = 'src/Characters/Opossums/';
  if (!relPath.startsWith(prefix)) return false;
  const remainder = relPath.slice(prefix.length);
  const slashIdx = remainder.indexOf('/');
  if (slashIdx <= 0) return false;
  const folderName = remainder.slice(0, slashIdx);
  const innerPath = remainder.slice(slashIdx + 1);
  if (!FLATTENED_JILL_NAMES.has(folderName)) return false;
  if (innerPath === 'index.ts') return false;
  return fs.existsSync(path.join(ROOT_DIR, 'src', 'Characters', 'Opossums', folderName, 'index.ts'));
}

function isSupersededFlattenedJackPath(relPath) {
  const bases = [
    'src/Characters/Opossums/',
    'src/System/Registry/Characters/Opossums/Compact/Crafted/'
  ];
  for (const prefix of bases) {
    if (!relPath.startsWith(prefix)) continue;
    const remainder = relPath.slice(prefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx <= 0) return false;
    const folderName = remainder.slice(0, slashIdx);
    const innerPath = remainder.slice(slashIdx + 1);
    if (!FLATTENED_JACK_NAMES.has(folderName)) return false;
    const folderAbs = path.join(ROOT_DIR, ...prefix.split('/').filter(Boolean), folderName);
    const hasIndexTs = fs.existsSync(path.join(folderAbs, 'index.ts'));
    const hasIndexTsx = fs.existsSync(path.join(folderAbs, 'index.tsx'));
    if (!hasIndexTs && !hasIndexTsx) return false;
    if ((hasIndexTs && innerPath === 'index.ts') || (hasIndexTsx && innerPath === 'index.tsx')) return false;
    return true;
  }
  return false;
}

function isSupersededFlattenedRiderPath(relPath) {
  const bases = [
    'src/Characters/Riders/',
    'src/System/Registry/Characters/Riders/'
  ];
  for (const prefix of bases) {
    if (!relPath.startsWith(prefix)) continue;
    const remainder = relPath.slice(prefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx <= 0) return false;
    const folderName = remainder.slice(0, slashIdx);
    const innerPath = remainder.slice(slashIdx + 1);
    if (!FLATTENED_RIDER_NAMES.has(folderName)) return false;
    if (innerPath === 'index.tsx') return false;
    const flatIndex = path.join(ROOT_DIR, ...prefix.split('/').filter(Boolean), folderName, 'index.tsx');
    return fs.existsSync(flatIndex);
  }
  return false;
}

function isSupersededFlattenedMonkeyPath(relPath) {
  const bases = [
    'src/Characters/Monkeys/',
    'src/System/Registry/Characters/Monkeys/'
  ];
  for (const prefix of bases) {
    if (!relPath.startsWith(prefix)) continue;
    const remainder = relPath.slice(prefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx <= 0) return false;
    const folderName = remainder.slice(0, slashIdx);
    const innerPath = remainder.slice(slashIdx + 1);
    if (!FLATTENED_MONKEY_NAMES.has(folderName)) return false;
    if (innerPath === 'index.tsx') return false;
    const flatIndex = path.join(ROOT_DIR, ...prefix.split('/').filter(Boolean), folderName, 'index.tsx');
    return fs.existsSync(flatIndex);
  }
  return false;
}

function isSupersededFlattenedMoosePath(relPath) {
  const bases = [
    'src/Characters/Deer/Moose/',
    'src/System/Registry/Characters/Moose/',
    'src/System/Registry/Characters/Deer/Moose/'
  ];
  for (const prefix of bases) {
    if (!relPath.startsWith(prefix)) continue;
    const remainder = relPath.slice(prefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx <= 0) return false;
    const folderName = remainder.slice(0, slashIdx);
    const innerPath = remainder.slice(slashIdx + 1);
    if (!FLATTENED_MOOSE_NAMES.has(folderName)) return false;
    if (innerPath === 'index.tsx') return false;
    const flatIndex = path.join(ROOT_DIR, ...prefix.split('/').filter(Boolean), folderName, 'index.tsx');
    return fs.existsSync(flatIndex);
  }
  return false;
}

function isSupersededFlattenedGardenPath(relPath) {
  const gardenPrefix = 'src/Arena/Garden/';
  if (relPath.startsWith(gardenPrefix)) {
    const remainder = relPath.slice(gardenPrefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx > 0) {
      const top = remainder.slice(0, slashIdx);
      const innerPath = remainder.slice(slashIdx + 1);
      if (FLATTENED_GARDEN_HELPERS.has(top)) {
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Garden', 'index.tsx'));
      }
      if (FLATTENED_GARDEN_SUB_ARENAS.has(top)) {
        if (innerPath === 'index.tsx' || !/\.(ts|tsx)$/.test(innerPath)) return false;
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Garden', top, 'index.tsx'));
      }
    }
  }
  const regPrefix = 'src/System/Registry/Arena/';
  if (relPath.startsWith(regPrefix)) {
    const remainder = relPath.slice(regPrefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx > 0) {
      const top = remainder.slice(0, slashIdx);
      const innerPath = remainder.slice(slashIdx + 1);
      if ((top === 'Garden' || FLATTENED_GARDEN_SUB_ARENAS.has(top)) && innerPath !== 'index.tsx') {
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'Registry', 'Arena', top, 'index.tsx'));
      }
    }
  }
  return false;
}

function isSupersededFlattenedGoatPath(relPath) {
  const goatPrefix = 'src/Characters/Goats/';
  if (relPath.startsWith(goatPrefix)) {
    const remainder = relPath.slice(goatPrefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx > 0) {
      const folderName = remainder.slice(0, slashIdx);
      const innerPath = remainder.slice(slashIdx + 1);
      if (FLATTENED_GOAT_NAMES.has(folderName) && innerPath !== 'index.tsx') {
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'Characters', 'Goats', folderName, 'index.tsx'));
      }
    }
  }
  const farmPrefix = 'src/Arena/Farm/Goat_Farm/';
  if (relPath.startsWith(farmPrefix)) {
    const innerPath = relPath.slice(farmPrefix.length);
    if (innerPath !== 'index.tsx' && /\.(ts|tsx)$/.test(innerPath)) {
      return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Farm', 'Goat_Farm', 'index.tsx'));
    }
  }
  return false;
}

function isSupersededFlattenedOrchardFarmCropPath(relPath) {
  const orchardPrefix = 'src/Arena/The_Grand_Orchard/';
  if (relPath.startsWith(orchardPrefix)) {
    const remainder = relPath.slice(orchardPrefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx > 0) {
      const top = remainder.slice(0, slashIdx);
      const innerPath = remainder.slice(slashIdx + 1);
      if (top === 'Description' || top === 'General') {
        const hasFlatRoot = fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'The_Grand_Orchard', 'index.tsx'));
        if (innerPath === 'OrchardCanopySpacing.py') {
          return hasFlatRoot && fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'The_Grand_Orchard', 'OrchardCanopySpacing.py'));
        }
        return hasFlatRoot;
      }
      if (top === 'Cherry_Orchard' && innerPath.startsWith('C_Plus_Plus/')) {
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'The_Grand_Orchard', 'Cherry_Orchard', 'index.tsx'));
      }
    }
  }
  const farmPrefix = 'src/Arena/Farm/';
  if (relPath.startsWith(farmPrefix)) {
    const remainder = relPath.slice(farmPrefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx > 0) {
      const top = remainder.slice(0, slashIdx);
      const innerPath = remainder.slice(slashIdx + 1);
      if (FLATTENED_FARM_HELPERS.has(top)) {
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Farm', 'index.tsx'));
      }
      if (FLATTENED_FARM_SUB_ARENAS.has(top)) {
        if (innerPath === 'index.tsx' || !/\.(ts|tsx)$/.test(innerPath)) return false;
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Farm', top, 'index.tsx'));
      }
    }
  }
  const cropPrefix = 'src/Arena/Crop_Field/';
  if (relPath.startsWith(cropPrefix)) {
    const remainder = relPath.slice(cropPrefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx > 0) {
      const top = remainder.slice(0, slashIdx);
      const innerPath = remainder.slice(slashIdx + 1);
      if (FLATTENED_CROP_HELPERS.has(top)) {
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Crop_Field', 'index.tsx'));
      }
      if (FLATTENED_CROP_SUB_ARENAS.has(top)) {
        if (innerPath === 'index.tsx') return false;
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Crop_Field', top, 'index.tsx'));
      }
    }
  }
  const regPrefix = 'src/System/Registry/Arena/';
  if (relPath.startsWith(regPrefix)) {
    const remainder = relPath.slice(regPrefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx > 0) {
      const top = remainder.slice(0, slashIdx);
      const innerPath = remainder.slice(slashIdx + 1);
      if ((top === 'The_Grand_Orchard' || top === 'Farm') && innerPath !== 'index.tsx') {
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'Registry', 'Arena', top, 'index.tsx'));
      }
    }
  }
  return false;
}

function isSupersededFlattenedWildernessPath(relPath) {
  const wildPrefix = 'src/Arena/Wilderness/';
  if (relPath.startsWith(wildPrefix)) {
    const remainder = relPath.slice(wildPrefix.length);
    if (FLATTENED_WILDERNESS_ROOT_BRIDGES.has(remainder)) {
      return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Wilderness', 'index.tsx'));
    }
    const parts = remainder.split('/');
    if (parts.length >= 3 && FLATTENED_WILDERNESS_BIOMES.has(parts[0]) && FLATTENED_WILDERNESS_HELPERS.has(parts[1])) {
      return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Wilderness', parts[0], 'index.tsx'));
    }
  }
  const regPrefix = 'src/System/Registry/Arena/';
  if (relPath.startsWith(regPrefix)) {
    const remainder = relPath.slice(regPrefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx > 0) {
      const top = remainder.slice(0, slashIdx);
      const innerPath = remainder.slice(slashIdx + 1);
      if (FLATTENED_WILDERNESS_BIOMES.has(top) && innerPath !== 'index.tsx') {
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'Registry', 'Arena', top, 'index.tsx'));
      }
    }
  }
  return false;
}

function isSupersededFlattenedGeminiPath(relPath) {
  const geminiPrefix = 'src/System/AI/External/Gemini/';
  if (!relPath.startsWith(geminiPrefix)) return false;
  const remainder = relPath.slice(geminiPrefix.length);
  const slashIdx = remainder.indexOf('/');
  if (slashIdx <= 0) return false;
  const top = remainder.slice(0, slashIdx);
  const innerPath = remainder.slice(slashIdx + 1);

  if (top === 'Category' && innerPath.startsWith('Accessibility/')) {
    const accInner = innerPath.slice('Accessibility/'.length);
    const hasFlatAcc = fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'AI', 'External', 'Gemini', 'Category', 'Accessibility', 'index.ts'));
    if (!hasFlatAcc || accInner === 'index.ts') return false;
    if (!/\.(ts|tsx|md)$/i.test(accInner)) {
      return fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'AI', 'External', 'Gemini', 'Category', 'Accessibility', path.basename(accInner)));
    }
    return true;
  }

  if (FLATTENED_GEMINI_SUBSYSTEMS.has(top)) {
    const flatRoot = path.join(ROOT_DIR, 'src', 'System', 'AI', 'External', 'Gemini', top);
    if (!fs.existsSync(path.join(flatRoot, 'index.tsx'))) return false;
    if (innerPath === 'index.tsx') return false;
    if (!/\.(ts|tsx|md)$/i.test(innerPath)) {
      return fs.existsSync(path.join(flatRoot, path.basename(innerPath)));
    }
    return true;
  }
  return false;
}

function isSupersededFlattenedMineCavePath(relPath) {
  const arenaPrefix = 'src/Arena/';
  if (relPath.startsWith(arenaPrefix)) {
    const remainder = relPath.slice(arenaPrefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx > 0) {
      const top = remainder.slice(0, slashIdx);
      const innerPath = remainder.slice(slashIdx + 1);
      if (FLATTENED_SIMULATED_MINES.has(top) && innerPath.startsWith('Description/')) {
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', top, 'index.tsx'));
      }
      if (top === 'Cave') {
        const subSlash = innerPath.indexOf('/');
        if (subSlash > 0) {
          const subTop = innerPath.slice(0, subSlash);
          const subInner = innerPath.slice(subSlash + 1);
          if (FLATTENED_CAVE_HELPERS.has(subTop)) {
            return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Cave', 'index.tsx'));
          }
          if (FLATTENED_CAVE_SUB_ARENAS.has(subTop) && subInner !== 'index.tsx') {
            return fs.existsSync(path.join(ROOT_DIR, 'src', 'Arena', 'Cave', subTop, 'index.tsx'));
          }
        }
      }
    }
  }
  const regPrefix = 'src/System/Registry/Arena/';
  if (relPath.startsWith(regPrefix)) {
    const remainder = relPath.slice(regPrefix.length);
    const slashIdx = remainder.indexOf('/');
    if (slashIdx > 0) {
      const top = remainder.slice(0, slashIdx);
      const innerPath = remainder.slice(slashIdx + 1);
      if ((top === 'Cave' || FLATTENED_SIMULATED_MINES.has(top)) && innerPath !== 'index.tsx') {
        return fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'Registry', 'Arena', top, 'index.tsx'));
      }
    }
  }
  return false;
}

function isSupersededFlattenedPlayAreaThemePath(relPath) {
  const themePrefix = 'src/System/UI/Play_Area/Theme/';
  if (!relPath.startsWith(themePrefix)) return false;
  const remainder = relPath.slice(themePrefix.length);
  if (remainder.startsWith('General/') || remainder.startsWith('Animations/')) {
    return fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'UI', 'Play_Area', 'Theme', 'index.tsx'));
  }
  const slashIdx = remainder.indexOf('/');
  if (slashIdx <= 0) return false;
  const top = remainder.slice(0, slashIdx);
  const inner = remainder.slice(slashIdx + 1);
  if (FLATTENED_PLAY_AREA_THEMES.has(top) && inner.startsWith('General/')) {
    return fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'UI', 'Play_Area', 'Theme', top, 'index.tsx'));
  }
  if (top === 'Immersion') {
    if (inner.startsWith('General/')) {
      return fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'UI', 'Play_Area', 'Theme', 'Immersion', 'index.tsx'));
    }
    if (inner.startsWith('Low/General/')) {
      return fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'UI', 'Play_Area', 'Theme', 'Immersion', 'Low', 'index.tsx'));
    }
    if (inner.startsWith('Ultra/General/')) {
      return fs.existsSync(path.join(ROOT_DIR, 'src', 'System', 'UI', 'Play_Area', 'Theme', 'Immersion', 'Ultra', 'index.tsx'));
    }
  }
  return false;
}

const CRITICAL_SOURCE_PATHS = [
  'src/App.tsx',
  'src/main.tsx',
  'src/index.css',
  'tsconfig.json',
  'src/Arena/Garden/index.tsx',
  'src/Arena/Garden/Zen_Stone_Garden/index.tsx',
  'src/Arena/The_Grand_Orchard/index.tsx',
  'src/Arena/The_Grand_Orchard/OrchardCanopySpacing.py',
  'src/Arena/Farm/index.tsx',
  'src/Arena/Farm/Goat_Farm/index.tsx',
  'src/Arena/Crop_Field/index.tsx',
  'src/Arena/Crop_Field/Wheat_Field/index.tsx',
  'src/Arena/Wilderness/index.tsx',
  'src/Arena/Wilderness/Desert/index.tsx',
  'src/Arena/Wilderness/Forest/index.tsx',
  'src/Arena/Wilderness/Mountains/index.tsx',
  'src/Arena/Wilderness/Plain/index.tsx',
  'src/Arena/Wilderness/Cave/index.tsx',
  'src/Arena/Cave/index.tsx',
  'src/Arena/Cave/Rainbow_Tile_Cave/index.tsx',
  'src/Arena/Cave/Rasta-Cave/index.tsx',
  'src/Arena/Simulated_Gold_Mine/index.tsx',
  'src/Arena/Simulated_Gold_Mine/HologramGridSync.wat',
  'src/System/UI/Play_Area/Theme/index.tsx',
  'src/System/UI/Play_Area/Theme/Immersion/index.tsx',
  'src/Characters/Goats/index.tsx',
  'src/Characters/Opossums/index.ts',
  'src/Characters/Opossums/Melissa_Opossum/index.ts',
  'src/Characters/Opossums/Drake_Kone_Reynolds/index.ts',
  'src/System/Registry/Characters/Opossums/Compact/Crafted/index.tsx',
  'src/Characters/Riders/index.tsx',
  'src/System/Registry/Characters/Riders/index.tsx',
  'src/Characters/Monkeys/index.ts',
  'src/Characters/Monkeys/Colt_Gray/index.tsx',
  'src/Characters/Deer/Moose/index.ts',
  'src/Characters/Deer/Moose/Balthazar/index.tsx',
  'src/Levels/index.ts',
  'src/System/UI/index.ts',
  'src/System/UI/Landing_Page/index.tsx',
  'src/System/UI/Opossum_Selection_Screen/index.tsx',
  'src/System/UI/Play_Area/index.tsx',
  'src/System/Utilities/offlineDistro.ts',
  'vite.offline.config.ts',
  'scripts/verify-offline-8-tests.ts',
  'scripts/export-dos-data.ts',
  'dos/src/ora_main.c',
  'src/System/Engine/index.tsx',
  'src/System/Engine/Mathematics/index.tsx',
  'src/System/Engine/Physical_Drives/index.tsx',
  'src/System/Building_Blocks/World/index.tsx',
  'src/System/Registry/index.tsx',
  'src/System/Registry/Engine/index.tsx',
  'src/System/Sound/index.tsx',
  'src/System/Sound/Engine/index.tsx',
  'src/System/Utilities/Drawing_Utils/index.ts',
  'src/World/1/Levels/index.ts',
  'src/World/4/Levels/index.ts',
  'src/System/Sound/SFX/Category/Opossum/Compact/index.tsx',
  'src/System/Sound/SFX/Category/Opossum/Elegant/Chatter/A/index.tsx',
  'src/System/Visuals/Engine/index.tsx',
  'src/System/Visuals/Resolution/ResolutionOpticsMath.ts',
  'src/System/AI/External/Gemini/Visuals/index.tsx',
  'src/System/AI/External/Gemini/World/index.tsx',
  'src/System/AI/External/Gemini/Registry/index.tsx',
  'src/System/AI/External/Gemini/Category/Accessibility/index.ts',
  'src/System/AI/In-Game/Moose_and_Monkeys_Not_Included_In_the_Garden/index.tsx',
  'src/System/Security/Sentinel/Integrity_Web.ts',
  'src/System/Security/Copyleft_Enforcement/Switch_Degradation/OpossumSwitchDegradedGame.tsx'
];

function scanSrcIntegrity(dirPath) {
  let count = 0;
  const zeroByteFiles = [];
  const emptyStubFiles = [];
  if (!fs.existsSync(dirPath)) {
    return { count, zeroByteFiles, emptyStubFiles };
  }
  const stack = [dirPath];
  while (stack.length > 0) {
    const current = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '__pycache__') {
        continue;
      }
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.isFile()) {
        if (entry.name.toLowerCase() !== 'agents.md') {
          count += 1;
        }
        try {
          const stat = fs.statSync(full);
          if (stat.size === 0) {
            zeroByteFiles.push(path.relative(ROOT_DIR, full));
          } else if (stat.size < 160 && (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx'))) {
            const raw = fs.readFileSync(full, 'utf8');
            const codeLines = raw
              .split(/\r?\n/)
              .map((line) => line.trim())
              .filter((line) => line.length > 0 && !line.startsWith('//') && !line.startsWith('/*') && !line.startsWith('*'));
            if (codeLines.length === 0 || (codeLines.length === 1 && codeLines[0] === 'export {};')) {
              emptyStubFiles.push(path.relative(ROOT_DIR, full));
            }
          }
        } catch {
          // Ignore transient stat/read errors during concurrent writes
        }
      }
    }
  }
  return { count, zeroByteFiles, emptyStubFiles };
}

function findMissingCriticalPaths() {
  const missing = CRITICAL_SOURCE_PATHS.filter((relPath) => !fs.existsSync(path.join(ROOT_DIR, relPath)));
  const scan = scanSrcIntegrity(path.join(ROOT_DIR, 'src'));
  if (scan.count < MIN_EXPECTED_SRC_FILES) {
    missing.push(`src/*(partial-hydration:${scan.count}<${MIN_EXPECTED_SRC_FILES})`);
  }
  if (scan.zeroByteFiles.length > 0) {
    console.warn(`⚠️ [Sentinel] Zero-byte source file(s) detected (${scan.zeroByteFiles.length}): ${scan.zeroByteFiles.slice(0, 5).join(', ')}`);
  }
  if (scan.emptyStubFiles.length > 0) {
    console.warn(`⚠️ [Sentinel] Empty export-{}-only stub file(s) detected (${scan.emptyStubFiles.length}): ${scan.emptyStubFiles.slice(0, 5).join(', ')}`);
  }
  return missing;
}

function ensureOriginRemote() {
  let hasOrigin = false;
  try {
    const existingUrl = execFileSync('git', ['remote', 'get-url', 'origin'], { cwd: ROOT_DIR, encoding: 'utf8', stdio: 'pipe' }).trim();
    hasOrigin = existingUrl.length > 0;
    if (existingUrl !== REPO_URL) {
      execFileSync('git', ['remote', 'set-url', 'origin', REPO_URL], { cwd: ROOT_DIR, stdio: 'pipe' });
    }
  } catch {
    hasOrigin = false;
  }

  if (!hasOrigin) {
    try {
      execFileSync('git', ['remote', 'add', 'origin', REPO_URL], { cwd: ROOT_DIR, stdio: 'pipe' });
    } catch {
      // Idempotent recovery in case an external git command added origin concurrently
      execFileSync('git', ['remote', 'set-url', 'origin', REPO_URL], { cwd: ROOT_DIR, stdio: 'pipe' });
    }
  }
}

function restoreMissingFilesNonDestructively() {
  try {
    const gitDir = path.join(ROOT_DIR, '.git');
    if (!fs.existsSync(gitDir)) {
      console.log('🔄 [Sentinel] .git directory missing after container wake-up; re-linking origin/main...');
      execFileSync('git', ['init'], { cwd: ROOT_DIR, stdio: 'pipe' });
      execFileSync('git', ['config', '--global', '--replace-all', 'safe.directory', ROOT_DIR], { cwd: ROOT_DIR, stdio: 'pipe' });
      execFileSync('git', ['config', 'user.name', 'Fairies Dreams Fantasy'], { cwd: ROOT_DIR, stdio: 'pipe' });
      execFileSync('git', ['config', 'user.email', 'info@fairiesdreamsfantasy.com'], { cwd: ROOT_DIR, stdio: 'pipe' });
    }

    ensureOriginRemote();

    execFileSync('git', ['fetch', '--depth', '1', 'origin', 'main'], {
      cwd: ROOT_DIR,
      stdio: 'pipe',
      timeout: 30000
    });

    // Update index/HEAD metadata without touching existing working-tree files
    execFileSync('git', ['read-tree', 'origin/main'], { cwd: ROOT_DIR, stdio: 'pipe' });
    const originSha = execFileSync('git', ['rev-parse', 'origin/main'], { cwd: ROOT_DIR, encoding: 'utf8', stdio: 'pipe' }).trim();
    execFileSync('git', ['update-ref', 'refs/heads/main', originSha], { cwd: ROOT_DIR, stdio: 'pipe' });
    execFileSync('git', ['symbolic-ref', 'HEAD', 'refs/heads/main'], { cwd: ROOT_DIR, stdio: 'pipe' });

    const treeOutput = execFileSync('git', ['ls-tree', '-r', '--name-only', '-z', 'origin/main'], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      maxBuffer: 32 * 1024 * 1024,
      stdio: 'pipe'
    });

    const missingPaths = treeOutput
      .split('\0')
      .filter((relPath) => {
        if (relPath.length === 0 || SHADOW_ARCHIVES.has(relPath)) return false;
        // Never re-inflate pruned redundant leaf AGENTS.md files outside the 14 strategic domain shields
        if (path.basename(relPath).toLowerCase() === 'agents.md' && !STRATEGIC_AGENTS_SHIELDS.has(relPath)) {
          return false;
        }
        // Never restore superseded nested Jill sub-files when flattened <Jill>/index.ts is present
        if (isSupersededFlattenedJillPath(relPath)) {
          return false;
        }
        // Never restore superseded nested Jack / Jack Registry sub-files when flattened <Jack>/index.ts(x) is present
        if (isSupersededFlattenedJackPath(relPath)) {
          return false;
        }
        // Never restore superseded nested Rider / Rider Registry sub-files when flattened <Rider>/index.tsx is present
        if (isSupersededFlattenedRiderPath(relPath)) {
          return false;
        }
        // Never restore superseded nested Monkey / Monkey Registry sub-files when flattened <Monkey>/index.tsx is present
        if (isSupersededFlattenedMonkeyPath(relPath)) {
          return false;
        }
        // Never restore superseded nested Moose / Moose Registry sub-files when flattened <Moose>/index.tsx is present
        if (isSupersededFlattenedMoosePath(relPath)) {
          return false;
        }
        // Never restore superseded nested Garden Arena / Sub-Arena / Registry sub-files when flattened index.tsx is present
        if (isSupersededFlattenedGardenPath(relPath)) {
          return false;
        }
        // Never restore superseded nested Goat Cameo or Goat Farm sub-files when flattened index.tsx is present
        if (isSupersededFlattenedGoatPath(relPath)) {
          return false;
        }
        // Never restore superseded nested Orchard, Farm, Crop Field, or Registry sub-files when flattened index.tsx is present
        if (isSupersededFlattenedOrchardFarmCropPath(relPath)) {
          return false;
        }
        // Never restore superseded nested Wilderness biome/root/Registry sub-files when flattened index.tsx is present
        if (isSupersededFlattenedWildernessPath(relPath)) {
          return false;
        }
        // Never restore superseded nested Gemini subsystem sub-files when flattened index.ts(x) is present
        if (isSupersededFlattenedGeminiPath(relPath)) {
          return false;
        }
        // Never restore superseded nested Simulated Mine or Cave sub-files when flattened index.tsx is present
        if (isSupersededFlattenedMineCavePath(relPath)) {
          return false;
        }
        // Never restore superseded nested Play_Area/Theme General/Animations files when flattened index.tsx is present
        if (isSupersededFlattenedPlayAreaThemePath(relPath)) {
          return false;
        }
        return !fs.existsSync(path.join(ROOT_DIR, relPath));
      });

    if (missingPaths.length > 0) {
      execFileSync('git', ['checkout-index', '--stdin', '-z'], {
        cwd: ROOT_DIR,
        input: missingPaths.join('\0') + '\0',
        maxBuffer: 32 * 1024 * 1024,
        stdio: 'pipe'
      });
      console.log(`🛡️ [Sentinel] Non-destructively restored ${missingPaths.length} missing file(s) from origin/main (existing local edits preserved).`);
    }
    return missingPaths.length;
  } catch (err) {
    console.error('❌ [Sentinel] Failed to restore truncated workspace files from origin/main:', err.message);
    return 0;
  }
}

let healedCount = 0;
const initialMissingCritical = findMissingCriticalPaths();
if (initialMissingCritical.length > 0) {
  const lockAcquired = acquireSentinelLock();
  try {
    // Re-check inside the lock so queued concurrent boots skip redundant recovery
    const lockedMissing = findMissingCriticalPaths();
    if (lockedMissing.length > 0) {
      console.warn(`🚨 [Sentinel] Workspace truncation detected (${lockedMissing.length} critical path(s) missing: ${lockedMissing.slice(0, 5).join(', ')}...)`);
      healedCount += restoreMissingFilesNonDestructively();
    } else {
      console.log('🛡️ [Sentinel] Concurrent boot already restored workspace files.');
    }
  } finally {
    if (lockAcquired) {
      releaseSentinelLock();
    }
  }
}

// 3. Self-healing integrity check for core application bootstrap files
const ESSENTIAL_FILES = [
  {
    path: path.join(ROOT_DIR, 'src', 'main.tsx'),
    template: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`
  },
  {
    path: path.join(ROOT_DIR, 'src', 'index.css'),
    template: `@import "tailwindcss";

:root {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color-scheme: dark;
  color: rgba(255, 255, 255, 0.95);
  background-color: #000000;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  box-sizing: border-box;
}

html,
body,
#root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  min-height: 100vh;
  min-height: 100dvh;
}
`
  },
  {
    path: path.join(ROOT_DIR, 'vite.config.ts'),
    template: `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  publicDir: "public",
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ["react", "react-dom"]
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
    allowedHosts: true,
    hmr: false
  },
  optimizeDeps: {
    include: [
      "react",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "react-dom",
      "react-dom/client",
      "motion",
      "lucide-react",
      "@google/genai",
      "qrcode"
    ],
    holdUntilCrawlEnd: true
  },
  build: {
    outDir: "dist",
    assetsDir: "Assets",
    emptyOutDir: true,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        entryFileNames: "Assets/JS/[name].js",
        chunkFileNames: "Assets/JS/[name].js",
        assetFileNames: (assetInfo) => {
          const assetName = (assetInfo.names && assetInfo.names[0]) || assetInfo.name || "";
          if (/\\.css$/i.test(assetName)) {
            return "Assets/CSS/[name].[ext]";
          }
          if (/\\.(png|jpe?g|gif|svg|webp|ico|avif)$/i.test(assetName)) {
            return "Assets/Images/[name].[ext]";
          }
          if (/\\.(mp3|wav|ogg|m4a|flac)$/i.test(assetName)) {
            return "Assets/Audio/[name].[ext]";
          }
          if (/\\.(woff2?|ttf|otf|eot)$/i.test(assetName)) {
            return "Assets/Fonts/[name].[ext]";
          }
          return "Assets/[name].[ext]";
        },
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (id.includes('src/System/Registry')) {
            return 'registry';
          }
        }
      }
    }
  }
});
`
  },
  {
    path: path.join(ROOT_DIR, 'tsconfig.json'),
    template: `{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": false,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src", "sync-build-assets.js", "scripts"]
}
`
  }
];

for (const item of ESSENTIAL_FILES) {
  if (!fs.existsSync(item.path)) {
    fs.mkdirSync(path.dirname(item.path), { recursive: true });
    fs.writeFileSync(item.path, item.template, 'utf8');
    console.log(`🛡️ [Sentinel] Self-healed missing file: ${path.relative(ROOT_DIR, item.path)}`);
    healedCount++;
  }
}

// 4. Verify Version Synchronization
try {
  const versionPath = path.join(ROOT_DIR, 'VERSION.txt');
  if (fs.existsSync(versionPath)) {
    const v = fs.readFileSync(versionPath, 'utf8').trim();
    const publicV = path.join(ROOT_DIR, 'public', 'VERSION.txt');
    if (fs.existsSync(publicV)) {
      const pv = fs.readFileSync(publicV, 'utf8').trim();
      if (pv !== v) {
        fs.writeFileSync(publicV, v, 'utf8');
        console.log(`🔄 [Sentinel] Synchronized public/VERSION.txt to ${v}`);
      }
    }
  }
} catch (e) {
  console.warn('⚠️ [Sentinel] Version check notice:', e.message);
}

// 5. Final integrity assertion so truncation is never silently masked
const remainingMissing = findMissingCriticalPaths();
if (remainingMissing.length > 0) {
  console.error(`❌ [Sentinel] Truncation remains unresolved (${remainingMissing.length} critical path(s) still missing): ${remainingMissing.join(', ')}`);
  process.exit(1);
}

if (healedCount === 0) {
  console.log('✅ [Sentinel] Dev server integrity 100% verified. Launching Vite...');
} else {
  console.log(`✅ [Sentinel] Dev server restored (${healedCount} items healed). Launching Vite...`);
}
