/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 * 
 * Procedural Sliding Glass Door SFX Module - Silver Tea Room Doors
 */

import { playSlidingDoorOpen } from "./Open";
import { playSlidingDoorClose } from "./Close";

export {
  playSlidingDoorOpen,
  playSlidingDoorClose
};

export const SilverTeaRoomSlidingDoorSound = {
  playOpen: playSlidingDoorOpen,
  playClose: playSlidingDoorClose
};

export default SilverTeaRoomSlidingDoorSound;
