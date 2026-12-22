/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";
import { AIOpossum } from "../../Types";
import { MovementGeneral } from "./General";

export const AIAnimationsMovements: React.FC<{ data?: AIOpossum }> = ({ data }) => {
  return (
    <div className="ai-animations-movements">
      <MovementGeneral data={data} />
    </div>
  );
};
