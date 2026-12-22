/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class FoyerNarrationRust {
  private buffer: string[] = [];
  public pushSentence(sentence: string): void {
    if (this.buffer.length < 32) this.buffer.push(sentence);
  }
  public popSentence(): string | undefined {
    return this.buffer.shift();
  }
}
