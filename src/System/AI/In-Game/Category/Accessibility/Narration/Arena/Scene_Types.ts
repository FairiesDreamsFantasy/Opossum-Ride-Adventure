/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface SceneNarrationContext {
  levelId: number;
  levelName?: string;
  placeId: string;
  surfaceType?: string;
  theme?: string;
  longDescription?: string;
  isFoyer?: boolean;
  foyerPrompt?: string;
  foyerReverb?: string;
  foyerExtended?: string;
  settings?: {
    announceReverb?: boolean;
    extendedInfo?: boolean;
    announceDoors?: boolean;
    chatterNotifications?: boolean;
  };
}
