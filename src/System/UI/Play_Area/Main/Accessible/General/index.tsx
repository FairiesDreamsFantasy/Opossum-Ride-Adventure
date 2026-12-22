/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * General utility functions for Accessible announcements formatting and ARIA attributes.
 */
export const AccessibleGeneral = {
  formatAnnouncement: (action: string, details?: string): string => {
    if (!details) return action;
    return `${action}: ${details}`;
  },

  getLiveRegionProps: (polite: boolean = true) => ({
    "aria-live": polite ? ("polite" as const) : ("assertive" as const),
    "aria-atomic": true,
  })
};
