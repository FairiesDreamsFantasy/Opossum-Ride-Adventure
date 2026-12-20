/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { SaffronRosePasselMember } from "../Saffron";
import { JahmellaRosePasselMember } from "../Jahmella";
import { AgapeRosePasselMember } from "../Agape";

export const RosePasselRegistry = {
  id: "rose_passel",
  family: "Rose",
  members: [
    SaffronRosePasselMember,
    JahmellaRosePasselMember,
    AgapeRosePasselMember
  ]
};
