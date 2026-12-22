/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GenericFrogSynthesizer } from "../Frog";
import { GenericOwlSynthesizer } from "../Owl";
import { GenericOpossumSynthesizer } from "../Opossum";

export class GenericAnimalSFXEngine {
  public static frog = GenericFrogSynthesizer;
  public static owl = GenericOwlSynthesizer;
  public static opossum = GenericOpossumSynthesizer;
}

export const globalGenericAnimalSFXEngine = new GenericAnimalSFXEngine();
