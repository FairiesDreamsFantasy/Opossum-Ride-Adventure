/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { AmaraQinPasselMember } from "../Amara";
import { TianaQinPasselMember } from "../Tiana";
import { MelvinQinPasselMember } from "../Melvin";

export const QinPasselRegistry = {
  id: "qin_passel",
  family: "Qin",
  members: [
    AmaraQinPasselMember,
    TianaQinPasselMember,
    MelvinQinPasselMember
  ]
};

