/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 * 
 * Opossum Ride Adventure - Daisy Rose Dedicated Borrow Guard
 * Native Rust Memory Safety Bridge
 */

export class DaisyRoseStateLockRust {
  private static isLocked = false;

  public static acquireLock(): boolean {
    if (this.isLocked) return false;
    this.isLocked = true;
    return true;
  }

  public static releaseLock(): void {
    this.isLocked = false;
  }
}

export default DaisyRoseStateLockRust;
