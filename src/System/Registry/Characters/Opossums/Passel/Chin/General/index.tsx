/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { JalissaChinPasselMember } from "../Jalissa";
import { SaffordChinPasselMember } from "../Safford";

export const ChinPasselRegistry = {
  id: "chin_passel",
  family: "Chin",
  members: [
    JalissaChinPasselMember,
    SaffordChinPasselMember
  ]
};

