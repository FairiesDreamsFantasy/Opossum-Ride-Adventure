/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const LearnGameArenasRegistryGeneral = {
  name: "Learn Game Arenas System Registry",
  description:
    "Scientific registry for the Grand Palace Hall interactive arena acoustics laboratory (20ft ceiling, checked B&W flooring, 7-color rainbow triangle paths, 24 bipedal Jill Opossums in gowns/aprons, 16 Emperor Jack Opossums carrying quilts up the stairway to the upstairs tatami room, and 3 live Web Audio reverb probes).",
  theme: {
    architecture: "Grand Palace / Castle Hall",
    ceilingHeightFeet: 20,
    flooring: "Checked Black and White Marble Tiles",
    runnerPaths: "7-Color Rainbow Paths with Arranged Triangles",
    upstairsDestination: "Upstairs Tatami Room via Grand Stairway",
    jillOpossumCount: 24,
    jackEmperorOpossumCount: 16
  },
  probes: ["Acoustic Clap Pulse", "Surface Footstep", "Moose Hoof"],
  timestamp: new Date().toISOString()
};
