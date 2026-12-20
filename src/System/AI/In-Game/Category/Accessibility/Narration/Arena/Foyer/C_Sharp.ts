/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class FoyerNarrationCSharp {
  private state: string = "IDLE";
  public transition(event: string): string {
    if (event === "speak") this.state = "SPEAKING";
    else if (event === "complete") this.state = "IDLE";
    return this.state;
  }
}
