/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class CellarNarrationRust {
  private queue: string[] = [];
  public enqueue(msg: string): void {
    if (this.queue.length < 32) this.queue.push(msg);
  }
  public dequeue(): string | undefined {
    return this.queue.shift();
  }
}
