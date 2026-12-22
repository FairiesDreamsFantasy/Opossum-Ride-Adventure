/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * General Input system utilities.
 */
export const InputGeneral = {
  /**
   * Translates raw events or state checks to action commands.
   */
  isValidAction: (action: string, activeActions: string[]): boolean => {
    return activeActions.includes(action);
  }
};
