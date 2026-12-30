/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Scientific Verification Suite for Learn Game Arenas & Grand Palace Hall Theme.
 * Run with: npx tsx src/System/UI/Learn_Game_Arenas/verify_learn_game_arenas.ts
 */

import { INITIAL_PLACES } from "../../../Arena";
import {
  getInstalledScientificArenas,
  ARENA_TAB_DEFINITIONS
} from "./General";
import {
  PALACE_HALL_CONFIG,
  PALACE_JILL_OPOSSUMS,
  PALACE_JACK_EMPEROR_OPOSSUMS,
  PALACE_TILE_ARTWORKS,
  RAINBOW_TRIANGLE_PATH_COLORS
} from "./Palace_Scene/PalaceCharacters";

function assert(cond: unknown, msg: string): void {
  if (!cond) {
    throw new Error(`ASSERTION FAILED: ${msg}`);
  }
}

console.log("Running Scientific Learn Game Arenas Verification Suite...");

// 1. Verify all installed arenas in INITIAL_PLACES are dynamically loaded with valid finite physics/acoustics
const installedCount = Object.keys(INITIAL_PLACES).length;
const arenas = getInstalledScientificArenas();
assert(
  arenas.length === installedCount && installedCount >= 100,
  `Expected all ${installedCount} installed arenas to be loaded, got ${arenas.length}`
);

const tabSet = new Set(ARENA_TAB_DEFINITIONS.map((t) => t.id));
for (const a of arenas) {
  assert(tabSet.has(a.tabCategory), `Invalid tab category ${a.tabCategory} for ${a.id}`);
  assert(Number.isFinite(a.eyringRt60Seconds) && a.eyringRt60Seconds > 0, `Invalid Eyring RT60 for ${a.id}`);
  assert(Number.isFinite(a.sabineWasmRt60Seconds) && a.sabineWasmRt60Seconds > 0, `Invalid WASM Sabine RT60 for ${a.id}`);
  assert(Number.isFinite(a.helmholtzHz) && a.helmholtzHz >= 0, `Invalid Helmholtz Hz for ${a.id}`);
  assert(Number.isFinite(a.kineticFrictionMu) && a.kineticFrictionMu > 0, `Invalid kinetic friction for ${a.id}`);
  assert(a.earlyDelayMs.length === 4, `Expected 4 early reflection delays for ${a.id}`);
  assert(a.lateralLaneSurfaces.length === 3, `Expected 3 lateral lane surfaces for ${a.id}`);
}

// 2. Verify scientifically distinct reverb mappings for Real vs Simulated Mines & Floor Foyer
const byId = new Map(arenas.map((a) => [a.id, a]));
assert(byId.get("gold_mine")?.reverbProfileKey === "cave", "Real gold_mine must map to cave reverb");
assert(byId.get("simulated_gold_mine")?.reverbProfileKey === "hallway", "simulated_gold_mine must map to hallway reverb");
assert(byId.get("simulated_silver_mine")?.reverbProfileKey === "carpeted_hallway", "simulated_silver_mine must map to carpeted_hallway reverb");
assert(byId.get("simulated_emerald_mine")?.reverbProfileKey === "stone_corridor", "simulated_emerald_mine must map to stone_corridor reverb");
assert(byId.get("simulated_diamond_mine")?.reverbProfileKey === "stone_room", "simulated_diamond_mine must map to stone_room reverb");
assert(byId.get("simulated_salt_mine")?.reverbProfileKey === "no_effect", "simulated_salt_mine must map to no_effect reverb");
assert(byId.get("floor_foyer")?.hasIntentionalBgmSilence === true, "floor_foyer must preserve intentional BGM silence");
assert(byId.get("desert")?.allowMoose === false, "desert must report Moose excluded (Moose-Free Desert)");
assert(byId.get("desert")?.allowMonkeys === true, "desert must allow desert-adapted monkeys");

// 3. Verify Grand Palace Hall Architectural & 40-Opossum Companion Integrity
assert(PALACE_HALL_CONFIG.ceilingHeightFeet === 20, "Palace ceiling height must be 20 feet");
assert(RAINBOW_TRIANGLE_PATH_COLORS.length === 7, "Rainbow runner paths must contain all 7 rainbow colors");
assert(PALACE_TILE_ARTWORKS.length >= 6, "Palace walls & doors must feature varying tile artworks");
assert(PALACE_JILL_OPOSSUMS.length === 24, `Expected exactly 24 unique Jill Opossums, got ${PALACE_JILL_OPOSSUMS.length}`);
assert(PALACE_JACK_EMPEROR_OPOSSUMS.length === 16, `Expected exactly 16 unique Emperor Jack Opossums, got ${PALACE_JACK_EMPEROR_OPOSSUMS.length}`);

const uniqueJillNames = new Set(PALACE_JILL_OPOSSUMS.map((j) => j.name));
const uniqueJackNames = new Set(PALACE_JACK_EMPEROR_OPOSSUMS.map((j) => j.name));
assert(uniqueJillNames.size === 24, "All 24 Jill Opossums must have unique names");
assert(uniqueJackNames.size === 16, "All 16 Emperor Jack Opossums must have unique names");

const stairSteps = new Set(PALACE_JACK_EMPEROR_OPOSSUMS.map((j) => j.stairStep));
assert(stairSteps.size === 16, "All 16 Emperor Jack Opossums must occupy distinct stairway steps to the upstairs tatami room");

console.log(
  `ALL_LEARN_GAME_ARENAS_TESTS_PASSED (installedArenas=${arenas.length}, jills=${PALACE_JILL_OPOSSUMS.length}, emperorJacks=${PALACE_JACK_EMPEROR_OPOSSUMS.length}, rainbowColors=${RAINBOW_TRIANGLE_PATH_COLORS.length}, tileArtworks=${PALACE_TILE_ARTWORKS.length})`
);
