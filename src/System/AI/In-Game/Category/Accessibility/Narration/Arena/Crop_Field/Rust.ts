/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class CropFieldNarrationRust {
  private buffer: string[] = [];
  public push(s: string): void {
    if (this.buffer.length < 32) this.buffer.push(s);
  }
  public pop(): string | undefined {
    return this.buffer.shift();
  }
}
