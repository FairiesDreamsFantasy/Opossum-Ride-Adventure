/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiPlayBooks, GeminiPlayBooksModal } from "./Books";

export * from "./Books";

export class GeminiPlaySubsystem {
  public readonly Books = GeminiPlayBooks;
}

export const GeminiPlay = new GeminiPlaySubsystem();
