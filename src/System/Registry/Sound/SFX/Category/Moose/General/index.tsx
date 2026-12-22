/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const MooseSoundRegistry = {
  id: "moose_sfx",
  name: "Moose SFX Matrix",
  subtypes: ['bull_bellow', 'cow_mating_call', 'moose_jump', 'charge_huff', 'cautionary_grunt'],
  synthesisEngine: "Web Audio API Low-Frequency Resonant Formant Synthesizer",
  cloudDependency: false
};
