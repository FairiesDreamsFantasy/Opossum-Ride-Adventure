/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { DagmarKoneReynoldsPasselMember } from "../Dagmar";
import { ArdenRosieKoneReynoldsPasselMember } from "../Arden_Rosie";
import { RoxanneKoneReynoldsPasselMember } from "../Roxanne";

export const KoneReynoldsPasselRegistry = {
  id: "kone_reynolds_passel",
  family: "Kone-Reynolds",
  members: [
    DagmarKoneReynoldsPasselMember,
    ArdenRosieKoneReynoldsPasselMember,
    RoxanneKoneReynoldsPasselMember
  ]
};
