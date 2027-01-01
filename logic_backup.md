# Opossum Ride Adventure - Logic Backup & Master Specification

**Game Title:** Opossum Ride Adventure  
**License:** GNU General Public License v3 (GPL v3) & Creative Commons Attribution-ShareAlike 4.0 (CC-BY-SA-4.0)  
**Authorship & Sovereignty:** Fairies Dreams & Fantasy  
**Version:** 0.1.3  
**Branch Targets:** WorkspaceSync / Stable / Staging / System-Characters-Opossums-Protection-Shield / System-Sound-SFX-Opossum-Chatter-Shield / System-AI-InGame-Stabilization-Shield  
**Milestone Release:** v0.1.3 - Zero-Placebo Per-Key Gemini RUsage & Calibrated Quota Telemetry + Master Version Sync

---

## 1. Architecture Overview
- **Framework:** React 19 + TypeScript + Vite.
- **Styling:** Tailwind CSS with comprehensive design tokens.
- **Physics Engine:** Hamiltonian Quaternion rotation, Runge-Kutta 4 (RK4) integration, Simpson's 1/3 numerical integration.
- **DSP Sound Engine:** Radix-2 Cooley-Tukey FFT, Karplus-Strong physical string synthesis, Schroeder 4-comb 2-allpass reverberators, dedicated compact and standard opossum SFX generators.
- **AI & Rate Limiting:** Dual Token Bucket Rate Limiter, Hard Quota Floor Shield, zero unhandled API exceptions. Native game functions isolated from external API keys.

---

## 2. Character Registry & Passel Hierarchy (24 Sacred Female Opossums + Crafted Jacks)

### Rose Passel
1. **Saffron Rose (Jill)**
   - Shoulder Height: 5 feet 11 inches | Length: 95 inches | Body Fur: Red-Orange | Skin: Wheat Tan
   - Tail: Gold with pink spiral wrap | Ears: Long, Upright, neon saffron polka-dots
2. **Jahmella Rose (Jill)**
   - Shoulder Height: 6 feet | Length: 99.5 inches | Body Fur: Orange with white circles | Skin: Tan
   - Tail: Deep Pink with gold spiral | Ears: Conventional, Upright
3. **Agape Rose (Jill)**
   - Shoulder Height: 5 feet 5 inches | Length: 90.1 inches | Body Fur: Gold with pink circles bordered in purple
   - Tail: Deep Pink with 2% gold fur | Ears: Conventional, Forward Leaning
4. **Kady Rose (Jill)**
   - Shoulder Height: 5 feet 11 inches | Length: 95 inches | Body Fur: Light Gray with bronze ear circles | Skin: Honey Dark-Brown
   - Tail: Red-Orange | Ears: Long, Upright
5. **Daisy Rose (Jill - Crafted)**
   - Shoulder Height: 6 feet, and 1.00123 inches | Length: 97.5 inches (8 feet, 1.5 inches) | Width: 44.0 inches
   - Fur: Pink base coat with 4-inch yellow daisy flowers surrounded by 1.5011cm blue borders spaced 2.5013in apart | Skin: Light Peach with warm undertone (2% tan hue, 0% furry face coverage)
   - Tail: Pink base with light yellow 1.44cm spiral (30% longer tail scale) | Ears: Upright pink with dark pink inner (4% larger scale) | Eyes: Blue | Nose: Dark-pink (no nostrils)
   - Accessories: Gold tiara with light yellow gem & blue border diamond sun; green chain diamond necklace with 14in diamond charm
6. **Callie Rose (Jill - Crafted)**
   - Shoulder Height: 5 feet, 11.444401003 inches | Length: 95.8888 inches (7 feet, 11.8888 inches) | Width: 40.5 inches
   - Fur: Yellowish-gold base coat with 4.5-inch blue circles surrounded by 1.8cm indigo borders spaced 3in apart | Skin: Tan with warm undertone (0% furry face coverage)
   - Tail: Red-gold | Ears: Upright yellowish-gold (30% longer, 5% larger scale) | Eyes: Green | Nose: Red-gold
   - Accessories: White gold brass circular reading glasses; blue tiara with 6in vertical emerald gem; violet diamond necklace with 3.5in orange circular charm
7. **Eugene Rose (Jack - Compact Crafted)**
   - Shoulder Height: 3 feet 10.00932 inches | Length: 6 feet (72 inches) | Width: 28 inches | Head Width: 26.5 inches | Head Height: 28 inches
   - Fur: Light-Gray (`#9CA3AF`) | Skin: Peach (`#FFEDD5`) | Paws: White (`#FFFFFF`) | Paw Pads: Peach (`#FFEDD5`)
   - Outer Ears: Dark-Gray (`#374151`), Upright, Conventional
   - Inner Ears: Pink (`#EC4899`) | Nose: Pink (`#EC4899`) | Tail: Pink (`#EC4899`), Hairless (0% fur)
   - Eyes: Green (`#10B981`) | Furry Face: 100% standard furry face
   - Religion: Rastafari or Shintoism | Babylon-Free: True
   - Resemblance: 89.9% real-world opossum resemblance
   - Vocation: Amusement park opossum ride operator providing safe rides for idren, dwarfs, and small riders
   - Lore: Born into the Rose passel, developed lactose intolerance growth restrictions (2'5" at age 8, maturing at 3'10.1"). Embraces Japanese culture, anime, writing, gaming, and farming.

### Jasmine Passel
1. **Stacey Jasmin (Jill - Crafted)**
   - Shoulder Height: 5 feet, 8.999 inches | Length: 95.9988 inches (7.9999 feet) | Width: 38.5 inches
   - Fur: Purple base coat with yellow saddle (beagle pattern, 35% thicker fur) | Skin: Tan with yellowish undertone (0% furry face coverage)
   - Tail: Dark-pink | Ears: Upright purple with dark-pink inner lining | Eyes: Indigo | Nose: Dark-pink (no nostrils)
   - Accessories: White gold tiara with circular yellow moon gem
2. **Dale Jasmine (Jill - Crafted)**
   - Shoulder Height: 5 feet and 7.123 inches | Body Length (excl head & tail): 7.1234 inches | Width: 38.88 inches
   - Head Width: 37.77 inches | Head Height: 44.88 inches | Fur: Lavender base with green 3.777-inch roses spaced by 3.001 inches
   - Skin: Peach (0% furry face) | Nose: Pink (no nostrils) | Tail: Pink (20% longer for scale) | Paws: White, pink pads
   - Ears: Lavender solid upright (medium-long), pink inner | Eyes: Light-Green | Accessories: Gold diamond necklace with 12.5-inch horizontal diamond charm
   - Chatter Pitch: +0.008% higher than Stacey Jasmin (1278.6822864 Hz -> 442.6154064 Hz)
   - Sistren of Stacey; Triplet of Qi & Jamie; Lunar Leadership; Food Safety Advocate; Rastafari only; Primary White.
3. **Qi Jasmine (Jill - Crafted)**
   - Shoulder Height: 5 feet and 7.123 inches | Body Length: 7.1234 inches | Width: 38.88 inches | Head Width: 37.77 inches | Head Height: 44.88 inches
   - Fur: Blue base with green 4.8-inch diameter circles spaced by 1.88 inches | Skin: Peach (0% furry face) | Nose: Pink (no nostrils) | Tail: Pink
   - Paws: Yellow, pink pads | Ears: Blue upright, pink inner | Eyes: Light-Blue | Accessories: Silver diamond necklace with 11.5-inch circular diamond charm
   - Chatter Pitch: +0.002% higher than Dale Jasmine (1278.7078600 Hz -> 442.6242587 Hz)
   - Sistren of Stacey; Triplet of Dale & Jamie; Lunar Leadership; Anti-Poaching Tech Specialist; Rastafari only; Primary White.
4. **Jamie Jasmine (Jill - Crafted)**
   - Shoulder Height: 5 feet and 7.123 inches | Body Length: 7.1234 inches | Width: 38.88 inches | Head Width: 37.77 inches | Head Height: 44.88 inches
   - Fur: Solid Silver | Skin: Tan (0% furry face) | Nose: Red-Orange (no nostrils) | Tail: Red-Orange (20% longer for scale)
   - Paws: Gold, red-orange pads | Ears: Silver upright (long), red-orange inner | Eyes: Indigo
   - Chatter Pitch: +0.008% higher than Qi Jasmine (1278.8101567 Hz -> 442.6596686 Hz)
   - Sistren of Stacey; Triplet of Dale & Qi; Weather Scientist & Anti-Poaching Decoy; Rastafari only; Primary White.

### Kone-Reynolds Family
1. **Dagmar Kone-Reynolds (Jill)**: 5' 8.5" shoulder height, white with multi-colored diamond pattern.
2. **Arden-Rosie Kone-Reynolds (Jill)**: 5' 1.5" shoulder height, cream with diamond patterns.
3. **Roxanne Kone-Reynolds (Jill)**: 6' shoulder height, yellow with red-orange bordered diamonds.
4. **Ruth Kone-Reynolds (Jill)**: 6' shoulder height, pink with 25-color flower pattern.
5. **Drake Kone-Reynolds (Jack - Compact Crafted)**: 4' shoulder height, 6' body length, red with 7 silver stripes, forward-leaning ears.
6. **Rudy Kone-Reynolds (Jack - Compact Crafted)**: 3' 7.5" shoulder height, 64" body length, yellow with brown circles, side-down ears.

### Qin Family & Chin Family
- **Amara Qin (Jill)**: 5' 3" shoulder height, pure white, blue eyes.
- **Tiana Qin (Jill)**: 5' 10" shoulder height, red, blue eyes.
- **Melvin Qin (Jack - Compact Crafted - 'M' in D-R-E-A-M-S)**: 3.5 ft shoulder height, 68" body length, 34" width, 32" head width, 30" head height excluding ears. Light-tan coat, peach with yellowish hue skin, 50% furry face, red outer ears, brown inner ears (downward, side-oriented), dark-green eyes, brown nose & tail, white paws. Shintoism only, Japanese/American ethnicity. Authentic procedural opossum bark. Amara's brother-in-law.
- **Jalissa Chin (Jill)**: 5' 1" shoulder height, yellow-orange.
- **Olivia Chin (Jill)**: 5' 1" shoulder height, blond, indigo eyes.
- **Safford Chin (Jack - Compact Crafted - 'S' in D-R-E-A-M-S)**: 3' 10.0000088" shoulder height, 72" body length (6 ft), 28.5" width, 27" head width, 28" head height excluding ears. Light-Blue coat, cream skin, 2% furry face, solid brown upright ears, light-brown eyes, black nose, black tail (hairless), black paws & pads. Buddhism only, White ethnicity. Builder vocation, Kansas factory explosion resilience. Authentic procedural opossum-like bark. Jalissa Chin's brother-in-law.

### The D-R-E-A-M-S Jack Opossums Acrostic (Compact Crafted)
1. **D** - Drake Kone-Reynolds
2. **R** - Rudy Kone-Reynolds
3. **E** - Eugene Rose
4. **A** - Arnold Rose
5. **M** - Melvin Qin
6. **S** - Safford Chin
7. **Ivan Opossum**
8. **Isaac Opossum**

### Other Crafted Opossums (Opossum Passel)
- **Melissa (Jill)**: 5' 3" shoulder height, light gray.
- **Ashley (Jill)**: 5' 3" shoulder height, yellow.
- **Wanda (Jill)**: 5' 2.9999" shoulder height, light amber, indigo eyes.
- **Sandra (Jill)**: 5' 3" shoulder height, lavender.
- **Jacinta Opossum (Jill - Crafted)**: 5' 3" shoulder height, 86" length, 36" width, solid red coat, red outer ears, pink inner ears, red-orange nose (no nostrils), peach skin, dark-green eyes, white paws with red-orange pads. Twin sistren of Camryn, in-law of Melissa & Ashley. Gardener, scientist & poacher hunter. Chatter pitch +1.0% above Melissa (1313.0 Hz -> 454.5 Hz).
- **Camryn Opossum (Jill - Crafted)**: 5' 3" shoulder height, 86" length, 36" width, solid light green coat, light-green outer ears, pink inner ears, pink nose (no nostrils), olive-undertone tan skin, blue eyes, gold paws with pink pads. Twin sistren of Jacinta, in-law of Melissa & Ashley. Scientist, gardener & poacher hunter. Chatter pitch +1.5% above Jacinta (1332.695 Hz -> 461.3175 Hz).

---

## 3. Master Design Attribute Lookup Maps
All 19 crafted opossums are fully synchronized across 38 design property lookup maps in `src/System/Registry/Characters/Opossums/Attributes/Design/index.tsx`:
- `Skin_Color`, `With_Patterns`, `Fur_Color`, `Tail_Color`, `Tail_Color_With_Design`, `Nose_Color`, `Shoulder_Height`, `Body_Width`, `Body_Length_excluding_head_and_tail`, `Full_Body_Length`, `Head_Width`, `Head_Height_excluding_ears`, `Full_Head_Height`, `Total_Height_excluding_ears`, `Total_Height`, `Eye_Color`, `Snout_Length`, `Furry_Face`, `Accessories`, `Tail_Length`, `Ear_Orientation`, `Ear_Length`, `Paw_Color`, `Paw_Pad_Color`, `Ear_Color`, `Inner_Ear_Color`, `Ear_Color_With_Patterns`, `Head_Fur_Color`, `_Furry_Face_Color`, `Body_Fur_Thickness`, `Furry_Tail_Percentage`, `Paw_Size`, `Leg_Length`, `Paw_Width`, `Leg_Width`, `Has_Elegant_Chatter`, `Has_Elegant_Trot`, `Tail_Thickness`.

---

## 4. Security & Protection Covenant
- All 5,401 `src/` directories plus root `/` and `scripts/` contain an active `AGENTS.md` shield (5,406 total including `public/Assets/` code directories).
- ZERO stubbing, ZERO simplifications, ZERO deletions.
- Full verification recorded in `PROTECTIONS_NOTICES.md`.

---

## 5. Accessibility Narration & Modular Arena Hierarchy
- **Subsystem**: `src/System/AI/In-Game/Category/Accessibility/Narration/`
- **Zero-Omission Standard**:
  - **In-Game Welcome / Mount Narration (`compileRidden`)**:
    "You are riding [name], an esteemed [Gender] opossum mount. [sub] stands at a shoulder height of [shoulder height], with a body width of [width] inches and a body length of [length] inches. Coat: [fur] ([coat pattern]). [possessive] face skin is [skinLabel]. Eyes: [eyes]. Nose: [nose]. Tail: [tail]. Ears: [outerEarDesc], set in a [earLengthTerm] [earOrientTerm] orientation, and lined with a delicate [innerEars] inner-ear lining. [faceText] [feetText] [tailText] [accText] [possessive] head orientation is [pose]. Background: [description]"
  - **Selection Screen 'r' Press (`compileSelection`)**:
    "Profile of [name]. [visual signature and complete aesthetic physical description] [pronoun] features a body length of [length] inches, with a body width of [width] inches and a registered shoulder height of [shoulder height]. Perfect spacing accommodates rider heights of up to [feet] feet and [inches] inches comfortably. Nose: [nose]. Eyes: [eyes]. Background: [description]"
- **23 Individualized Opossum Profile Modules**: Each with dedicated `index.tsx` and `AGENTS.md` in `Mount/Profiles/`.
- **Modular Arenas (`Narration/Arena/`)**:
  - `Foyer/`: Floor Foyer coordinate narration (`position X, Y`), Sabine RT60 reverberance, subarenas (Entrance, Grand Tapestry Alcove, Southwest Ramp, Perimeter Walkway, Dishwasher Room).
  - `Garden/`: Garden Arena, Zen Stone Garden, Botanical Maze, Sanctuaries, Orchards, Groves, Farms.
  - `Cellar/`: Grand Cellar subterranean limestone corridors, oak aging chambers.
  - `Porch/`: Southwest Porch, 4,000-foot perimeter walkway, veranda overlook.
  - `Registry.tsx`: Dynamic routing without hard-coded conditional chains.
- **Welcome Message Subsystem (`Narration/Welcome_Message/` & `Registry/Description/Welcome_Message/`)**:
  - `WelcomeMessageEngine.compileWelcomeMessage`: Dynamic Manor welcome announcement combining game credits, accessible control guidance for Cedella and Arden Denis keyboard layouts, Speech stop directives, and full un-diluted mount narration from `MountNarrationEngine.compileRiddenOpossumProfile(opossum)` (with shoulder height, body width, length, coat pattern, ears, paws, nose, eyes, and lore).
  - Eliminates hardcoded strings from `src/System/UI/Play_Area/index.tsx`.
- **Special Protection Branch**: `System-AI-InGame-Stabilization-Shield` recorded and enforced.
- **Tracking & Synchronization**: Pushed and recorded in `WorkspaceSync` and merged to `Stable` at version `0.1.0.7.8`.

---

## 6. Milestone 0.1.0.7.8 Verification & Release Notes
- **Version Number**: `0.1.0.7.8`
- **Stage**: Stable Production
- **Elimination of Hard-Coding**:
  1. Accessibility narrations for opossums modularized into 23 distinct profile handlers with dual compilation modes (`compileRidden` and `compileSelection`).
  2. Manor arenas and coordinates split into modular domain packages (`Foyer`, `Garden`, `Cellar`, `Porch`).
  3. Manor entrance welcome message decoupled from UI view logic into `Narration/Welcome_Message/` and `Registry/Description/Welcome_Message/`.
  4. Dynamic binding of `VersionRegistry.current` across Landing Page, Footer, and Play Area.
- **Branch Synchronization State**:
  - `WorkspaceSync`: Synchronized (Active workspace sync branch with chatter protection)
  - `Stable`: Synchronized (Production baseline)
  - `Staging`: Synchronized (Special testing branch for upcoming improvements)
  - `System-Characters-Opossums-Protection-Shield`: Active shield branch ensuring crafted characters (19 female opossums, 4 jack opossums) are immune to automated overwriting
  - `System-Sound-SFX-Opossum-Chatter-Shield`: Dedicated chatter protection branch ensuring the 19 sacred female opossums' anti-clicking DSP engine remains preserved
  - `System-AI-InGame-Stabilization-Shield`: Active shield branch for narration and accessibility systems

---

## 7. Compact Steed Fleet UI Logic & Rider Calibration Standard
- **Crafted Compact Roster (D-R-E-A-M-S Acrostic)**:
  1. Drake Kone-Reynolds (`drake_kone_reynolds`): Red, 7 silver stripes, forward-leaning ears, 4'0" shoulder height.
  2. Rudy Kone-Reynolds (`rudy_kone_reynolds`): Yellow with brown circles, side-down ears, 3'7.5" shoulder height.
  3. Eugene Rose (`eugene_rose`): Light-gray, upright ears, 3'10.00932" shoulder height.
  4. Arnold Rose (`arnold_rose`): Matte white with dark-brown ovals, forward-leaning ears, 3'8" shoulder height.
  5. Melvin Qin (`melvin_qin`): Light-tan, side-down dog-like ears, 3.5' (42") shoulder height, Japanese/American Americana researcher, Shintoism.
  6. Safford Chin (`safford_chin`): Light-blue, upright ears, 3'10.0000088" shoulder height, builder, employment and finance, Buddhism.
- **Fleet Balancing Formulation**:
  - Generic Compact Opossums adjusted from 60 to 58 by removing `compact_copper_orange` and `compact_bronze_black`.
  - Total Fleet: $6\text{ Crafted Jacks} + 58\text{ Generic Jills} = 64\text{ Steeds}$ (perfect 8x8 grid compatibility).
- **Rider Height Calibration Algorithm**:
  - **Upper Bound**: 4 feet and 4.44 inches ($52.44\text{ inches}$).
  - **Formula**: $H_{\text{max}} = (4 \times 12) + 4.44 = 52.44\text{ inches}$.
  - **Compatibility**: Sean White ($39\text{ in} \le 52.44\text{ in}$) and George Blake ($52\text{ in} \le 52.44\text{ in}$) comfortably cleared.
  - **Code Standard**: `COMPACT_RIDER_HEIGHT_LIMITS` with `isRiderEligible`, `parseRiderHeightInches`, and `calculateCompactMaxRiderHeight`.
- **Branch Tracking**:
  - Synced to `WorkspaceSync` and `Stable`.

---

## 8. Ivan Opossum & Isaac Opossum Integration Specification
- **Crafted Compact Roster Expansion**:
  - **7. Ivan Opossum (`ivan_opossum`)**: Pink coat base with 48 vertical brown stripes, 3' 2.5" (38.5") shoulder height, red tail/nose, black outer ears, dark-brown inner ears, 100% furry face, Hinduism, White ethnicity, former US military veteran and poacher hunter.
  - **8. Isaac Opossum (`isaac_opossum`)**: Light-Gray coat base with 8 evenly spaced dark-brown stripes of even thickness, 3' 1.5" (37.5") shoulder height, natural opossum skin/tail/ears, dark-brown eyes, 100% furry face, Buddhism, White ethnicity, former US military veteran and poacher hunter.
- **Passel Linkage**:
  - True brothers via Opossum passel (`Passel/Opossum/Ivan` and `Passel/Opossum/Isaac`).
  - In-laws of Melissa, Ashley, Wanda, and Sandra Opossum.
- **Fleet Balancing Formulation**:
  - Generic Compact Jills adjusted from 58 to 56 by removing `compact_olive_black` and `compact_sage_black`.
  - Total Compact Fleet: $8\text{ Crafted Jacks} + 56\text{ Generic Jills} = 64\text{ Steeds}$ (maintaining the symmetric 8x8 grid).
- **Security & Protection Standard**:
  - `AGENTS.md` shields placed in `Characters/Opossums/Ivan_Opossum/`, `Characters/Opossums/Isaac_Opossum/`, `System/Registry/Characters/Opossums/Compact/Crafted/Ivan_Opossum/`, `Isaac_Opossum/`, and `System/Registry/Characters/Opossums/Passel/Opossum/Ivan/`, `Isaac/`.

---

## 9. Compact Mount Narration Subsystem Specification (`Mount/Profiles/Compact/`)
- **Isolated Subdirectory Architecture**: Created `/src/System/AI/In-Game/Category/Accessibility/Narration/Mount/Profiles/Compact/` to house narration profiles for all 8 compact crafted jack opossums separately from large crafted jill opossums.
- **Compact Profile Roster**:
  1. `Drake_Kone_Reynolds` (Drake Kone-Reynolds)
  2. `Rudy_Kone_Reynolds` (Rudy Kone-Reynolds)
  3. `Eugene_Rose` (Eugene Rose)
  4. `Arnold_Rose` (Arnold Rose)
  5. `Melvin_Qin` (Melvin Qin / Melvin Chin)
  6. `Safford_Chin` (Safford Chin)
  7. `Ivan_Opossum` (Ivan Opossum)
  8. `Isaac_Opossum` (Isaac Opossum)
- **Compact Base Narration Helper (`CompactBaseNarration`)**:
  - Encapsulates exact zero-omission string formatting for compact mounts.
  - Incorporates compact rider height limit narration ("Perfect compact spacing accommodates rider heights of up to 4 feet and 4.44 inches comfortably").
  - Formats mandatory biometric parameters (`shoulder height`, `body width`, `body length`, `head width`, `head height excluding ears`) to satisfy `MountNarrationEngine.validateProfileIntegrity`.
- **Narration Registry Fortification (`Registry.tsx`)**:
  - Mapped all 8 compact IDs in `NarrationRegistry.compileRidden` and `NarrationRegistry.compileSelection`.
  - Dynamic fallback cases fortified with explicit `head width` and `head height` text literals to guarantee zero missing biometric warnings across all compact and generic mounts.

---

## 10. "Crafted By Fairies Dreams & Fantasy" 19-Jill Roster Isolation & Protection Shield Specification
- **19-Jill Roster Integrity**: `OPOSSUM_CHARACTERS` in `/src/Characters/Opossums/index.ts` is strictly isolated to contain exclusively the 19 sacred handcrafted female (Jill) opossums:
  1. Melissa Opossum (`melissa`)
  2. Ashley Opossum (`ashley`)
  3. Amara Qin (`amara_qin`)
  4. Saffron Rose (`saffron_rose`)
  5. Jalissa Chin (`jalissa_chin`)
  6. Arden-Rosie Kone-Reynolds (`arden_rosie_kone_reynolds`)
  7. Jahmella Rose (`jahmella_rose`)
  8. Dagmar Kone-Reynolds (`dagmar_kone_reynolds`)
  9. Agape Rose (`agape_rose`)
  10. Roxanne Kone-Reynolds (`roxanne_kone_reynolds`)
  11. Tiana Qin (`tiana_qin`)
  12. Wanda Opossum (`wanda`)
  13. Olivia Chin (`olivia_chin`)
  14. Ruth Kone-Reynolds (`ruth_kone_reynolds`)
  15. Kady Rose (`kady_rose`)
  16. Sandra Opossum (`sandra`)
  17. Daisy Rose (`daisy_rose`)
  18. Callie Rose (`callie_rose`)
  19. Stacey Jasmin (`stacey_jasmin`)
- **Category Categorization Safeguard**:
  - Ivan Opossum (`ivan_opossum`) and Isaac Opossum (`isaac_opossum`) are removed from `OPOSSUM_CHARACTERS` and restricted to `CRAFTED_COMPACT_DEFINITIONS` in `/src/System/Registry/Characters/Opossums/Compact/index.tsx`.
  - Guarantees zero gender/category overlap or layout confusion on the "Crafted By Fairies Dreams & Fantasy" tab.
- **Crafted Registry General & Index Fortification**:
  - `/src/System/Registry/Characters/Opossums/Crafted/General/index.tsx` includes all 19 sacred Jills in `CraftedOpossumsRegistry.characters`.
  - `/src/System/Registry/Characters/Opossums/Crafted/Index/index.tsx` exposes `validateIntegrity()` to verify 19-Jill count and zero-stub compliance.
- **Protection Lock Branch**:
  - `Crafted-By-Fairies-Dreams-And-Fantasy-Lock-Shield` branch created and synchronized to lock the 19-Jill roster and prevent dilution.

---

## 11. Upgraded Elegant Chatter Sound Architecture & Button Action Specification
- **Clean Click-Free Chatter Synthesis (`playChatterSound`)**:
  - Located in `/src/System/Sound/SFX/Category/Opossum/Elegant/Play_Chatter/index.tsx`.
  - Generates smooth exponential sweep ($1200\text{ Hz} \to 400\text{ Hz}$) over a sawtooth waveform when `isRetro = false`.
  - Eliminates clicking transients, providing an upgraded elegant chatter sound.
- **Button Audio Mapping & Preservation Standard**:
  - **"Start Game" Buttons**: Standardized across Landing Page, Interstitial Ads, and Learn Game Sounds to invoke `playProceduralSound("chatter")` (triggering clean click-free elegant chatter).
  - **"Skip Ad" Button**: Triggers `playProceduralSound("chatter")` for a clean, click-free audio transition into gameplay.
  - **Rider Selection "Next" Button**: Preserved as is.
  - **Opossum Selection Screen Buttons ("Go Back", "Next", "Ride Now")**: Preserved as is without arbitrary modification.
- **Offline Compact Synthesizer Isolation**:
  - Compact steeds route vocalizations through dedicated procedural snuffles (`playCompactOpossumSnuffle`) and chuffs (`playCompactOpossumChuff`), completely isolated from crafted Jill chatter sweeps.

---

## 12. "When Babylon Falls" BGM Restoration & Menu Integration
- **Synthesizer Engine (`src/System/Sound/BGM/Category/African/When_Babylon_Falls/index.tsx`)**:
  - 110 BPM tempo scheduler with African Pentatonic scale transposition (`AfricanPentatonic`).
  - Dual Dundun bass on beats 1 and 3; Djembe slap on beats 2 and 4; upbeat Djembe tone on beat 3.
  - Deep sub-bass resonance (`playDeepBass`) and marimba melodies (`playMarimba`).
- **Toolbox Menu Integration (`src/System/Components/Menu_Bar/Crafted/index.tsx`)**:
  - Registered `{ label: "When Babylon Falls", id: "when_babylon_falls" }` in the active track selection list.
- **Sound Engine Mapping (`src/System/Sound/index.tsx`)**:
  - Dispatches `playWhenBabylonFalls(ctx, dest)` on both `"babylon"` and `"when_babylon_falls"` track identifiers.

---

## 13. Roster Expansion: 24 Large Crafted Jills (32 Total Opossums) & 8 Riders Master Specification
- **Sacred Jill Fleet Expansion (24 Large Crafted Jills)**:
  1. Melissa (`melissa`)
  2. Ashley (`ashley`)
  3. Amara Qin (`amara_qin`)
  4. Saffron Rose (`saffron_rose`)
  5. Jalissa Chin (`jalissa_chin`)
  6. Arden-Rosie Kone-Reynolds (`arden_rosie`)
  7. Jahmella Rose (`jahmella_rose`)
  8. Dagmar Kone-Reynolds (`dagmar_kone_reynolds`)
  9. Agape Rose (`agape_rose`)
  10. Roxanne Kone-Reynolds (`roxanne_kone_reynolds`)
  11. Tiana Qin (`tiana_qin`)
  12. Wanda Opossum (`wanda`)
  13. Olivia Chin (`olivia_chin`)
  14. Ruth Kone-Reynolds (`ruth_kone_reynolds`)
  15. Kady Rose (`kady_rose`)
  16. Sandra Opossum (`sandra`)
  17. Daisy Rose (`daisy_rose`)
  18. Callie Rose (`callie_rose`)
  19. Stacey Jasmin (`stacey_jasmin`)
  20. Dale Jasmine (`dale_jasmine`) - Lavender with green roses, $5\text{ ft } 7.123\text{ in}$ shoulder, $7.1234\text{ in}$ length, gold diamond necklace, food safety advocate, smooth nose (no nostrils).
  21. Qi Jasmine (`qi_jasmine`) - Blue with green circles, $5\text{ ft } 7.123\text{ in}$ shoulder, $7.1234\text{ in}$ length, silver diamond necklace, anti-poaching tech, smooth nose (no nostrils).
  22. Jamie Jasmine (`jamie_jasmine`) - Solid silver, $5\text{ ft } 7.123\text{ in}$ shoulder, $7.1234\text{ in}$ length, weather scientist decoy, smooth nose (no nostrils).
  23. Jacinta Opossum (`jacinta_opossum`) - Solid red, $5\text{ ft } 3\text{ in}$ shoulder, $86\text{ in}$ length, twin of Camryn, gardener/scientist/poacher hunter, smooth nose (no nostrils).
  24. Camryn Opossum (`camryn_opossum`) - Light green, $5\text{ ft } 3\text{ in}$ shoulder, $86\text{ in}$ length, olive-undertone tan skin, gold paws, twin of Jacinta, smooth nose (no nostrils).
- **8 Packed Riders Master Roster**:
  1. Fairy-Rider (`fairy-rider`)
  2. Mary (`mary`)
  3. Edward (`edward`)
  4. George Blake (`george`)
  5. Angela Blake (`angela`)
  6. Sean White (`sean`)
  7. Shannon White (`shannon`)
  8. Femmy (`femmy`) - $3\text{ ft } 11\text{ in}$ height, Black ethnicity, dark-brown skin, red hair, green eyes, modest Rastafari beige onesie with black horizontal stripes and rainbow circles, flat yellow shoes. Circus actress, awareness advocate, poacher hunter hardware technician.
- **Master Equilibrium**: 24 Jills + 8 Compact Jacks = 32 Total Opossums; 8 Packed Riders.

---

## 14. Crop Fields (`Arena/Crop_Field/`), Vegetable Fields (`Arena/Vegetable_Field/`), & Aligned World 1 ("Gardens, Orchards, and Farms" `Level_0`–`Level_40`)
- **World 1 Boundaries**: Strictly bounded to **`Level_0` through `Level_40`** (41 modules). Mines reside in `World/3/`; Wilderness & Mountains reside in `World/4/`.
- **Horse Farm Alignment**: `horse_farm` slotted at `Level_18` directly before `cattle_farm` (`Level_19`).
- **Crop Fields (`Levels 20–31`, 12 Sub-Arenas)**: `wheat_field` (`20`), `corn_field` (`21`), `barley_field` (`22`), `rice_field` (`23`), `oats_field` (`24`), `sorghum_field` (`25`), `rye_field` (`26`), `millet_field` (`27`), `buckwheat_field` (`28`), `quinoa_field` (`29`), `amaranth_field` (`30`), `spelt_field` (`31`).
- **Vegetable Fields (`Levels 32–40`, 9 Sub-Arenas)**: `carrot_field` (`32`), `potato_field` (`33`), `tomato_field` (`34`), `cabbage_field` (`35`), `onion_field` (`36`), `broccoli_field` (`37`), `squash_field` (`38`), `spinach_field` (`39`), `bell_pepper_field` (`40`).
- **Triangular Slate Stone Path (`System/Building_Blocks/Triangular_Stone_Path/`)**:
  - Ground-oriented path (`pathPattern: "ground"`), sky rendering completely unaltered.
  - Paved with flat triangular **Slate** stone blocks cycling through **36 distinct colors**: White, Pink, Blue, Green, Yellow, Red, Orange, Purple, Indigo, Lavender, Silver, Gold, Bronze, Platinum, Brass, Gray, Black, Red-Orange, Yellow-Orange, Blue-Green, Blue-Violet, Red-Violet, Violet, Yellow-Green, Coral, Amber, Brown, **Caramel** (corrected from `"Carmel"`), Toffee, Tan, Peach, Ocean, Light-Green, Light-Blue, Sky Blue, Emerald.
  - Bordered along both left and right edges by **12-inch (`0.3048 m`) triangular divider stones** alternating Red, Gold, and Green.
  - Footstep Acoustics: Verified **Slate** frequency profile (`1650 Hz`, `Q = 4.8`, `gain = 1.18`, `thudFreq = 105`), prioritized ahead of generic `stone`.
- **Triangular Stone Fence Obstacle (`System/Building_Blocks/Triangular_Stone_Fence/`)**:
  - Stacked triangular slate stone fence (`1.4 m` height, `> 0.8 m` opossum jump clearance).
  - Deterministically spaced **`500 m` minimum to `2,000 m` maximum** apart across Crop & Vegetable Fields.
  - Exclusively replaces rocks, garden plants, and wooden garden fences in Crop & Vegetable Fields, with dedicated collision audio (`playTriangularStoneFenceCollision`).
- **Ethical Agriculture & Wildlife**:
  - Autonomous solar farm robotics (harvesters, sensor rovers, irrigation booms) paired with dignified human stewardship; zero slavery or plantation depictions.
  - Wildlife & Opponents: Monkeys riding moose, unmounted wild moose, feral pigs, and loose unmounted roaming monkeys (`radar` + `physics` + `Graphical_Renderer`).
- **Audio & Accessibility**:
  - Wind-rustling crop ambience (`System/Sound/BGM/Category/Ambience/Crop_Field/`).
  - Zero-fallback Accessibility Narrations (`System/AI/In-Game/Category/Accessibility/Narration/Arena/Crop_Field/` + `Vegetable_Field/` + `Registry.tsx`).

---

## 15. Wilderness Suite (`Arena/Wilderness/`) & World 4 ("The Great Outdoors, Wilderness and Mountains" `Level_1`–`Level_40`)
- **Consolidated Wilderness Folder (`src/Arena/Wilderness/`)**: Contains 5 biome families with 8 sub-arenas each (40 total):
  - `Desert/` (8), `Forest/` (8), `Plain/` (8), `Mountains/` (8), and natural `Cave/` (8 — distinct from simulated caves in `src/Arena/Cave/`).
- **World 4 Rules (`src/World/4/`)**:
  - Strictly **`Level_1` through `Level_40`** (**NO `Level_0`**, **NO `Level_N`/`Level_*`**).
  - Arranged in 8 assorted 5-biome rounds (`[Desert, Forest, Plain, Mountains, Cave] × 8`).
- **Wilderness Physics & Obstacles**:
  - Zero fences, zero garden plants, zero triangular stone fences, and zero blocking rocks.
  - Spawns elevated `"stone_platform"` structures (`width: 6.0 m`, `height: 1.1 m`) to jump onto and ride over with matched stone footsteps.
- **Wilderness Acoustics**:
  - Scientific biome ambience (`System/Sound/BGM/Category/Ambience/Wilderness/`) and terrain-specific footstep profiles (`basalt`, `limestone`, `moss`, `peat`, `silt`, `ice`, `sand`, `gravel`, `slate`, `granite`, `marble`).
- **World 2 & World 3 Alignment**:
  - World 2 decluttered to `Level_0`–`Level_7` (Temple Courtyard + 7 unique Temple arenas).
  - World 3 Index & Levels metadata aligned with Simulated & Natural Mines (`Level_0`–`Level_30`).

---

## 16. Ivan Opossum & Isaac Opossum Fallback-Elimination Wiring Specification
- **Compact Crafted Registry (`src/System/Registry/Characters/Opossums/Compact/Crafted/index.tsx`)**:
  - Registered `ivan_opossum: IvanOpossum` and `isaac_opossum: IsaacOpossum` in `COMPACT_CRAFTED_OPOSSUMS_REGISTRY` and `COMPACT_CRAFTED_OPOSSUMS_LIST`, eliminating generic `3 feet` dimension, `"Perched Forward"` posture, generic bio, and `"snuffle"` SFX fallbacks during `convertCompactToCharacter()`.
  - `OPOSSUM_CHARACTERS` in `src/Characters/Opossums/index.ts` remains strictly isolated to the 24 Sacred Crafted Jills.
- **Design Attribute Maps (`src/System/Registry/Characters/Opossums/Attributes/Design/index.tsx`)**:
  - Synchronized `ivan_opossum` and `isaac_opossum` across all 39 attribute lookup maps (`Skin_Color`, `With_Patterns`, `Fur_Color`, `Tail_Color`, `Tail_Color_With_Design`, `Nose_Color`, `Shoulder_Height`, `Body_Width`, `Body_Length_excluding_head_and_tail`, `Full_Body_Length`, `Head_Width`, `Head_Height_excluding_ears`, `Full_Head_Height`, `Total_Height_excluding_ears`, `Total_Height`, `Eye_Color`, `Snout_Length`, `Furry_Face` (`100.0`), `Accessories`, `Tail_Length`, `Ear_Orientation`, `Ear_Length`, `Paw_Color`, `Paw_Pad_Color`, `Ear_Color`, `Inner_Ear_Color`, `Ear_Color_With_Patterns`, `Head_Fur_Color`, `_Furry_Face_Color`, `Body_Fur_Thickness`, `Furry_Tail_Percentage`, `Paw_Size`, `Leg_Length`, `Paw_Width`, `Leg_Width`, `Has_Elegant_Chatter` (`false`), `Has_Elegant_Trot` (`false`), `Tail_Thickness`, `Visual_Mapping`).
- **Accessibility & Hotkey Narration**:
  - `Base_Narration.tsx` maps `"Standard for real opossums"` / `"Same as real opossums"` to `"standard real-opossum"` rather than `"upright"`.
  - `Opossum_Selection_Screen/index.tsx` routes pressing `'r'` on the `COMPACT` tab to `convertCompactToCharacter(selectedCompact)` instead of falling back to `currentOpossum`.
- **2D / 3D / Polygon / POV Renderers (`Ivan_Opossum/Animations/`, `Isaac_Opossum/Animations/`, `Graphical_Renderer/index.tsx`)**:
  - Dedicated `drawIvan2D`/`drawIvan3D`/`drawIvanPolygons` (pink coat + 48 vertical brown stripes, 100% furry peach-pink face, black outer ears, dark-brown inner ears, brown eyes, red nose, red tail) and `drawIsaac2D`/`drawIsaac3D`/`drawIsaacPolygons` (light-gray coat + 8 evenly spaced dark-brown stripes, 100% furry face, dark outer ears, natural pink inner ears, dark-brown eyes, pinkish-red nose, natural pink tail), wired across 2D Foyer Blueprint, 2D Course World View, 3D/wireframe rider renderers, and POV view.
- **Compact Selection UI & AI Preview Modules**:
  - Added `AI/In-Game/Category/UI/Opossum_Selection_Screen/Compact/Crafted/{Ivan_Opossum,Isaac_Opossum}/` with `AGENTS.md` shields and registered them in `COMPACT_CRAFTED_AI_PREVIEWS`.
  - Updated `Opossum_Selection_Screen/Main/Compact/index.tsx` and `Opossum_Selection_Screen/Main/index.tsx` to play crafted barks on selection, render authentic stripe counts on cards & canvas previews, and display exact crafted biographies, dimensions, and synthesizer labels.

---

## 17. Feral Pig AI Lane-Switching & Compact Jack Jump-Impact Stun Specification
- **Path-Based Feral Pig AI (`FeralPigAIController.updateCoursePigAI`)**:
  - Wired into `updateStandardPhysics` (`src/System/Engine/Science/Physics/index.tsx`) with level-scaled unpredictability (`computeLevelDifficulty(levelId)` spanning `0.08` at Level 1 up to `1.0` at Level 40+).
  - Pigs unpredictably switch across **ANY lane (`-1`, `0`, `1`)** with smooth `xOffset` interpolation, Boar charging (`chargeSpeedMultiplier: 1.45`), and Sow evasive agility (`1.25×`).
  - Emits typical pig grunts (`playPigLaneSwitchGrunt`: `GenericBoarSynthesizer.playBoarGrunt` / `GenericSowSynthesizer.playSowGrunt`) on lane transitions within `120 m`.
- **Non-Stomp Jump-Impact Model & Compact Jack Calibration (`GeneralEngineUtils`)**:
  - Preserves existing jump-impact checks (`playerY > 0.8`) for feral pigs and unmounted moose (no stomp mechanics).
  - `calculateMountedJumpProfile` scales jump arc by `Shoulder_Height` and `Leg_Length` (`Short` `0.84×`, `Medium` `0.93×`, `Standard` `1.0×`, `Long` `1.04×`) and computes mounted momentum from allometric opossum + rider mass and forward velocity.
  - `evaluateCompactPigImpact` compares mounted impulse against pig inertial mass (`Boar 99.79 kg` / `Sow 79.38 kg`): lighter compact Jack impacts stun active feral pigs (`state = "stunned"`, `stunnedUntil = now + 3200 ms`, `+25` points), while a follow-up jump impact on a stunned pig (or full-momentum / large Jill impact) smashes cleanly (`+100` points).
- **Stun Audio & Zero Stunned TTS**:
  - `FeralPigVocalSound.playStunned` synthesizes a realistic winded exhale burst + dazed downward formant groan (`playPigStunnedVocal`).
  - Zero TTS description emitted on feral pig stun.

---

## 18. World 1 Level 40 -> World 2 Level 0 Progression, Temple Courtyard, & 40-ft Ceiling Temple Foyer Specification
- **World Progression Bridge (`src/Levels/index.ts`, `src/System/Utilities/persistence.ts`, `src/System/Engine/Science/Physics/index.tsx`)**:
  - Completing **World 1 Level 40** (`bell_pepper_field`) unlocks World 2 Level 0 (`temple_courtyard`) and transitions seamlessly into World 2 (`startLevel(0, 2)`).
  - Entering the East wall archway of the **Temple Foyer** (`X = 7000, Y ∈ [1490, 1510], 20 ft × 20 ft`) completes World 2 `Level_0` and launches **World 2 Level 1** (`temple_grand_fairy`).
  - `worldId` and `isExploration` flags allow World 2 areas to remain optionally exploratory rather than strictly path-bound. World 1 `Floor Foyer` (`floor_foyer`) and World 2 `Temple Courtyard` (`temple_courtyard`) remain strictly separated by `placeId`.
- **Central Temple Courtyard (`4000 ft × 3000 ft`, `X ∈ [0, 4000]`, `Y ∈ [0, 3000]`)**:
  - Outdoor stone-paved plaza (`stone` footstep profile), **`25 ft`** large stone-block perimeter walls.
  - Excludes feral pigs, monkeys riding moose, unmounted moose, and edible treats.
  - Spawn: `(X = 0, Y = 1500)` facing East.
  - West wall (`X = 0`): Closed & locked door (`Y ∈ [1490, 1510]`) overlooking a long road and distant World 1 crop field horizon.
  - East wall (`X = 4000`): Temple wall with large N64/007-inspired open windows and `20 ft × 20 ft` double pocket sliding stone doors centered at `Y ∈ [1490, 1510]`.
- **North Flower Garden (`4000 ft × 2000 ft`, `X ∈ [0, 4000]`, `Y ∈ [3000, 5000]`)**:
  - `grass` surface footsteps, `10 ft` North/South walls, North gate at `Y = 3000, X ∈ [2990, 3010]`, `36` large flowers, West crop-field overlook opening, East Temple window opening, North green horizon + game sky.
- **South Outdoor Tea Area (`4000 ft × 2000 ft`, `X ∈ [0, 4000]`, `Y ∈ [-2000, 0]`)**:
  - `tile` surface footsteps, South gate at `Y = 0, X ∈ [2990, 3010]`, `20 ft` high canopy with 3 skylights, 8 spaced outdoor tea tables with tea and pastries, West crop-field overlook opening, East Temple wall, South green horizon + game sky.
- **Temple Entrance Foyer (`3000 ft × 3000 ft`, `X ∈ [4000, 7000]`, `Y ∈ [0, 3000]`)**:
  - Enclosed buffer room before World 2 Level 1 with a **`40 ft` high ceiling** and `tile` footsteps over a **`24" × 24"` (`2 ft × 2 ft`) Black & Green checkerboard** tile floor.
  - Carved interior walls keeping `1490–1510 ft` markers clear: East/West/South display light-blue sky, white clouds, and gold pyramids; North displays light-blue sky and a green horizon. East exit archway (`X = 7000, Y ∈ [1490, 1510]`) starts World 2 Level 1.
- **Crafted Stone Door (`Flowers_Stars_Diamonds_and_Rainbow_Stone_Door_With_Carvings`)**:
  - Located under `System/Building_Blocks/Doors/Sliding_Doors/Crafted/`, SFX under `System/Sound/SFX/Door/Sliding_Door/Crafted/`, and AI under `System/AI/In-Game/Category/Building_Blocks/Doors/`.
  - Double pocket doors carved with flowers, painted rainbows, diamonds, and 5-point stars disappearing into the Temple wall with audible stone friction sweeps on open/close, **zero post-close click**, and `screenReaderAnnouncement: false` by default.

---

## 19. Caprine Cameo Roster (16 Core Goats + Juvenile Kids) & `Goat_Farm` Herd Specification
- **Origin & Attribution**: Friendly non-blocking NPC cameos adapted from *Goat Ride Adventure* (`FairiesDreamsFantasy/Goat_Ride_Adventure`, `main` branch, Fairies Dreams & Fantasy Arcade), integrated exclusively into **`goat_farm` (`World 1, Level 14`)**.
- **16 Core Goat Cameos (`src/Characters/Goats/<GoatName>/`)**:
  1. **Snowy** (`female`, White, Cream horns, Amber eyes, `8.5 ft × 5.5 ft`, `small`, `230 Hz` sawtooth)
  2. **Thunder** (`male`, Grey, Black curved horns, Brown eyes, `9.2 ft × 6.5 ft`, `large`, `125 Hz` sawtooth+triangle)
  3. **Shadow** (`female`, Charcoal, Hornless `None`, Black eyes, `8.2 ft × 5.2 ft`, `small`, `180 Hz` triangle+sawtooth)
  4. **Bella** (`female`, Cream, Gold-tinted horns, Blue eyes, `8.8 ft × 5.8 ft`, `large`, `330 Hz` sine+triangle)
  5. **Goliath** (`male`, Brown, Ivory horns, Green eyes, `12 ft × 8.5 ft`, `largest`, `85 Hz` sawtooth+sub-sine)
  6. **Freckles** (`female`, Spotted, Tan horns, Hazel eyes, `8.2 ft × 5.4 ft`, `small`, `295 Hz` square sweep)
  7. **Obsidian** (`male`, Jet Black, Obsidian horns, Dark Red eyes, `9.2 ft × 6.1 ft`, `large`, `110 Hz` sawtooth+square)
  8. **Ginger** (`female`, Orange, White horns, Amber eyes, `8.4 ft × 5.5 ft`, `small`, `250 Hz` sawtooth)
  9. **Quicksilver** (`male`, Silver, Silver horns, Blue eyes, `8.9 ft × 5.9 ft`, `large`, `350 Hz` sine sweep)
  10. **Patches** (`female`, Tri-color, Cream horns, Brown eyes, `8.3 ft × 5.4 ft`, `small`, `195 Hz` sawtooth)
  11. **Dusty** (`male`, Tan, Grey horns, Hazel eyes, `9.1 ft × 6.0 ft`, `large`, `175 Hz` bandpass sawtooth)
  12. **Luna** (`female`, Deep Purple, Pearly horns, Violet eyes, `8.6 ft × 5.6 ft`, `small`, `270 Hz` sine+triangle)
  13. **Aurum** (`male`, Golden, Gold horns, Golden eyes, `9.3 ft × 6.2 ft`, `large`, `200 Hz` triangle+sawtooth)
  14. **Alpine** (`female`, White/Grey, Curved Black horns, Ice Blue eyes, `8.8 ft × 5.7 ft`, `large`, `240 Hz` sawtooth)
  15. **Willow** (`female`, Dappled Brown, Budding horns, Green eyes, `8.1 ft × 5.3 ft`, `small`, `310 Hz` triangle)
  16. **Ruby** (`female`, Reddish-Brown, Dark Brown horns, Amber eyes, `8.8 ft × 5.8 ft`, `large`, `150 Hz` dual sawtooth)
- **6 Juvenile Goat Kids (`src/Characters/Goats/Kids/`)**: **Pip**, **Clover**, **Pebble**, **Bramble**, **Sprout**, and **Sunny** (`4.1 ft × 2.8 ft`, `size: "kid"`, `405–470 Hz` soft kid bleats), paired with companion adults in hillside herds.
- **Off-Path Pasture Placement & Soft Audio**:
  - Herd boundaries strictly clamped to Left/Right pastures (`|xOffset| ∈ [8.2 m, 17.4 m]`, outside the 3-lane track) with wooden climbing ramps/knolls (`onRamp`, `heightOffset`), smooth grazing head-dip animation (`headDip`, `grazePhase`), and gently attenuated FM vocal/hoof SFX (`System/Sound/SFX/Category/Goat/`).

---

## 20. Dynamic Opponent Radar (`o` / `Shift+O`) & Kinematic Moving Feral Pigs
- **Opponent Scan (`InGameRadarScanner` in `System/AI/In-Game/Category/Accessibility/Radar/`)**:
  - Active on both **Cedella** and **Arden Denis** layouts via `"o"` (`scan_opponents`) and `Shift+O` (`cycle_opponents`).
  - Spatially indexes and sorts Moose/Monkey opponents, Feral Pigs, and loose Monkeys by 3D Euclidean distance ($O(N \log N)$), classifying `close` ($\le 50\text{ m}$), `mid` ($50\text{--}180\text{ m}$), and `far` ($> 180\text{ m}$) horizons with closing-speed ETA projection (`projectTrajectory`). Peacefully off-path cameo NPC goats stay strictly excluded.
  - **Controls (`o` / `Shift+O`)**: Single `o` announces nearest threat + dynamic mid/far horizon summary ending with `"Press Shift-O to toggle."` when multiple targets exist; pressing `Shift+O` toggles cleanly through `2nd -> 3rd -> ... -> farthest -> 1st` targets without a timed window using `scannedOpponentId`.
- **Moving Feral Pigs (`FeralPigAIController` / `FeralPigNavigator` / `FeralPigBehaviorEngine`)**:
  - Pure SI kinematics ($\text{m}, \text{m/s}, \text{s}$) moving pigs continuously along $Z$ patrol corridors and laterally across all lanes/verges (`[-5.6 m, +5.6 m]` on track arenas; expanded outside-path wilderness envelope `[-11.8 m, +11.8 m]` on Wilderness arenas).
  - Real gait-classified stride footsteps (`walk`, `trot`, `gallop`, `charge`) calibrated to arena surfaces (`soil`, `grass`, `dirt`, `stone`, `wood`) with stereo panning + `forage_snuffle` and `alert_chuff` vocals, animated trotter legs from `gaitPhase`, and interactive sound cards in `Learn_Game_Sounds/Feral_Pigs/`.

---

## 21. Modular Physical Acoustics Architecture & Polyglot Stabilization (`v0.1.0.8`)
- **Six Modular Flat Files inside `src/System/Engine/Science/Acoustics/` (guarded by `Acoustics/AGENTS.md`)**:
  - `AcousticStabilizer.ts`: Lock-free pre-allocated `AcousticRingBuffer` (`Float64Array`, RMS energy), IEEE 754 denormal flushing, Nyquist clamping, soft-knee hyperbolic tangent limiter, polyphonic 1 / sqrt(voices) energy normalizer, exponential parameter slew smoother, and biquad pole unit-circle check.
  - `WavePropagationPhysics.ts`: Humid speed of sound, Mach-clamped Doppler shift & pitch ratio, ISO 9613-1 atmospheric absorption, inverse-square + absorption attenuation, and multi-band atmospheric attenuation solver.
  - `RoomReverbAcoustics.ts`: Eyring-Norris RT60 reverberation time, Helmholtz cavity resonance, rectangular chamber eigenmodes, 4x4 unitary Householder FDN diffusion matrix step, and arena acoustic spec resolution (`ARENA_ACOUSTIC_SPECS`).
  - `SpatialBinauralSolver.ts`: Equal-power stereo panning, Woodworth-Schlosser spherical-head ITD, and slew-smoothed 3D spatial vector calculations.
  - `SurfaceImpactResonance.ts`: 26-surface material resonance registry and mass-velocity kinetic impact amplitude/pitch scaling.
  - `BioAcousticFormants.ts`: Vocal tract tube formant resonance equations, allometric body-mass pitch scaling, and pole-verified RBJ digital bandpass filter design.
- **Polyglot Computer-Science Stabilization Extensions & Runtime Wiring**:
  - **C (`NativeCEngine`)**: `sanitizeFloat64Bounds` and Fletcher-16 `computeTelemetryChecksum16`.
  - **C++ (`EngineKinematicsKernelCPP`)**: `stabilizeDampedVerlet` energy-damped particle integration.
  - **C# (`SystemRegistryContractCSharp`)**: `validateFrameAndAcousticInvariants` immutable runtime invariant guard (`Opossum-System-Registry-v0.1.0.8`).
  - **WebAssembly (`WebAssemblyCoreEngine`)**: `stabilizeFloat64` and `computeDspSafetyGain`.
  - **Python (`ScientificPythonEngine`)**: `stabilizeDeltaSeries` trimmed-mean frame jitter outlier filter.
  - **Active Wiring**: Integrated across `Sound/Engine/index.tsx`, `Sound/index.tsx`, `Sound/SFX/index.ts`, `Feral_Pig/Spatial/General/index.tsx`, `Engine/Optimization/index.ts`, `UI/Play_Area/index.tsx`, and `Security/Sentinel/Integrity_Web.ts`.
  - **Version Synchronization**: Updated to `0.1.0.8` across `System/Registry/Version/index.tsx`, `System/Registry/C_Sharp/index.ts`, `VERSION.txt`, `public/VERSION.txt`, and `package.json`.

---

## 22. Modular Computer-Science & Math Expansion (`Mathematics`, `Sound/Engine`, `Visuals/*`, `AI/In-Game/Category/Visuals/Animations`)
- **`System/Engine/Mathematics/`**: Added `NumericalStabilizer.ts`, `QuaternionKinematics.ts`, `MatrixTransformSolver.ts`, `NumericalIntegrators.ts`, `InterpolationSplines.ts`, `StatisticalRobustness.ts`; wired into `MathematicsEngine`.
- **`System/Sound/Engine/`**: Added `AudioGraphStabilizer.ts`, `EnvelopeDynamicsProcessor.ts`, `BiquadFilterDesigner.ts`, `HarmonicOscillatorBank.ts`, `SpectralMeteringAnalyzer.ts`, `PolyphonicVoiceScheduler.ts`; wired into `SoundEngine`, `HighPrecisionSoundEngine.generateVocalSweep`, and `DedicatedSFXSynthesizer.enforceVoiceLimit` / `playTickChime`.
- **`System/Visuals/Animations/` & `System/Visuals/Pixelations/`**:
  - `2-D/`: `TwoDTransformKernel.ts`, `TwoDSpriteSequencer.ts`, `TwoDEasingCurves.ts` wired into `TwoDAnimationSystem`.
  - `3-D/`: `SpatialStabilizer3D.ts`, `QuaternionKinematics3D.ts`, `PerspectiveFrustumProjection.ts`, `SkeletalGaitKinematics3D.ts`, `SurfaceNormalLighting3D.ts`, `BoundingVolumeCulling3D.ts` wired into `ThreeDAnimationSystem`, `VisualEngineSubsystem`, `HighPrecisionVisualEngine`, and `VisualRenderingFilterEngine.project3D`.
  - `Polygons/`: `PolygonTessellationKernel.ts`, `PolygonTransformPipeline.ts`, `PolygonDeformationSolver.ts` wired into `PolygonSystem` and `PolygonRenderer`.
  - `Pixelations/`: `PixelGridQuantizer.ts`, `BayerDitherMatrix.ts`, `DownsampleBlockSolver.ts` wired into `PixelationSystem` and `VisualRenderingFilterEngine.applyPostFilters`.
  - `Geometry/`: `GeometryVectorMath2D.ts`, `GeometryCurveEvaluator.ts`, `GeometryCollisionShapes.ts` wired into `GeometrySystem`.
  - `Color_Palette/`: Added `ColorSpaceMath.ts`, `Color_Palette/index.tsx`, `Monochrome/` (`LuminanceWeightsKernel.ts`, `OrderedHalftoneSolver.ts`), `Monochrome/Grayscale/` (`GrayscaleHistogramSolver.ts`, `GrayscaleToneMapper.ts`, `index.tsx` wired into `MonochromeSystem` and `GrayscaleSystem`), `Pattern_Palette/` (`ProceduralPatternSampler.ts`, `TilingFrequencyStabilizer.ts`), and `Texture_Palette/` (`ProceduralNoiseFields.ts`, `SurfaceBRDFCalculator.ts`).
- **`System/AI/In-Game/Category/Visuals/Animations/`**: Added `KeyframePredictorAI.ts`, `FrameBudgetGovernorAI.ts`, `ProceduralGaitBlenderAI.ts`, `PaletteMoodClassifierAI.ts`, wired into `VisualAnimationsAI`, `VisualAnimationsEngine`, `VisualEngine`, `AI/In-Game/index.tsx`, and `Integrity_Web.ts` (verified for existence and callable signatures).

---

## 23. Mobile Portrait Pause, Pause Input Guards, Ambience-Only BGM & Wii WebHID Pairing Fixes (`v0.1.0.8`)
- **Mobile Portrait Phone (`Mobile_Portrait_4_Phone/`)**: Wired live `isPlaying`, `onTogglePlayPause`, `speed`, and `Measured_Speed_Value`; added accessible `Pause`/`Resume` button to `MobileMenuBar`; added touch-safe `"Game Paused"` overlay across all 3 portrait layouts; replaced placeholder speed/livity text in `double-screen` with real-time `Measured_Speed_Value(Math.abs(speed))` and live `SCORE`.
- **Pause/Resume Input Isolation (`Play_Area/index.tsx`)**: Unified `handleTogglePlayPause` clears held movement flags, resets `lastTime` on resume, and gates touch (`onMoveLeft`, `onMoveRight`, `onJump`) and controller steering (`controllerLeft`, `controllerRight`) whenever `!stateRef.current.isPlaying || stateRef.current.isGameOver`.
- **Ambience-First Audio & Pause Separation (`Sound/index.tsx`, `Menu_Bar/Crafted/index.tsx`)**: Default audio remains `"Ambience Only"` (`musicEnabled = false`) until manually activated from Music Options (including `"Play Each Track Via Arena"`). Pausing stops only BGM music tracks via `stopOnlyBGMTracks()` while keeping arena ambience playing, and resuming restores only BGM music tracks via `playOnlyBGMTracks()` when music is enabled.
- **Wii Remote Plus WebHID Driver (`Controller/Wii/index.tsx`)**: Fixed `connectWiiRemote()` second device filter to use `WiiGeneralConfig.bluetooth.VENDOR_ID` (`0x057e`) alongside `PRODUCT_ID_PLUS` (`0x0330`).

---

## 24. Canvas Text Purity & `Graphical_Renderer` Flat Stabilization Modules (`v0.1.0.8`)
- **Canvas Text Purity Policy (`CanvasTextPurityPolicy.ts`)**: Deterministic gatekeeper distinguishing valid canvas text (`arcade_score_popup`, `doorway_signage`, `pirated_cart_notice`, `chalkboard_dynamic`, `blueprint_2d`, `opponent_indicator_tag`) from disallowed 3D clutter (`static_wall_marker`, `unconditional_zone_hud`).
- **3D POV & Rider Canvas Cleanup**:
  - Removed hardcoded wall markers (`SOUTH/NORTH/WEST/EAST WALL Marker`) in `renderFoyer3D` (`Graphical_Renderer/index.tsx`) and the unconditional `zoneTitle` HUD overlay label in `renderWorld2Courtyard3D` (`World_2/Temple_Courtyard/index.tsx`).
  - Gated `"CHARGED!"` text and `drawGoatCameo3D` nameplates behind `showOpponentIndicators` (`Visual HUD Tags`).
  - Preserved `floatingTextPool` dynamic scoring popups, doorway/gate signage, `isPiratedSwitchCartridge()` enforcement text, and added live dynamic Chalkboard telemetry (`CanvasTextPurityPolicy.formatChalkboardDynamicLine`) in `Play_Area/index.tsx`.
- **Flat Modules Installed in Existing `Graphical_Renderer/` Folders (Wired & Checked in `Integrity_Web.ts`)**:
  - `Graphical_Renderer/`: `CanvasTextPurityPolicy.ts`, `DepthSortViewportKernel.ts`
  - `Graphical_Renderer/General/`: `ViewportTransformStabilizer.ts`
  - `Graphical_Renderer/Configurater/` & `Configurater/General/`: `RenderPipelineValidator.ts`, `VisualPresetMatrix.ts`
  - `Graphical_Renderer/Items/`, `Items/General/`, `Items/Objects/`: `EdibleItemTelemetryKernel.ts`, `ItemColorContrastSolver.ts`, `ObjectGeometryTessellator.ts`
  - `Graphical_Renderer/World_2/Temple_Courtyard/`: `CourtyardPerspectiveKernel.ts`

---

## 25. Temple Courtyard Copyleft Scene, Blueprint Chalkboard & ANY-Key Screenshot Unlock (`v0.1.0.8`)
- **Doorway & Signage Policy (`CanvasTextPurityPolicy.ts`)**: `doorway_signage` always renders when `isChalkboard || isPiratedCart || !is3D` so blueprint/chalkboard drafting and copyleft enforcement retain explicit spatial labels while normal 3D views stay uncluttered.
- **`CourtyardCopyleftScene` (`World_2/Temple_Courtyard/CourtyardCopyleftScene.ts`, registered in `Integrity_Web.ts`)**:
  - `renderCourtyardGoatParade3D`: Renders 4 animated goats (`alpine`, `aurum`, `bella`, `snowy`) via `drawGoatCameo3D` carrying a green banner with crisp black text displaying the exact open-source, zero-data-harvesting privacy, free premium content, and ANY-key screenshot awareness message on pirated cartridges.
  - `renderTeaAreaDynamicPictureFrame3D`: Renders an animated picture frame in the South Tea Area depicting riders on opossums alongside an employed person (visible work ID badge/lanyard) using a laptop running a legitimate copy while enjoying warm steaming tea and flaky pastries.
  - `renderChalkboardBlueprintOverlay`: Renders architectural CAD blueprint gridlines, edge ruler ticks, live compass needle rose (N/E/S/W), and `0–500 ft` calibration bar in `Chalkboard Only` mode alongside live dynamic telemetry.
- **ANY-Key (Priority `"A"` Key) Screenshot Unlock (`Play_Area/index.tsx` & `Menu_Bar/Crafted/index.tsx`)**: Capture-phase `keydown` listener unlocks `piratedScreenshotUnlocked` immediately when `"A"`/`"a"` or any non-modifier key is pressed on a pirated cartridge (bypassing Cedella multi-tap interception and menu focus blocks), enabling `"Take Screenshot"` in `Toolbox`.

---

## 26. Crafted Building Block Signs Subsystem & Grand Tea Room Wall Sign (`v0.1.0.8`)
- **Module Location**: `src/System/Building_Blocks/Signs/Crafted/Grand_Tea_Room_Sign/index.tsx` (with `AGENTS.md` shields across `Signs/`, `Signs/Crafted/`, and `Signs/Crafted/Grand_Tea_Room_Sign/`), exported via `System/Building_Blocks/index.tsx` and `Graphical_Renderer/index.tsx`, and checked in `Integrity_Web.ts`.
- **Specifications (`GRAND_TEA_ROOM_SIGN_SPEC`)**:
  - Size: `48 inches × 48 inches` (`4 ft × 4 ft`); Border: `1 cm` gold (`#D4AF37`); Background: Black (`#000000`); Artwork: Rainbow teacup inside a saucer; Text: `"Grand Tea Room"`.
  - Placement: Floor Foyer West Wall (`X = 0`), spanning `984 ft` to `988 ft` from the south wall (leaving `24 in` to the left of the `990–1,010 ft` Grand Red Frame Doorway), placed `12 ft` from the floor (`12–16 ft` vertical span).
- **3-D & 2-D Rendering (`Graphical_Renderer/index.tsx` & `CanvasTextPurityPolicy.ts`)**: Added `physical_world_sign` policy category (always `true` for screenshots in normal 3-D, 2-D, Chalkboard, and Pirated Cartridge modes) and direction-aware West/South/East wall projection in `renderFoyer3D` (`foyerDirection`) displaying the Grand Red Frame Doorway + `"Grand Tea Room"` plaque alongside 2-D blueprint placement.

---

## 27. Zero-Fallback 32-Opossum Render & Attribute Pipeline (`v0.1.0.8`)
- **`CraftedOpossumRenderKernel` (`System/Engine/Science/Graphical_Renderer/CraftedOpossumRenderKernel.ts`)**:
  - Encodes `CRAFTED_OPOSSUM_VISUAL_PROFILES` for **all 32 `OpossumId` crafted opossums** with exact handcrafted colors, patterns, ear orientations/lengths/patterns, furry-face percentages, tails, paws, and accessories (tiaras, necklaces, earrings, Callie Rose's circular glasses).
  - Wires `drawCraftedOpossum2D`, `drawCraftedOpossum3D`, `drawCraftedOpossumPolygons`, `renderCraftedOpossumPOV`, `resolveOpossumVisualProfile`, `resolveOpossumPrimaryColorHex`, and `resolveRiderLegColors` across `Graphical_Renderer/index.tsx`, `World_2/Temple_Courtyard/index.tsx`, and `Integrity_Web.ts`, eliminating every `MelissaOpossum` and `#9ca3af` gray fallback across `2-D`, `3-D`, `Polygons`, and `POV` modes.
- **`OpossumsAttributesDesign` (`System/Registry/Characters/Opossums/Attributes/Design/index.tsx`)**:
  - Added bidirectional `resolveDesignKey` / `resolveVisualMappingKey` normalization between `"arden_rosie"` and `"arden_rosie_kone_reynolds"`.
  - Populated all 32 crafted opossums across attribute maps `5`, `27`, `29`, `31–38` and added all 6 missing compact Jacks (`drake_kone_reynolds`, `rudy_kone_reynolds`, `eugene_rose`, `arnold_rose`, `melvin_qin`, `safford_chin`) to `Visual_Mapping` (Map 39).
- **`renderFoyer3D` Compass Alignment (`Graphical_Renderer/index.tsx`)**:
  - Rotates Level 0 `localTicks` coordinates into camera space across `North`, `East`, `South`, and `West` so floor ticks match doorway and wall orientation in every compass direction.
- **3rd-Person Foreground Clearance, Head Orientation & POV Optical Geometry (`CraftedOpossumRenderKernel.ts` & `Graphical_Renderer/index.tsx`)**:
  - `resolveRiderMountLayout` & `drawCraftedOpossumForeground3D` seat riders above/behind the neck with flank-hugging legs for procedural crafted opossums, attaching ears cleanly to `headY` (`headOrientation` aware) so eyes, ears, circular reading glasses, contrasted tiara, and necklace remain unobstructed in 3rd-person view.
  - Updated all 3 `renderOpossumPOV` call sites to `py = height - 46` and refactored `renderCraftedOpossumPOV` to anatomically true behind-the-head POV optics (outer-ear back + thin front inner-ear crescent, furred cranium crest tiara, glasses temple arms + outer curved lens rims without backward-staring eyeballs, tapered forward snout/nose tip, and neck collar band).
  - Filled `renderFoyer3D` floor opaquely each frame (`INDIGO_SKY` + solid `#f97316` / `#7c3aed` bands) to prevent previous-frame sprite/tick afterimages.

---

## 28. `System/Accessibility/Engine/` Flat Mathematical & Scientific Stabilization Expansion (`v0.1.0.8`)
- **`System/Accessibility/Engine/` (Root Flat Modules)**:
  - `NumericalStabilityGuard.ts`: IEEE 754 `sanitizeFinite`, `clampFinite`, `clampUnit`, `clampSignedUnit`, `clampRgbChannel`, `flushDenormal`, `safeDivide`, and `guardMonotonicTimestampMs`.
  - `PerceptualColorOptics.ts`: Signed APCA (`Lc`) contrast, IEC 61966-2-1 sRGB $\leftrightarrow$ D65 CIE XYZ / CIE $L^*a^*b^*$, $\Delta E_{76}$ / $\Delta E_{94}$, Viénot Protanopia/Deuteranopia/Tritanopia dichromatic simulation, and `auditPairAcrossOptics`.
  - `SpatialAcousticPsychoacoustics.ts`: Woodworth-Schlosser spherical-head ITD, equal-power stereo panning, Stevens' Power Law loudness scaling, and `solveBinauralCue`.
  - `SpeechQueueScheduler.ts`: M/M/1 & M/D/1 queuing stability evaluator, deterministic cadence/duration estimation, and burst-throttled priority utterance queue.
- **`System/Accessibility/Engine/General/`**:
  - `SensoryThresholds.ts` (ITU-R BT.709, APCA, Weber-Fechner, Stevens' Power Law, Woodworth-Schlosser, and queuing constants).
  - `AccessibilityInvariants.ts` (Nyquist limit checks, WCAG contrast monotonicity, and spatial angle validators).
- **`System/Accessibility/Engine/Cognitive_Resonance/`**:
  - `ResonanceHarmonicSolver.ts` (Shannon entropy bits, normalized complexity, harmonic/Golden-Ratio series, and critically damped second-order filter).
  - `NeuralCadenceOscillator.ts` (Kuramoto phase-coherence order-parameter solver and raised-cosine envelope).
- **`System/Accessibility/Engine/Languages/`**:
  - `PolyglotNumericKernels.ts` (Welford one-pass variance, overflow-safe Frobenius norm, cubic Hermite spline, `Float64Array` batch BT.709 luminance).
  - `PolyglotDataStructures.ts` (`AccessibilityRingBufferF32`, FNV-1a 32-bit ARIA digest, immutable frozen compliance snapshots).
- **Wiring & Sentinel**: Re-exported across all 4 subsystem `index` files, integrated into `AccessibilityEngineController`, `HighPrecisionAccessibilityEngine`, and `CognitiveResonanceBridge` without altering existing public signatures, and verified in `System/Security/Sentinel/Integrity_Web.ts`.

---

## 29. `Stable` Branch Automated cPanel Build Workflow (`.github/workflows/build-and-deploy.yml`)
- **Target Branches**: Scoped `on.push.branches` in `.github/workflows/build-and-deploy.yml` strictly to `Stable` and `stable-cpanel-deployment` (plus `workflow_dispatch`), removing `main`, `WorkspaceSync`, and `QualityControl` so `main`'s `"Verify TypeScript & Build"` branch ruleset is never violated by `github-actions[bot]` `dist/` commits (`GH013`).
- **Pre-Build TypeCheck**: Added `npx tsc --noEmit` prior to `npm run build` inside `build-job` to guarantee type-clean production bundles before `git-auto-commit-action` updates `dist/**`.

---

## 30. React Hook Invariant, `AppErrorBoundary`, & Vite Pre-Bundle Stability (`v0.1.0.8`)
- **`src/App.tsx`**:
  - Relocated `!copyleftResult.isCompliant` guard below all `useState`/`useEffect` hook declarations so every render executes the identical hook sequence without Rules-of-Hooks crashes upon Switch cartridge acknowledgment.
  - Added `AppErrorBoundary` around the root render paths (`renderContent()` and `CopyleftEnforcementNotice`) to prevent uncaught component exceptions from blanking the viewport.
- **`vite.config.ts`**:
  - Configured `resolve.dedupe: ["react", "react-dom"]` and pre-bundled `"react/jsx-runtime"`, `"react/jsx-dev-runtime"`, `"react-dom/client"`, and `"qrcode"` in `optimizeDeps.include` to stop runtime dependency re-optimization reloads that triggered invalid hook dispatcher errors in `<LandingPage>`.

---

## 31. Deterministic Unhashed `dist/Assets/` Output & CI Branch Alignment (`v0.1.0.8`)
- **`vite.config.ts`**: Replaced `[hash]` chunk/asset patterns with deterministic folder routing (`Assets/JS/[name].js`, `Assets/CSS/[name].[ext]`, `Assets/Images/[name].[ext]`, `Assets/Audio/[name].[ext]`, `Assets/Fonts/[name].[ext]`) matching the `C/`, `CSS/`, `Images/`, `JS/`, `Python/`, `Web_Assembly/` directory layout in `public/Assets/`.
- **`sync-build-assets.js`**: Protected compiled `index.js`, `vendor.js`, `registry.js`, `index.css`, and `style.css` from legacy stub overwrites, mirrored compiled `dist/Assets/CSS/index.css` to `style.css`, and normalized `?v=<version>-<timestamp>` query cache-busting on `dist/index.html`.
- **`.github/workflows/typecheck-and-build.yml`**: Scoped `push` and `pull_request` triggers to active branches `main`, `Stable`, and `development`.

---

## 32. Predictable Build Config Protection (`CODEOWNERS`, CI Layout Gate, & `server-sentinel.js` Sync, `v0.1.0.8`)
- **`.github/CODEOWNERS`**: Assigned `@FairiesDreamsFantasy` ownership over `/vite.config.ts`, `/sync-build-assets.js`, `/package.json`, `/.cpanel.yml`, `/.github/CODEOWNERS`, `/.github/workflows/`, and `/scripts/server-sentinel.js`.
- **CI Output Guard (`typecheck-and-build.yml` & `build-and-deploy.yml`)**: Enforces presence of unhashed `dist/Assets/JS/{index,vendor,registry}.js`, `dist/Assets/CSS/{index,style}.css`, and `dist/Assets/Images/Opossum_Ride_Illustration.png` while blocking hashed files at `dist/Assets/` root.
- **`build-and-deploy.yml`**: Restricted `git-auto-commit-action` `file_pattern` strictly to `dist/**`.
- **`scripts/server-sentinel.js`**: Synchronized self-healing `vite.config.ts` template with React deduplication and deterministic unhashed `dist/Assets/` output paths.

---

## 33. Shadow Cleanup & `System/Visuals/Resolution/` 29-Module Scientific Expansion (`v0.1.0.8`)
- **Shadow Cleanup**: Removed lowercase case-colliding `public/assets/` and `dist/assets/` shadow folders, keeping `public/Assets/` and `dist/Assets/` canonical without duplicate module stems.
- **Core Optics & Polyglot Bridges**:
  - `ResolutionOpticsMath.ts` (Euclidean GCD aspect ratios, sub-pixel DPR boundary snapping, Shannon-Nyquist CPD vs. 60 CPD foveal acuity, Mitchell-Netravali & Lanczos-2 weights, RGBA8 Gbps bandwidth).
  - `General/ResolutionInvariants.ts` (dimension & aspect-ratio validation with DPR clamping).
  - `C_Plus_Plus/PixelShifterKernel.ts` (bilinear RGBA buffer shifting & Rec.709 luma gradient measurement wired into `GeminiVisualsCPPResolution.shiftPixelsCPP`).
  - `Rust/AtomicResolutionStateGuard.ts` (bounds-validated frozen transition locks with FNV-1a checksums wired into `GeminiVisualsRustResLock.lockAndSetResolution`).
- **Quality & Display Tier Flat Modules (All 25 Tier/Threshold Folders)**:
  - Quality tiers + `General/` thresholds: `Ultra-Low` (`UltraLowScaleThresholds.ts`, `UltraLowSamplingKernel.ts`), `Very_Low` (`VeryLowScaleThresholds.ts`, `VeryLowSamplingKernel.ts`), `Low` (`LowSamplingKernel.ts`), `High` (`HighSamplingKernel.ts`), `Very_High` (`VeryHighScaleThresholds.ts`, `VeryHighSamplingKernel.ts`), `Ultra-High` (`UltraHighScaleThresholds.ts`, `UltraHighSamplingKernel.ts`).
  - Display tiers: `SDDisplayOptics.ts` through `EightThousandOneHundredNinetyTwoKDisplayOptics.ts` (`SD`–`8192K`), with hardware texture tile partitioning (`computeTilePartition`) for `16K`–`8192K`, wired into each tier's `*VisualSystem` and verified in `Integrity_Web.ts`.

---

## 34. Container Wake-Up Truncation Defense (`scripts/server-sentinel.js`, `v0.1.0.8`)
- **Root `.zip` Degassing**: Removes `opossum-ride-adventure.zip` / rogue `.zip` files from root `.`, `public/`, and `dist/`, and cleans `dist/assets/` collisions before Vite launches.
- **Non-Destructive Recovery**: Checks `CRITICAL_SOURCE_PATHS` across `src/` (`App.tsx`, `System/{UI,Engine,Registry,Sound,Utilities}`, `World/1/Levels`, `Resolution/`, `Integrity_Web.ts`). When missing, fetches `origin/main`, syncs index via `git read-tree origin/main`, and restores only missing tracked files via `git checkout-index --stdin -z` (preserving all local edits), refusing to boot Vite if critical modules remain unresolved.

---

## 35. Crafted 24-Jill Registry Sync & Complete `AGENTS.md` Directory Protection Coverage (`v0.1.0.8`)
- **Crafted Registry Synchronization**: Updated `src/System/Registry/Characters/Opossums/Crafted/README.md` and `General/index.tsx` to register all **24 sacred crafted Jills** (`DaleJasmineRegistry`, `QiJasmineRegistry`, `JamieJasmineRegistry`, `JacintaOpossumRegistry`, `CamrynOpossumRegistry`), matching `CraftedOpossumsRegistryIndex` and `OPOSSUM_CHARACTERS`.
- **Directory Protection Shield Completion**: Created 255 missing `AGENTS.md` files (root `/`, `scripts/`, and all 253 uncovered `src/` subdirectories) so 100% of `src/` (`5,378 / 5,378` directories) is shielded, and updated 48 `Module / Path` headers across `src/Arena/Wilderness/{Desert,Forest,Mountains,Plain}/`.

---

## 36. New Moose Villain Tristan, `Characters/Deer/Moose/` Consolidation & Registry Upgrade (`v0.1.0.8`)
- **`Characters/Moose/` -> `Characters/Deer/Moose/` Merge**: Consolidated `Balthazar/`, `Joseph/`, `C_Plus_Plus/`, and `Rust/` under `src/Characters/Deer/Moose/`, deleted duplicate `src/Characters/Moose/`, and updated `Characters/index.tsx`, `Play_Area/index.tsx`, `Graphical_Renderer/index.tsx`, `Physics/index.tsx`, `Structure_Mirror.ts`, and `LOGIC_BACKUP.md`.
- **Registry Upgrade (`System/Registry/Characters/Deer/Moose/`)**: Upgraded `System/Registry/Characters/Moose/` to `System/Registry/Characters/Deer/Moose/`, added `Tristan/index.tsx` and `Deer/index.tsx`, wired `Deer` & `Moose` into `System/Registry/Characters/index.tsx`, and removed legacy `Registry/Characters/Moose/`.
- **Tristan Moose Villain (`src/Characters/Deer/Moose/Tristan/`)**:
  - **Biometrics & Palette**: Oversized rapid-growth yearling bull (`7 ft` shoulder height), **Platinum** (`#E5E4E2`) coat, **Gray** (`#808080`) antlers, **Green** (`#16A34A`) eyes, **Gold** (`#D4AF37`) hooves, **Reddish-brown** (`#8B3A2B`) muzzle tip covering **`10%`** from tip of muzzle.
  - **Lore & Status**: **Christianity (Exclusively)**; materialistic, greedy capitalist and tax protester; `$20,999,894.82` estimated debt after firing for causing chaos at a taxation office; blew up an ice cream factory in revenge and stayed fugitive for years; currently **serving prison time** (`foundIn: "Prison (not yet implemented, planned for future release)"`).
  - **Modules & Polyglot Kernels**: Standardized `Description/`, `Dimensions/`, `Animations/{2-D,3-D,Geometry,Movements,Pixelations,Polygons,Color_Palette/{Pattern_Palette,Texture_Palette}}/`, `Sound/Synthesizer/`, `General/`, `README.md`, `LICENSE.md`, plus `C/`, `C_Plus_Plus/`, `C_Sharp/`, `Python/`, `Rust/`, and `Web_Assembly/` kernels.
- **READMEs & `AGENTS.md` Integrity**: Updated `Characters/README.md`, `Characters/Deer/README.md`, and `Characters/Deer/Moose/README.md`, generated 24 new `AGENTS.md` shields, and repaired 305 moved `Module / Path` headers (`5,401 / 5,401` `src/` dirs covered; `5,406` total `AGENTS.md` shields; `0` shadow stems).

---

## 37. Gemini 4 Hydrogen Default, Strength Toggle & Drift-Containment Recalibration (`v0.1.0.8`)
- **SDK & Default Model**: Upgraded `@google/genai@latest` in `package.json`; set `DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen"` (`Gemini 4 Hydrogen`, Free Tier) across `System/AI/External/Gemini/index.tsx`, `System/AI/External/index.tsx`, `Smart_Arenas/`, `Smart_Levels/`, `Smart_Leaderboard/`, `Smart_Sky/`, `Safety/{Drifts_Found,Anti-Rape}/`, `Opossum_Selection_Screen/General/AI_State.ts`, `Registry/Arena/AI-Generated/General/`, and `server.ts`. Preserved player-supplied `"Insert AI"` key flow intact.
- **Gemini 4 Parameter Compliance**: Added `GeminiSystem.buildModelRequestConfig(...)` to omit deprecated `temperature`/`topP`/`topK`/`candidateCount` on `gemini-4-*` models and attach `ThinkingLevel` (`LOW` / `MEDIUM` / `HIGH`) strictly for supported Gemini 3/4 reasoning models.
- **Recalibrated Strength & Drift Containment (`STRENGTH_POLICIES` & `TokenBucketRateLimiter`)**:
  - **Light**: `3/min` cap, `18s` cooldown, `15%` quota floor, `ThinkingLevel.LOW`, `maxConsecutiveDrifts: 1`, `2.5x` drift cooldown multiplier, `60s` lockout.
  - **Medium**: `8/min` cap, `8s` cooldown, `10%` quota floor, `ThinkingLevel.MEDIUM`, `maxConsecutiveDrifts: 2`, `2.0x` drift cooldown multiplier, `45s` lockout.
  - **Heavy**: `14/min` cap, `4s` cooldown, `6%` quota floor, `ThinkingLevel.HIGH`, `maxConsecutiveDrifts: 3`, `1.75x` drift cooldown multiplier, `30s` lockout.
  - `GeminiSystem.recordDriftIncident(...)` quarantines drift via `GeminiSafety.handleModelDrift`, evicts tainted cache keys, steps down active strength (`Heavy -> Medium -> Light`), and activates temporary lockout if consecutive drift thresholds are reached.
- **Insert AI Modal (`System/AI/External/index.tsx`)**: Added Free/Paid/Default model badges + model ID labels, tier-switch Paid-to-Free model fallback, and a dedicated **AI Strength & Drift-Control Shield** toggle synced live with `Adjustable Settings` and stats telemetry.

---

## 38. Full-Stack `@google/genai` SDK Proxy, `v1beta` TTS Routing & Anti-Pseudoscience Verification (`v0.1.0.8`)
- **Full-Stack Server Execution (`package.json` & `server.ts`)**: Configured `"dev": "node scripts/server-sentinel.js && tsx server.ts"` and `"start": "node server.ts"`. Upgraded `/api/gemini/generate` in `server.ts` to use `@google/genai` Node SDK (`GoogleGenAI`, `ThinkingLevel`, `User-Agent: "aistudio-build"`), auto-routing TTS calls to `apiVersion: "v1beta"`, sanitizing Gemini 4 config parameters server-side, and forwarding actual HTTP error codes and `usageMetadata`.
- **Unified Client Dispatcher (`System/AI/External/Gemini/index.tsx`)**: Eliminated browser-side `new GoogleGenAI(...)` instantiation (which caused `400 PROXY_GENERATION_DISABLED`) and routed `generateSpeech` (with TTS cache), `askLive`, `resolveScientificReaction`, `generateArenaLayout`, `Smart_Arenas`, `Smart_Levels`, `Smart_Leaderboard`, `Smart_Sky`, and `AI_State.ts` through `GeminiSystem.executeGenerateContent(...)` (with static-host REST fallback only on HTTP 404/405).
- **Authentic Token Accounting & Honest Verification**: Removed synthetic `incrementQuota(100, 50)` / `getClient(150, 100)` counters; metrics increment only from verified API responses (`usageMetadata`). Added `GeminiSystem.verifyConnection()`, exponential API error backoff, and accessible inline status banners in `ExternalAIModal` replacing `window.alert` and false-positive test alerts.

---

## 39. API Key Normalization, Autofill Defense & Structured 400 Diagnostics (`v0.1.0.8`)
- **Key Cleaning & Inspection (`Gemini/index.tsx` & `server.ts`)**: `normalizeGeminiApiKey(...)` strips `.env` (`GEMINI_API_KEY=`/`API_KEY=`), `Bearer `, outer quotes/backticks, whitespace, and zero-width characters; `inspectApiKeyShape(...)` surfaces masked prefix/length feedback and non-`AIza` autofill warnings.
- **`ExternalAIModal` (`System/AI/External/index.tsx`)**: Added Show/Hide key toggle and `autoComplete="new-password"` / `data-lpignore="true"` anti-autofill attributes on `#gemini_key`.
- **Clean Error Extraction & State Isolation**: `server.ts` unwraps nested `@google/genai` JSON error messages into `{ error, reason, keyDiagnostic, statusCode }`, and `GeminiManager.verifyConnection()` clears `connectedKeyValid = false` on `400 API_KEY_INVALID` / `401` / `403`.

---

## 40. Medium Default Strength, Simulated 3-D Default, AI Arenas ON, Single-Channel Cloud TTS & Dynamic Opossum Prototypes (`v0.1.0.8`)
- **System Defaults (`Gemini/index.tsx` & `External/index.tsx`)**: Set `generateLevelsOnDemand = true`, `visualsMode = "Simulated 3-D (recommended)"`, and `strength = "Medium"` by default across initial state, `GeminiSystem.initialize(...)`, `getDetailedStats()`, and modal resets.
- **Single-Channel Abortable Cloud TTS (`System/Sound/TTS/index.tsx` & `GeminiManager`)**: Replaced fire-and-forget async `new Audio(data:...)` playback with sequence-gated `AbortController` fetches, `Blob` (`audio/wav`) object URLs cleaned up on `ended`/`error`/`stopSpeaking()`, single-slot non-interrupt queueing, in-flight deduplication, and an isolated `ttsRateLimiter` synced with `setStrength(...)`. Aborted fetches bypass `consecutiveApiErrors` backoff cleanly.
- **No Arbitrary Active-Key Fallbacks (`Smart_Arenas/`, `Smart_Levels/`, `Smart_Leaderboard/`, `Smart_Sky/`, `Play_Area/index.tsx`)**: Offline procedural generators run only when disconnected or `generateLevelsOnDemand` is OFF; safety containment (`DriftsFound`) triggers strictly on `postCheck.violationDetected`. Active-key synthesis passes `visualsMode`, requests bespoke `locationTelemetry` blueprints, retries transient errors, and exposes real diagnostics cleanly if an active key fails.
- **Dynamic 4-Prototype Opossums & Chromatic/Biometric Fidelity (`AI_State.ts`, `Graphics_Display/`, `AI-Generated/index.tsx`, `utils/ai-conversion.ts`, `Characters/Opossums/AI-Generated/Drawing.ts`, `types.ts`)**: Removed literal `INITIAL_SCIENTIFIC_PROTOTYPES` clones, static `["Diamond Earring"]` overwrites, `Math.random()` inside React JSX, and hardcoded canvas/Tailwind gray fills; replaced with Mulberry32 math-seeded 4 prototypes (`synthesizeProceduralPrototypes`), Gemini `regeneratePrototypes()`, `resolveOpossumColorHex(...)`, and dynamic biometric scaling.

---

## 41. Transient 503 Retry Pipeline, Preview Proxy Guard & JSON Reasoning Headroom (`v0.1.0.8`)
- **Server Proxy (`server.ts`)**: `POST /api/gemini/generate` retries transient `502`/`503`/`504` (`UNAVAILABLE`) errors up to 2 additional times with jittered delay (respecting `req.on("close")`) and returns `finishReason` alongside `text`, `candidates`, and `usageMetadata`.
- **Iframe Proxy Isolation & Backoff Tuning (`System/AI/External/Gemini/index.tsx`)**: Guarded `isStaticHostFallbackEligible` with `!this.isManagedFullstackHost()` so `.run.app` / `localhost` / confirmed-proxy runtimes never fall back to blocked browser `generativelanguage.googleapis.com` calls (`PROXY_GENERATION_DISABLED`). Added `suppressGlobalBackoff` for Cloud TTS and reduced transient 5xx backoff to 2s.
- **Balanced JSON Parser & Token Budgets (`Gemini/index.tsx`, `Smart_Arenas/`, `Smart_Levels/`, `AI_State.ts`)**: Added `GeminiSystem.parseJsonResponse(...)`, increased `STRENGTH_POLICIES` `maxOutputTokens` (`1024`/`2048`/`4096`), enforced `ThinkingLevel.LOW` + `6144`–`8192` token budgets on structured JSON synthesis, and verified `statusCode` inspection inside retry loops.


---

## 42. Version 0.1.0.9 & Advanced Subsystem Modularization (`v0.1.0.9`)
- **Version 0.1.0.9 Master Update**: Upgraded version identifier to `0.1.0.9` across `package.json`, `VERSION.txt`, and `VersionRegistry`.
- **Insert AI Cloud TTS Default OFF**: Set Cloud TTS to `Off` (`false`) by default in `ExternalAIModal`.
- **Smart Arenas Modularization (`Smart_Arenas/`)**: Split into clean flat files (`Types.ts`, `Offline.ts`, `Generator.ts`, `index.ts`).
- **Gemini Cloud NPCs Module (`System/AI/External/Gemini/Characters/`)**: Created dedicated cloud NPC rendering and generation files (`Types.ts`, `CloudNPCRenderer.ts`, `NPCGenerator.ts`, `index.ts`).
- **Accessibility Category Modularization (`System/AI/External/Gemini/Category/Accessibility/`)**: Modularized into flat files (`AccessibilityConfig.ts`, `AccessibilityRouter.ts`, `AccessibilityState.ts`, `index.ts`).
---

## 43. Smart Arenas 9-Category Scientific Templates Suite (`v0.1.0.9`)
- **Templates Directory Architecture (`Smart_Arenas/Templates/`)**: Structured into 9 dedicated modular categories:
  - `Inspirations/` (`Archetypes.ts`, `index.ts`, `AGENTS.md`)
  - `Urban/` (`Archetypes.ts`, `index.ts`, `AGENTS.md`)
  - `Animals_and_Nature/` (`Archetypes.ts`, `index.ts`, `AGENTS.md`)
  - `Science_Fiction/` (`Archetypes.ts`, `index.ts`, `AGENTS.md`)
  - `Arts_and_Crafts/` (`Archetypes.ts`, `index.ts`, `AGENTS.md`)
  - `Travel/` (`Archetypes.ts`, `index.ts`, `AGENTS.md`)
  - `Idren-Friendly_Inspired/` (`Archetypes.ts`, `index.ts`, `AGENTS.md`)
  - `Simple_Template/` (`Archetypes.ts`, `index.ts`, `AGENTS.md`)
  - `Skies/` (`Archetypes.ts`, `index.ts`, `AGENTS.md`)
- **Procedural Baseline Seeding (`Generator.ts`)**: `ArenaTemplateRegistry` provides pre-calibrated Sabine reverberation constants, surface kinetic friction, and Rayleigh sky colors into prompt generation, reducing model token usage and accelerating synthesis while keeping every arena procedural and unique.

---

## 44. AI-Generated Arena State Preservation & Surface Propagation (`v0.1.0.9`)
- **Single-Source Level Ownership (`App.tsx` & `Play_Area/index.tsx`)**: `PlayArea.startLevel()` exclusively updates `currentLevel` for both AI-generated (`ai_gen_*`) and local stages; removed the overwriting `App.tsx` `useEffect([currentWorldId, currentLevelId])` that reverted AI levels back to `garden` after generation.
- **Type-Safe `AIGeneratedPlace` & `VisualHUD` Surface Binding**: Built a resolved `PlaceDefinition` using `currentArena.name`, `currentLevel.surfaceType`, and `currentLevel.visuals.skyColor`, preventing blank `SURFACE:` UI output and clearing stale `currentArena` state outside active AI stages.
- **Generator, Physics, Audio & Render Alignment**: Normalized `ai_gen_` IDs/surfaces in `SmartArenaAIgenerator`, propagated `currentLevel.surfaceType` into `Physics` footsteps and stage narration, guarded `arena.levels[levelInArena]` bounds, updated `ArenaLoadingOverlay` to show the active model, and rendered a procedural ground plane below `horizonY` in `renderStandardLevel`.

---

## 45. Gemini `Defaults/` Subsystem & Strict Cloud TTS `OFF` Preservation (`v0.1.0.9`)
- **Dedicated `Defaults/` Architecture (`src/System/AI/External/Gemini/Defaults/`)**: Added `GeminiDefaults.ts`, `index.ts`, and `AGENTS.md`. Centralizes canonical types (`AIVisualsMode`, `AITier`, `SystemInstructionFormat`, `TTSVoice`, `AIStrength`, `GeminiConfig`), `DEFAULT_GEMINI_MODEL` (`"gemini-4-hydrogen"`), frozen `GEMINI_DEFAULT_VALUES` (`cloudTTS: false`), `createDefaultGeminiConfig(...)`, and `resolveGeminiConfigWithDefaults(...)`.
- **Strict Cloud TTS `OFF` Enforcement (`Gemini/index.tsx` & `External/index.tsx`)**: Removed `existing.cloudTTS ?? true` on config hydration, replaced `setCloudTTS(true)` in `handleClear()` with `createDefaultGeminiConfig()`, bound `ttsVoice` updates to `GeminiSystem.setSmartTTS(cloudTTS, v)`, and routed `GeminiManager.initialize(...)` and `getDetailedStats()` through `GEMINI_DEFAULT_VALUES` / `resolveGeminiConfigWithDefaults(...)` so Cloud TTS stays `OFF` unless explicitly enabled by the player.

---

## 46. `System/Sound/TTS/` & Internal Submodules Flat-File Refactor (`v0.1.0.9`)
- **Root TTS Flat Architecture (`src/System/Sound/TTS/`)**:
  - `AudioContextSingleton.ts` (`getSharedAudioContext`)
  - `TTSState.ts` (`ttsRuntimeState`, cooldown/spacing/guard constants, `isSpeechEnabled`, `isGenericCrashSoundEnabled`, `setGenericCrashSoundEnabled`)
  - `CloudAudioPipeline.ts` (`base64WavToObjectUrl`, `cleanupActiveCloudAudio`, `cancelPendingSpeechPipeline`, `isCloudChannelBusy`)
  - `WebSpeechEngine.ts` (`drainNextQueuedSpeech`, `speakWithWebSpeech`, `dispatchSingleChannelSpeech`, `speakWords`, `setSpeechEnabled`, `stopSpeaking`, `registerSpeechInterruptShortcut`)
  - `AnimalNarrativeGate.ts` (`canSpeakAnimalNarrative`, `recordAnimalNarrativeSpoken`, `speakAnimalNarrative`)
  - `ProceduralSoundPool.ts` (`pruneTtsVoices`, `enforceTtsVoiceLimit`, `playProceduralSound`)
  - `index.tsx` preserved as the public barrel re-exporting all root and submodule APIs.
- **Internal Submodule Flat Files**:
  - `DSP/` (`DSPConfig.ts`, `DSPFilterFactory.ts`, wired with `DSP/General/index.tsx` & `DSP/index.tsx`)
  - `Master_Volume_Control/` (`VolumeConfig.ts`, `VolumeNodeFactory.ts`, wired with `Master_Volume_Control/General/index.tsx` & `Master_Volume_Control/index.tsx`)
  - `Panner/` (`PannerConfig.ts`, `PannerNodeFactory.ts`, wired with `Panner/General/index.tsx` & `Panner/index.tsx`)
  - `C_Plus_Plus/` (`Types.ts`, `FormantSynthesizer.ts`, `CrossfadeEnvelope.ts`, composed in `C_Plus_Plus/index.ts`)
  - `Web_Assembly/` (`BufferAllocator.ts`, `ImpulseConvolver.ts`, composed in `Web_Assembly/index.ts`)

---

## 47. Gemini Subsystem Flat Files, 57% Freeze Elimination & Shadow Folder Clearance (`v0.1.0.9`)
- **Gemini Subsystem Flat Files (`src/System/AI/External/Gemini/`)**:
  - `Models.ts` (`ThinkingLevel`, `normalizeGeminiApiKey`, `inspectApiKeyShape`, `AVAILABLE_GEMINI_MODELS`, `AVAILABLE_TTS_VOICES`)
  - `RateLimiter.ts` (`RateLimitPolicy`, `STRENGTH_POLICIES`, `DriftEnforcementResult`, `TokenBucketRateLimiter`)
  - `ProxyClient.ts` (`GeminiExecuteResponse`, `GeminiVerificationResult`, `isManagedFullstackHost`, `executeGeminiProxyCall`, `parseGeminiJsonResponse`)
  - `Subsystems.ts` (Aggregated bindings for all specialized modules)
  - `GeminiManager.ts` (`GeminiManager` class)
  - `index.tsx` (Preserved public barrel)
- **Elimination of 57% Loading Freeze & Non-JSON Proxy Lockout**:
  - `ProxyClient.ts` sets `statusCode = 503` and `isTransient = true` whenever the proxy returns non-JSON during server wake-up, enforcing a short 2s backoff rather than a 15–60s lockout.
  - `Smart_Arenas/Generator.ts` adds `bypassErrorCooldown: true` on retries and a 450ms progress heartbeat pulse between 57% and 80% while awaiting synthesis, preventing the overlay from freezing.
- **Shadow Folder Purge**: Removed the redundant, unreferenced `src/System/AI/External/Gemini/Arena/` shadow directory.

---

## 48. Isolated Gemini AI Sky Architecture (`AISkyRenderer.ts`) (`v0.1.0.9`)
- **Mode Isolation (`types.ts`, `Smart_Levels/index.tsx`, `Smart_Arenas/Generator.ts`, `Play_Area/index.tsx`)**: Added optional sky telemetry (`isGeminiSky`, `timeOfDayLabel`, `rayleighFactor`, `celestialBodies`, `cloudDensity`) stamped strictly on Gemini API-generated arenas (`isGeminiSky: true`) and never on offline/local arenas.
- **Scientific Rendering (`src/System/Engine/Science/Graphical_Renderer/AISkyRenderer.ts` & `index.tsx`)**:
  - `renderStandardLevel` dispatches `!wireframe && placeId.startsWith("ai_gen_") && visuals?.isGeminiSky` to `renderGeminiAISky(...)`, rendering multi-stop Rayleigh/Mie atmospheric gradients, camera-parallax sun/moon coronae, conditional spectral starfields with Milky Way dust bands, harmonic aurora curtains, and wind-driven cloud strata.
  - All local arenas and non-Gemini modes continue executing the existing local starry night sky branch completely untouched.

---

## 49. Low-RAM Volatile Arena RAM Disk, GCS/GCP Flat Modules & Saved Arenas Modal (`v0.1.0.9`)
- **Smart Arenas Flat Modules (`src/System/AI/External/Gemini/Smart_Arenas/`)**:
  - `Naming.ts` (`buildPredictableArenaName`, `buildPredictableGcsObjectName`, `parseArenaIdFromPredictableName`)
  - `Serializer.ts` (`computeFNV1aChecksum`, `sanitizeArenaForPersistence`, `hydrateLoadedArena`, `encodeArenaToEnvelopeBytes`, `decodeArenaFromEnvelope`)
  - `RamDisk.ts` (`VolatileArenaRamDisk` / `SmartArenaRamDisk`, `MAX_SLOTS = 2`, `MAX_BYTES = 262144`)
  - `LocalArenaStoreBridge.ts` & `Local_Storage/ArenaStore.ts` (`GeminiLocalArenaStore`, gated by `preserveArenasLocalStorage`, default `false`)
- **GCP & Cloud Storage Flat Modules (`GCP/` & `Cloud_Storage/`)**:
  - `GCP/Types.ts`, `GCP/ConfigStore.ts` (RAM-only volatile credentials), `GCP/BucketClient.ts` (real GCS JSON v1 upload/list/download)
  - `Cloud_Storage/Types.ts`, `Cloud_Storage/Serializer.ts` (`assertCredentialFreePayload`), `Cloud_Storage/Client.ts` (`GeminiCloudStorageClient`)
- **Defaults & Modal Wiring (`Defaults/GeminiDefaults.ts`, `External/index.tsx`, `Saved_AI_Arenas/`, `Gemini/Components/Menus/index.tsx`, `Menu_Bar/Crafted/index.tsx`, `Play_Area/index.tsx`)**:
  - `googleAiLearnFromGenerations: true` (ON required), `preserveArenasLocalStorage: false` (OFF default), `gcsPreserveArenas: true` (ON default).
  - `"View Saved Arenas"` button placed exclusively in `GeminiToolboxMenu`, opening `SavedAIArenasModal` to view predictable arena names and load them cleanly into `PlayArea.startLevel(...)`.

---

## 50. Gemini Timeout Calibration, Transient 504 Guard & Fast GCS Probe (`v0.1.0.9`)
- **Proxy & Server Timing (`ProxyClient.ts`, `GeminiManager.ts`, `server.ts`)**:
  - `executeGeminiProxyCall`: default `timeoutMs = 90000` (with `120000` passed by `SmartArenas` and `SmartLevels`), linked external `AbortSignal`, and structured `GeminiTimeoutError` (`statusCode = 504`, `isTransient = true`).
  - `GeminiManager`: forwards `timeoutMs` and classifies `timed out` / `deadline` / `network` / `504` as transient (`2s` micro-pause instead of `15s–60s` backoff lockout).
  - `server.ts`: `180s` Express `req`/`res`/`server.requestTimeout`, `115s` `@google/genai` `httpOptions.timeout`, client-close `abortSignal`, and elapsed-time guard (`< 85s`) on transient SDK retries.
- **Fast GCS Pre-Check & Smooth Synthesis (`GCP/BucketClient.ts`, `GCP/index.tsx`, `Cloud_Storage/Client.ts`, `Smart_Arenas/Generator.ts`, `Opossum_Selection_Screen/General/AI_State.ts`)**:
  - Pre-generation GCS bucket lookup bounded to `3000ms` with early abort on 404/network error; `SmartArenaAIgenerator` passes `timeoutMs: 120000` and extends progress heartbeat smoothly up to `92%`.
  - Background `regeneratePrototypes()` uses `suppressGlobalBackoff: true` and `timeoutMs: 90000` so background character updates never block gameplay arena generation.

---

## 51. Node 22 `res.on("close")` Proxy Abort Fix & 180s Arena Headroom (`v0.1.0.9`)
- **`server.ts` Socket Lifecycle Fix**: Replaced `req.on("close")` with `res.on("close")` (`if (!res.writableEnded)`) so Node 22's stream completion after `express.json()` no longer falsely aborts `serverAbortController` and leaves responses hanging.
- **Ample Arena Headroom**: Expanded server request/socket timeouts to `240000ms`, SDK `httpOptions.timeout` to `175000ms` (with `120000ms` retry elapsed guard), and `Smart_Arenas` / `Smart_Levels` / `GeminiManager.generateArenaLayout` client `timeoutMs` to `180000ms`.

---

## 52. NDJSON Streaming Liveness Watchdog, Adaptive Fallback & Zero-Hang Progress (`v0.1.0.9`)
- **Unbounded Streaming with Liveness Heartbeats (`server.ts`, `ProxyClient.ts`, `GeminiManager.ts`)**:
  - `/api/gemini/generate` supports `stream: true` using `ai.models.generateContentStream` over `application/x-ndjson` with `2000ms` keepalive heartbeats, `server.requestTimeout = 0`, and `600000ms` upstream SDK socket timeout.
  - `ProxyClient.ts` resets its `60000ms` inactivity watchdog on every heartbeat/token chunk instead of enforcing arbitrary `180s/240s` wall-clock failures.
  - On transient `503`/`504` high-demand errors, `server.ts` executes jittered exponential retries and falls back smoothly across valid tier-matched models (`FREE_MODEL_RESILIENCE_CHAIN` / `PAID_MODEL_RESILIENCE_CHAIN`).
- **Telemetry-Driven UI & Error Recovery (`Smart_Arenas/Types.ts`, `Smart_Arenas/Generator.ts`, `Arena_Loading_Overlay/index.tsx`, `Play_Area/index.tsx`)**:
  - `ArenaGenerationMeta` streams real `elapsedMs`, `charsReceived`, `activeModel`, `attempt`, and `phase`; waiting and streaming progress follow monotonic exponential/saturation curves while retries count down live and failed runs transition cleanly to `0%` fallback without hanging.

---

## 53. `Smart_Arenas/Templates/` Expansion: `Rainbows_and_Gardens` & `Simple_Pixelated_Template` (`v0.1.0.9`)
- **`Rainbows_and_Gardens/` Flat Suite (`Templates/Rainbows_and_Gardens/`)**:
  - `PrismaticOptics.ts`: Snell/Cauchy droplet dispersion parameters (`42.0°` primary / `51.0°` secondary arcs) and optical botanical scenery palettes.
  - `GardenAcoustics.ts`: Sabine reverberation & porous substrate friction constants (`terracedFlagstoneWithMoss`, `botanicalConservatoryBrick`, `sunshowerCloverLoam`).
  - `Archetypes.ts` & `index.ts`: `RAINBOWS_AND_GARDENS_TEMPLATES` (`rng_prismatic_rose_terrace`, `rng_conservatory_arcade`, `rng_sunshower_clover_dell`) + `AGENTS.md`.
- **`Simple_Template/Simple_Pixelated_Template/` Flat Suite (`Templates/Simple_Template/Simple_Pixelated_Template/`)**:
  - `VoxelGridConstants.ts`: Quantized texel grid constants (`0.25m`, 16-bit color depth) and acoustic baselines.
  - `PaletteAndLighting.ts` & `Archetypes.ts`: `SIMPLE_PIXELATED_TEMPLATES` (`smp_px_emerald_meadow`, `smp_px_sandstone_courtyard`) + `index.ts` + `AGENTS.md`.
- **Registry Integration (`Simple_Template/index.ts`, `Templates/index.ts`)**: Re-exported and merged into `ALL_ARENA_TEMPLATES` for `ArenaTemplateRegistry.sampleArchetype(...)` while preserving all existing template categories untouched.

---

## 54. `AI-Generated` Opossum Flat Modularization, Stub Enrichment & Biometric Floors (`v0.1.0.9`)
- **`Characters/Opossums/AI-Generated/` Core Flat Modules**:
  - `Types.ts`, `ColorPalette.ts`, `Biometrics.ts` (`AI_OPOSSUM_BIOMETRIC_MINIMUMS`: Jill min `60"` / `5 ft` shoulder & `84"` / `7 ft` length; Jack min `36"` / `3 ft` shoulder & `58"` length; `deriveAIOpossumBiometrics`, `enforceAIOpossumBiometrics`, `calculateAIOpossumRiderCapacity`, `formatInchesToFeetAndInches`), plus updated `Drawing.ts` & `index.tsx`.
  - Enriched `General/`, `Accessories/`, and all `Animations/*` submodules (`2-D`, `3-D`, `Geometry`, `Polygons`, `Pixelations`, `Color_Palette/{Pattern_Palette,Texture_Palette}`, `Movements/General`) with biomechanical kinematics, planar/3-D projections, mesh budgets, and accessory rules.
- **`Opossum_Selection_Screen/General/` Clean Flat Decomposition**:
  - Split `AI_State.ts` into `AICatalogStorage.ts`, `PrototypeSynthesizer.ts`, `OpossumPromptBuilder.ts`, and slim `AI_State.ts` facade with re-exports preserved.
  - Updated `utils/ai-conversion.ts`, `Safety/Drifts_Found/index.tsx`, `Graphics_Display/index.tsx`, and `Opossum_Selection_Screen/Main/index.tsx` to enforce and surface exact Jill/Jack minimums across UI, fallback containment, and gameplay.

---

## 55. AI-Generated Arena Ambience Repair, Stub Elimination & Core Polyglot Hardening (`v0.1.0.9`)
- **AI-Generated Arena Ambience Fix (`SabineAcousticSynthesizer.ts`, `System/Sound/index.tsx`, `System/UI/Play_Area/index.tsx`)**:
  - Resolved the `stopScape()` 700ms delayed cleanup self-destruct bug by snapshotting `nodesToStop` and `gainToStop` before resetting active references and tracking `scapeGeneration`.
  - Eliminated the async `import("../AI/External/Gemini")` cancellation race in `ProceduralSoundSystem.stopBGM` via synchronous `SabineAcousticSynthesizer.stopScape`, `bgmSessionId` cancellation, and `ctx.resume()` handling when `AudioContext` is suspended after async AI arena streaming.
  - Replaced narrow bandpass attenuation and `-85 dB` pink-noise attenuation with warm lowpass Helmholtz drone + reflection-weighted harmonic overtone + Paul Kellet pink-noise gust modulation, fed by real Gemini `theme`, `windSpeed`, `acoustics`, and `biome` parameters from `Play_Area/index.tsx`.
- **Zero-Stub Verification & Algorithm Replacement**:
  - Replaced all placeholder/no-op stubs across `GeminiRustSIMDKernel`, `GeminiCotlinNativeInterop`, `GeminiSoundCPPDSP`, `GeminiSoundRustBuffer`, `GeminiInGameAIRustPath`, `GeminiInGameAIPythonLogic`, `GeminiBlocksCPPMesh`, `GeminiVisualsCPPSIMD`, `GeminiVisualsRustBuffer`, `GeminiVisualsPythonOptimizer`, and `calculateMaxOpossumWidth`.
- **Native Polyglot Compute Kernels Across Core Game Directories**:
  - Added compile-verified `.c`/`.h`/`.cpp`/`.hpp`/`.cs`/`.py`/`.rs`/`.wat` kernels across `Characters/`, `Arena/`, `Levels/Engine/`, `World/`, `System/Sound/`, `System/Visuals/`, `System/AI/In-Game/`, `System/Accessibility/`, `System/Building_Blocks/`, `System/DOM/`, `System/Hardware_Virtualization/`, and `System/Index/Engine/` (with `AGENTS.md` shields and `PROTECTIONS_NOTICES.md` updated).

---

## 56. Complete `System/AI/External/Gemini/` Touch-Up & Full `System/` Polyglot Compute Expansion (`v0.1.0.9`)
- **Complete `System/AI/External/Gemini/` Polyglot Coverage (63 Subsystems + Engine/Character/Sound/Visuals Submodules)**:
  - Populated every world/architecture module (`Arena`, `Arenas`, `Building_Blocks`, `Ceiling`, `Doors`, `Elevators`, `Flooring`, `Obstacles`, `Procedural_Generator`, `Ramps_and_Stairways`, `Smart_Arenas`, `Smart_Leaderboard`, `Smart_Levels`, `Walls_and_Barriers`, `Windows`, `World`), AI/telemetry/IO module (`Category`, `Characters/{General,Opossums,Moose,Monkeys}`, `Components`, `Data/{Lotka_Volterra,Atmosphere_Profiles,Heuristics}`, `Fun`, `General`, `Input`, `Items`, `Registry`, `Safety`, `Security`, `Sound/{Master_Volume_Control,Surround_Sound}`, `UI`, `Visuals/{Colors,Resolution/1024K}`), Workspace/App module (`Blogger`, `Chat`, `ChromeCast`, `Cloud_Storage`, `Defaults`, `Docs`, `Drawings`, `GCP`, `GMail`, `Lens`, `Live`, `Local_Storage`, `Maps`, `Photos`, `Play/Books`, `Sheets`, `Shopping`, `Slides`, `VO`, `Workspace`, `YouTube`), and `Gemini/Engine/` submodules (`Atmosphere`, `Biology`, `CSV`, `Cotlin`, `Graphical_Renderer`, `JSON`, `Java`, `Mathematics`, `Movements`, `Optimization`, `Physics`, `RAM_Disk`, `Rust`, `SQL`, `Science`) with genuine multi-language compute kernels.
- **Full `System/` Module Polyglot Expansion**:
  - Added verified C, C++, C#, Python, Rust, WebAssembly, Go, Kotlin, Java, and Swift kernels across `System/AI/General`, `System/Characters`, `System/Components`, `System/Engine/*`, `System/General`, `System/Items/*`, `System/Keyboards_and_Controllers/*`, `System/Levels/*`, `System/Maintenance/*`, `System/Plugins/Zip_Engine`, `System/Registry/*`, `System/Security/*`, `System/Sound/Engine/*`, `System/Themes`, `System/UI/*`, `System/Utilities/Rust`, and `System/Visuals/Engine/*`.
  - All C/C++/header/Python kernels syntax-verified and all TypeScript/Vite/lint checks verified clean with zero duplicate extension stems.

---

## 57. Deep `Arena/`, `Characters/`, `World/` & Game Root (`/`) Polyglot Layering (`v0.1.0.9`)
- **`Arena/` Biome & Submodule Kernels**: Added `ArenaGeometryKernel.{h,c}`, `ArenaTelemetrySync.go`, plus domain physics/acoustics/optics kernels inside `AI-Generated/`, `Cave/`, `Crop_Field/{C_Plus_Plus,C_Sharp,Python,Rust,Web_Assembly}`, `Desert/`, `Diamond_Mine/`, `Emerald_Mine/`, `Farm/Goat_Farm/`, `Forest/`, `Garden/Zen_Stone_Garden/`, `Gold_Mine/`, `Mountains/`, `Plain/`, `Quarry/`, `Salt_Mine/`, `Silver_Mine/`, `Simulated_Gold_Mine/`, `Temple/Grand_Fairy_Temple/`, `The_Grand_Orchard/General/`, `Vegetable_Field/General/`, and `Wilderness/{Cave,Desert,Forest,Mountains,Plain}`.
- **`Characters/` Biomechanical & AI Kernels**: Added `CharacterKinematicsC.{h,c}`, `CharacterStatsSync.go`, plus species-specific kernels across `Opossums/{C_Plus_Plus,Rust,AI-Generated,General}`, `Riders/{C_Sharp,Web_Assembly}`, `Monkeys/{C_Plus_Plus,Rust}`, `Deer/Moose/`, `Goats/General/`, `Pigs/Feral/`, `Cattle/General/`, `Chickens/General/`, `Ducks/General/`, `Frogs/General/`, `Geese/General/`, `Owls/General/`, and `Sheep/General/`.
- **`World/` & Repository Root (`/`, `/src/`) Kernels**: Added `WorldClimateC.{h,c}`, `WorldClockSync.wat`, `WorldTelemetryBus.go`, `World/{1/Levels,2/General,3/General,4/General,General,Index}`, `src/GameRootBridge.{h,c}`, and top-level `/GameKernelRoot.{h,c}`, `/GameKinematicsRoot.cpp`, `/GameContractRoot.cs`, `/GameMetricsRoot.py`, `/GameBorrowRoot.rs`, `/GameMathRoot.wat`, `/GameTelemetryRoot.go`, `/GameStateRoot.kt`, `/GameBootRoot.java`, and `/GameAudioRoot.swift` verified cleanly across C, C++, Python, TypeScript, and Vite builds.

---

## 58. Master Version Increment to `0.1.1` (`v0.1.1`)
- **Version Synchronization**: Incremented version identifier to `0.1.1` across `src/System/Registry/Version/index.tsx` (`VersionRegistry.current`), `src/System/Registry/C_Sharp/index.ts` (`Opossum-System-Registry-v0.1.1`), `src/System/Registry/App.tsx`, `VERSION.txt`, `public/VERSION.txt`, `package.json`, `sync-build-assets.js`, `public/Assets/JS/System/Registry/index.js`, `src/Game_Config.php`, `src/Index/`, `src/System/Accessibility/Engine/General/`, `src/System/Security/Engine/`, `src/System/Keyboards_and_Controllers/Controller/`, and `src/System/UI/`.

---

## 59. Concurrent Boot Lock Hardening (`scripts/server-sentinel.js`, `v0.1.1`)
- **Atomic Boot Lock (`acquireSentinelLock` / `releaseSentinelLock`)**: Serializes concurrent `npm run dev` wake-up executions using an exclusive (`wx`) lockfile in `os.tmpdir()` with PID liveness and 45s staleness verification plus `Atomics.wait` backoff.
- **Double-Checked Recovery & Idempotent Origin Remote**: Re-evaluates `findMissingCriticalPaths()` after acquiring the lock so queued boot processes skip redundant recovery, and wraps `ensureOriginRemote()` cleanly against `remote origin already exists` races.

---

## 60. Landing Page GitHub Source Code Button (`v0.1.1`)
- **Registry Configuration (`src/System/Registry/Landing_Page/index.tsx`)**: Added `LandingPageRegistry.sourceCodeRepository` (`id: "Explore_Source_Code_GitHub_Button"`, `label: "Explore Source Code On GitHub"`, `url: "https://github.com/FairiesDreamsFantasy/Opossum-Ride-Adventure"`, `target: "_blank"`, `rel: "noopener noreferrer"`).
- **Landing Page UI (`src/System/UI/Landing_Page/index.tsx`)**: Added `<button>Explore Source Code On GitHub</button>` exclusively on the Landing Page immediately below `"Keyboard Commands"`, opening the repository URL in a new window via an anchor ref without altering any other Landing Page content.

---

## 61. Modular Copyleft Enforcement & Opossum Switch Degradation (`v0.1.1`)
- **Isolated Subsystems (`src/System/Security/Copyleft_Enforcement/`)**:
  - Added `Environment/`, `Browsers_And_OS/`, `Firmware_And_BIOS/`, `Homebrew_And_Modded_Consoles/`, `Open_Forks/`, `Native_And_Offline/` (WASM `.wat` + runtime binary, C, C++, Python, Rust, C#, FreeDOS Batch, Shell with bit-exact FNV-1a parity), `DRM_Media_Fingerprint/`, `DRM_Detectors/`, and `Switch_Degradation/`, strictly branded and isolated to Opossum Ride Adventure (`https://arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/`).
- **Pirated Switch DRM Cartridge Controlled Degradation (`NINTENDO_SWITCH_DRM_CARTRIDGE`)**:
  - **4 Replacement Riders (`Josh`, `Simone`, `Joseph`, `Susan`)**: `Josh` and `Simone` ride generic gray opossums (24" Jill / 12" Jack proportions); `Joseph` and `Susan` cannot ride opossums directly and toggle between Walk Alongside Only (POV) and a "Babylonian" wooden carriage pulled by a generic gray opossum.
  - **Christian / "Babylon" World Replacements**: Manor swapped for a 100x100 ft Christian Home; Tea Room swapped for a Christian Prayer & Hymn Hall (no tea, no Dynamic Picture Frame); Garden swapped for 13 Christian Path Levels (`maxArenaLevels: 13`) featuring Level 1's 84-inch Rainbow-Winged Babylon-Free Fairy carrying the Anti-DRM Sign.
  - **UI & Bottom-Left Watermark**: Dedicated HTML HUD removed in favor of Top Menu Bar in HUD slot + Visual HUD inside full-screen `384x216` canvas; watermark positioned strictly at bottom-left ONLY on pirated DRM media.
  - **Wildlife & Opponent Boosts**: Feral pigs boosted by +30% (`1.3x`) and monkeys riding malicious moose + unmounted wild moose boosted (`1.35x`) across `OpossumDegradedPixelRenderer`, `Spawner`, and `OpponentAIEngine`.



---

## 62. Copyleft Loophole Hardening: GPL-3.0-or-later SPDX Alignment & 7-Language Homebrew Spoof Rejection (`v0.1.1`)
- **Loophole 1 Closed (Repository-Wide License & SPDX Alignment)**:
  - Aligned `5,283` repository source file headers from `SPDX-License-Identifier: Apache-2.0` to `SPDX-License-Identifier: GPL-3.0-or-later` so every source file strictly matches root `/LICENSE` (GNU GPL v3).
  - Declared `"license": "GPL-3.0-or-later"` in `/package.json`, `license = "GPL-3.0-or-later"` in `Native_And_Offline/Rust/Cargo.toml`, and `<PackageLicenseExpression>GPL-3.0-or-later</PackageLicenseExpression>` in `Native_And_Offline/CSharp/FdfOpossumCopyleftCore.csproj`.
  - Tightened native SPDX verifiers in C (`fdf_verify_spdx_header`), Python (`verify_spdx_header`), Rust (`verify_spdx_header`), and C# (`VerifySpdxHeader`) to strictly enforce `GPL-3.0` and reject permissive `Apache-2.0` headers.
- **Loophole 2 Closed (Active DRM Precedence Over Spoofed Homebrew Flags Across All 7 Languages)**:
  - Updated TypeScript (`General/index.tsx`, `Copyleft_Enforcement/index.tsx`), WebAssembly (`opossum_copyleft_fnv1a.wat` + runtime binary in `WasmCopyleftBridge.ts`), C99 (`opossum_copyleft_core.c`), C++17 (`OpossumCopyleftEngine.cpp`), Python 3 (`opossum_copyleft_enforcement.py`), Rust (`lib.rs`), and C# (`OpossumCopyleftEnforcementEngine.cs`).
  - Active DRM scans now always run before homebrew exemption; authorized homebrew clears ONLY stock `CLOSED_CONSOLE_SDK_LOCK` (WASM bit `0x40`) when ZERO active DRM locks are present.
  - Spoofed `window.__FDF_HOMEBREW_AUTHENTICATED__ = true` or CFW UA tokens combined with active DRM (e.g., pirated Nintendo Switch DRM cartridge, optical disc DRM, or cloud DRM) are rejected, emitting `[HOMEBREW-SPOOF-REJECTED]`, `homebrewSpoofAttemptDetected: true`, and a Tamper Alert banner in `CopyleftEnforcementNotice`.
- **Verification**: All 12 TypeScript + WebAssembly tests (`runUltraScientificCopyleftTests()`), C99 (`-Wall -Wextra -Werror`), C++17 (`-Wall -Wextra -Werror`), Python 3, POSIX shell, `compile_applet`, and `lint_applet` verified passing.


---

## 63. Scientific GitHub Push & Deterministic SPDX Batch Sync Architecture (`v0.1.1`)
- **Batch Sync Utility (`scripts/scientific-spdx-batch-sync.py`)**:
  - Provides `status`, `apply --batch-size 350`, `apply-all`, and `verify` subcommands with deterministic lexicographical sorting and SHA-256 batch manifest digests.
  - Prevents single-push GitHub REST API / AI Studio file-count ceiling failures (which occur when pushing >5,000 modified files in one web sync) and eliminates reliance on lossy browser-side ZIP exports over 10,734 files.
- **Bytecode Hygiene (`.gitignore`)**: Added `__pycache__/` and `*.pyc` so Python unit test runs never pollute GitHub commits.
- **Batch 0 Core Release**: Isolated a clean ~108-file Batch 0 containing 100% of functional Copyleft Enforcement, Switch Degradation, 7-language Homebrew Spoof Rejection, `GPL-3.0-or-later` headers & package manifests, docs, and the batch sync tool, leaving 5,236 untouched source headers queued in 15 deterministic waves of <=350 files (or a single native `git push` via `apply-all`).


---

## 64. Partial-Hydration Recovery, Zero-Stub Computer Science Upgrade, Data-Driven Arena Registry & Compiled WebAssembly Physics (`v0.1.1`)
- **Non-Destructive GitHub Recovery & Sentinel Hardening (`scripts/server-sentinel.js`)**:
  - Restored all `3,960` files dropped by container hydration from `origin/main` (`5cf0fda2`), reducing `tsc --noEmit` from 93 errors to 0.
  - Expanded `CRITICAL_SOURCE_PATHS` to 28 deep multi-subsystem probes and added a recursive `MIN_EXPECTED_SRC_FILES = 10000` integrity floor so any partial hydration triggers automatic non-destructive recovery on boot.
- **Complete Elimination of Zero-Byte & Empty-Export Stubs (`132` Files Upgraded → `0` Remaining)**:
  - Replaced all 106 zero-byte files and 26 `export {};` files across `src/Characters/Opossums/`, `src/Characters/Monkeys/`, `src/Characters/General/`, `src/System/UI/`, `src/System/Items/`, `src/System/Sound/`, `src/System/Visuals/`, `src/System/Hardware_Virtualization/`, and `src/General/` with genuine, typed, GPL-3.0-or-later computer science implementations (phyllotaxis coat patterns, smoothstep value-noise fur microsurface, Froude allometric kinematics, 2-bone analytical limb IK, prehensile tail wave dynamics, pinna acoustic tracking, ADSR/equal-power DSP, Shoelace polygon centroids, Bayer 4x4 dithering, and fixed-timestep scheduling).
  - Aligned `src/Game_Config.php` license header to `GPL-3.0-or-later`.
- **Canonical Data-Driven Arena Registry (`src/Arena/CanonicalArenaRegistry.ts`)**:
  - Unified arena acoustics, physics friction, aliases, and wildlife descriptors with O(1) lookup and `registerCanonicalArena()` for zero-hardcoding future arena additions; wired directly into `src/Arena/Index/index.tsx` and `src/System/Engine/Science/Acoustics/RoomReverbAcoustics.ts`.
- **Compiled WebAssembly 1.0 Spatial, Acoustic & Allometric Physics (`src/System/Engine/Science/WebAssembly/SpatialPhysicsWasm.{wat,ts}`)**:
  - Implemented and verified native WebAssembly 1.0 `f64` bytecode for `sabine_rt60`, `aabb_overlap_depth`, `boids_sep_inv_sq`, `allometric_stride_hz`, `coulomb_decel`, and `equal_power_right_gain` with automated parity verification (`verify_spatial_wasm.ts`).


---

## 65. Automated Zero-Byte & Zero-Stub Integrity Gate (`v0.1.1`)
- **Pre-Push Verification Gate (`scripts/scientific-spdx-batch-sync.py`)**:
  - Added `scan_zero_and_stub_files()` and the `check-stubs` subcommand, and wired the gate directly into `status` and `verify` so `verify` exits non-zero whenever any 0-byte file or comment-only/`export {};`-only TypeScript stub exists in `src/`.
- **Boot Sentinel Single-Pass Audit (`scripts/server-sentinel.js`)**:
  - Upgraded `countFilesRecursive` to `scanSrcIntegrity`, checking both the 10,000-file partial-hydration floor and zero-byte/empty-stub regressions in one pass on dev server boot.

---

## 66. Master Version Increment to `0.1.2`, AI Subsystem Stabilization & Hard-of-Hearing Visual Sound Cues (`v0.1.2`)
- **Version Synchronization (`0.1.2`)**: Incremented active version identifiers to `0.1.2` across `package.json`, `VERSION.txt`, `public/VERSION.txt`, `sync-build-assets.js`, `public/Assets/JS/System/Registry/index.js`, `src/Game_Config.php`, `src/System/Registry/Version/index.tsx`, `src/System/Registry/C_Sharp/index.ts`, `src/System/Registry/App.tsx`, `src/Index/`, `src/System/UI/`, `src/System/Keyboards_and_Controllers/Controller/`, `src/System/Security/`, and `src/System/Accessibility/`.
- **AI Opossum, Insert AI & AI Arena Stabilization**:
  - Wired authentic AI opossum color palettes and proportions into `CraftedOpossumRenderKernel.ts`, numeric `shoulderHeightInches` jump physics, accurate `'r'` AI profile announcements, and `aiGeneratedOpossums` toggle gating.
  - Updated Gemini model catalogs and Express backend resilience chains (`gemini-4-hydrogen`, `gemini-helium`, `gemini-3.5-flash-lite`, `gemini-nano-banana-3`), preserved Free Tier for 39-char Free keys, set GCS arena preservation OFF by default with zero unsolicited 404 requests, and preserved `youtubeEnabled`/`liveEnabled` on save/test.
  - Added semantic biome and feral pig habitat matching, procedural parallax AI scenery silhouettes, fixed `"AI GENERATED ENVIRONMENT"` HUD heading + `ACOUSTICS: RT60` readout, and Sabine RT60 Level 1+ spoken narration.
- **Opt-In Hard-of-Hearing Visual Sound Cues**:
  - Kept visual chatter waves and captions strictly OFF by default (`visualSoundCues = false`) for zero visual noise on the canvas, and added a top-level Accessibility menu toggle (`Visual Sound Cues (Hard of Hearing)`) in both Crafted and Classic menu bars (usable independently of TTS).

---

## 67. Zero-Placebo Per-Key Gemini RUsage & Calibrated Quota Telemetry (`v0.1.2`)
- **Isolated Per-Key Telemetry Store (`src/System/AI/External/Gemini/UsageTelemetry.ts`)**:
  - Replaced hardcoded `MAX_QUOTA = 1000` and shared global counters with `PerKeyUsageTelemetryStore`, isolating observed usage per API key using deterministic non-reversible 64-bit dual-lane FNV-1a fingerprints (`computeApiKeyFingerprint`; raw keys are never stored in `localStorage`).
  - Added model- and tier-calibrated RPM/TPM/RPD profiles (`MODEL_QUOTA_PROFILES`), rolling 60-second RPM/TPM sliding windows, `America/Los_Angeles` Pacific-midnight RPD rollover (`getPacificDateKey`), and automatic live self-calibration whenever Google returns a numeric `quotaLimitValue` in HTTP 429 `QuotaFailure` details.
  - Separated prompt tokens, candidate output tokens, and thinking/reasoning tokens (`thoughtsTokenCount`), explicitly tracking `verifiedCalls` (`usageMetadata` present) vs `estimatedCalls` (character-heuristic fallback), `upstreamAttempts`, `failedRequests`, `rateLimitedCount`, and `lastCall` latency.
- **Authoritative HTTP 429 Diagnostics & Rate Limiter Refill (`server.ts`, `ProxyClient.ts`, `RateLimiter.ts`, `GeminiManager.ts`)**:
  - Upgraded `extractGeminiErrorInfo` in `server.ts` to parse `google.rpc.QuotaFailure` (`quotaMetric`, `quotaId`, `quotaValue`, `model`) and `google.rpc.RetryInfo` (`retryDelay` / `Retry-After`) into structured `quotaDiagnostic` (`RPM`, `TPM`, `RPD`, `LIMIT_ZERO`, `UNKNOWN`), propagating HTTP 429 immediately without masking exhaustion via silent fallback retries and emitting `attemptsUsed`.
  - Fixed `TokenBucketRateLimiter.getStatus()` to compute elapsed token refill dynamically on read and added `reset()` on API key switching/clearing so separate test accounts never inherit another key's bucket or counters.
- **Truthful UI, HUD & Screen-Reader Narration (`External/index.tsx`, `Play_Area/Main/HUD`, `Registry/UI/Play_Area/HUD`, `Quota_Meter`, `Play_Area/index.tsx`)**:
  - Upgraded the Insert AI telemetry panel with key fingerprint badge, color-coded health pill, 60s RPM / 60s TPM / Pacific-Day RPD cards, separated prompt/output/thinking tokens, verified vs estimated audit, Reset Key Stats control, and an explicit Measurement Boundary notice.
  - Subscribed both Play Area HUD variants and Opossum Selection `QuotaMeter` to `GeminiSystem.subscribe` with numeric percentages, amber/red cooldown/exhaustion indicators, and replaced Play Area key `'3'`'s `"X of 1000 scientific units remaining"` with truthful per-key RPM/RPD and 429 status narration.

---

## 68. Master Version Increment to `0.1.3` (`v0.1.3`)
- **Version Synchronization (`0.1.3`)**: Incremented all active version identifiers to `0.1.3` across `package.json`, `VERSION.txt`, `public/VERSION.txt`, `sync-build-assets.js`, `public/Assets/JS/System/Registry/index.js`, `src/Game_Config.php`, `src/System/Registry/{Version,C_Sharp,App}`, `src/Index/`, `src/System/UI/`, `src/System/Keyboards_and_Controllers/Controller/`, `src/System/Security/`, and `src/System/Accessibility/`.

---

## 69. Ultra-Scientific Moose & Monkey AI, Individual Character Ethology, Moose-Free Desert Enforcement, Aquatic Thermoregulation & Lateral Surface Hoofbeats (`v0.1.3`)
- **Dedicated Scientific Moose AI Subsystem (`src/System/AI/In-Game/Category/Animal/Moose/`)**:
  - `Thermodynamics/`: Enforces `MooseFreeDesertEntry` across canonical deserts and very hot AI-generated climates (ambient $T > \text{UCT}/30^\circ\text{C}$), while modeling aquatic cooling in lakes, rivers, oceans, and wetlands, submerged underwater plant browsing, and horse-fly evasion.
  - `Surface_Acoustics/`: Maps arena place IDs and lateral lane coordinates (`-1`, `0`, `1` + `xOffset`) to authentic natural surfaces (`grass`, `dirt`, `mud`, `slate`, `gravel`, `stone`, `wood`, `water`, `snow`, `metal`) with Coulomb kinetic friction $\mu_k$, stride damping, and hoofbeat audio parameters.
  - `Wild/`: Tuned unnamed Wild Bull & Cow Moose AI with predator-misidentification vigilance, stamina recovery, predictive obstacle avoidance, and aquatic cooling/submerged foraging/horse-fly refuge behavior.
  - `Individuals/`: Dedicated non-stub folders (`Ethology.ts`, `index.tsx`, `AGENTS.md`) for `Angelica`, `Balthazar`, `Darrell`, `Ethan`, `Omarosa` (Cow), `Payton` (Bull), `Rebecca`, and `Susanna_Belili`, wired live into `MooseAIEngine` (`General/index.tsx`) using compiled `SpatialPhysicsWasmEngine` (`coulomb_decel`, `allometric_stride_hz`, `boids_sep_inv_sq`), `Hotspots.calculateHotspotRisk`, and `Predictors.projectTrajectory`.
- **Upgraded Live Monkey AI Subsystem (`src/System/AI/In-Game/Category/Animal/Monkey/`)**:
  - Added dedicated non-stub individual folders under `Individuals/` (`Colt_Gray`, `Jared_Andrews`, `Kendra_Curtis`, `Desert_Primate`), preserving sacred Female-on-Bull / Male-on-Cow coupling in `OpponentAIEngine`, fixing `isRiddenByMonkey`, and wiring both `updateMountedMonkeyAI` and `updateLooseMonkeyAI` live into `Physics/index.tsx` and `Spawner/index.tsx` (including arid-adapted loose monkeys in Moose-Free Desert arenas).
- **Renderer, Audio & Habitat Verification**:
  - Fixed Payton (`isBull = true`) and Omarosa (`isBull = false`) in `src/Characters/Deer/Moose/index.ts`; kept `Joseph` and `Tristan` preserved for future releases; upgraded `playMooseHoofClick` across `Sound/SFX/index.ts` and `Sound/index.tsx` for lateral surface-coupled hoofbeat synthesis and stereo panning; verified via `verify_moose_monkey_ai.ts` (`ALL_SCIENTIFIC_MOOSE_MONKEY_AI_TESTS_PASSED`).

---

## 70. Learn Game Arenas Scientific Acoustic Laboratory & Grand Palace Hall Theme (`v0.1.3`)
- **Landing Page & Navigation (`src/types.ts`, `src/App.tsx`, `src/System/UI/Landing_Page/index.tsx`, `src/System/UI/index.ts`, `src/System/Registry/UI/Learn_Game_Arenas/`)**:
  - Added `GameState.LEARN_GAME_ARENAS` and placed the **"Learn Game Arenas"** button directly below **"Learn Game Sounds"** on the Landing Page.
- **Grand Palace Hall Theme (`src/System/UI/Learn_Game_Arenas/Palace_Scene/`)**:
  - Designed an original 20-foot vaulted palace architectural backdrop (`PalaceBackdrop.tsx`, `PalaceCharacters.ts`, `PalaceCompanionsBanner.tsx`) distinct from the Tea Room: checked black-and-white marble flooring, rugged 7-color rainbow woven runner paths decorated with arranged geometric triangles, 6 varying meaningful ceramic tile artworks across walls and arched palace doors, a grand stairway ascending to an illuminated upstairs tatami room, **24 unique bipedal Jill Opossums** in full family-friendly gowns with aprons, and **16 unique bipedal Jack Opossums** in imperial emperor attire carrying folded quilts upright up the stairway to the upstairs tatami room, with an expandable accessible companion gallery.
- **Scientific Acoustic Bench & Live 107-Arena Catalog (`src/System/UI/Learn_Game_Arenas/{General,Tab_Control,Acoustic_Lab,index.tsx}`, `src/System/Sound/{index.tsx,General/index.tsx}`)**:
  - Exposed `resolveReverbProfileKey` and broadband `playAcousticClapProbe` directly on `ProceduralSoundSystem` and `SoundService`, alongside live `startArenaAmbience`, `stopArenaAudio`, `setMusicEnabled`, and `playMooseHoofOnSurface`.
  - Dynamically catalogs all 107 installed arenas across 6 accessible WAI-ARIA tabs (`Gardens`, `Orchards`, `Farms & Fields`, `Wilderness`, `Mines & Quarry`, `Temples & Manor`) plus live search filtering, offering 3 selectable reverb probes (**Acoustic Clap Pulse**, **Surface Footstep**, **Moose Hoof**), live **Ambience** & **BGM** toggles, real SVG Eyring-Norris & WebAssembly Sabine $RT_{60}$ energy decay plots with early reflection impulse spikes, Helmholtz resonance, Coulomb friction, surface resonance, and Moose/Monkey/Pig ecology telemetry; verified via `verify_learn_game_arenas.ts`.

---

## 71. Scientific Repository Lightening: Strategic 14-Shield `AGENTS.md` Hierarchy (`v0.1.3`)
- **Consolidation (`5,489 → 14` Shields)**: Replaced 5,475 duplicate leaf-folder `AGENTS.md` files with recursive protection inherited from 14 authoritative domain shields (`AGENTS.md`, `scripts/`, `src/`, `src/Arena/`, `src/Characters/`, `src/Levels/`, `src/World/`, `src/System/`, `src/System/AI/`, `src/System/Engine/`, `src/System/Sound/`, `src/System/UI/`, `src/System/Security/`, `src/System/Registry/`), cutting repository file count from `11,557` to `6,082` (-47.4%) and freeing `8.16 MB` (`19.86 MB → 11.70 MB`) with zero changes to any of the `6,068` functional code/asset files.
- **Boot Sentinel Hardening (`scripts/server-sentinel.js`)**: Updated `scanSrcIntegrity` to measure functional non-`AGENTS.md` source files (`MIN_EXPECTED_SRC_FILES = 5500` vs `5,995` functional files in `src/`) and guarded `restoreMissingFilesNonDestructively` with `STRATEGIC_AGENTS_SHIELDS` so pruned leaf duplicates are never re-inflated on container wake-up.

---

## 72. Lossless AST Flattening of the 24 Finalized Crafted Jill Opossums (`v0.1.3`)
- **Scope & Artistic Preservation (`src/Characters/Opossums/*.ts`)**:
  - Consolidated all **24 finalized crafted Jill Opossums** (`Melissa_Opossum`, `Ashley_Opossum`, `Amara_Qin`, `Saffron_Rose`, `Jalissa_Chin`, `Arden-Rosie_Kone-Reynolds`, `Jahmella_Rose`, `Dagmar_Kone-Reynolds`, `Agape_Rose`, `Roxanne_Kone-Reynolds`, `Tiana_Qin`, `Wanda_Opossum`, `Olivia_Chin`, `Ruth_Kone-Reynolds`, `Kady_Rose`, `Sandra_Opossum`, `Daisy_Rose`, `Callie_Rose`, `Stacey_Jasmin`, `Dale_Jasmine`, `Qi_Jasmine`, `Jamie_Jasmine`, `Jacinta_Opossum`, `Camryn_Opossum`) from **656 nested files across 537 nested directories** into **24 standalone flat `.ts` modules** via TypeScript AST topological dependency ordering and hoisted deduplicated external imports.
  - Preserved 100% of every character's morphometrics, coat palettes, fur microsurface optics, animations, 2-bone limb IK, prehensile tail kinematics, unit conversions, lore descriptions, and Web Audio elegant chatter synthesizers (`0` stubs, `0` data loss).
  - Resolved 3 internal symbol collisions losslessly (`Amara_Qin` duplicate `LimbIKSolution` emitted once; 11 Jills' `Animations/index.tsx` `parts` alias exported as `animationParts` while preserving `Description` `parts`; `Roxanne_Kone-Reynolds` `Animations/Parts` `ROXANNE_PARTS` exported as `ROXANNE_ANATOMY_PARTS` while preserving `ROXANNE_PARTS`).
- **Import Rewiring & Untouched Boundaries**:
  - Updated all **162 external deep named imports across 114 files** via exact TypeScript AST spans to import directly from the 24 flat Jill modules.
  - Left all **8 Jack Opossums** (`Arnold_Rose`, `Drake_Kone_Reynolds`, `Eugene_Rose`, `Isaac_Opossum`, `Ivan_Opossum`, `Melvin_Qin`, `Rudy_Kone-Reynolds`, `Safford_Chin`), `AI-Generated/`, `General/`, `Generic/`, `Index/`, `C_Plus_Plus/`, and `Rust/` 100% untouched.
- **Metrics & Sentinel Guard (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `5,995` to `5,363` (`-632` files) and total repository files from `6,082` to `5,450` (down **52.8%** from the original `11,557`).
  - Recalibrated `scripts/server-sentinel.js` to `MIN_EXPECTED_SRC_FILES = 5000`, added `src/Characters/Opossums/index.ts` and `src/Characters/Opossums/Melissa_Opossum.ts` to `CRITICAL_SOURCE_PATHS`, and added `isSupersededFlattenedJillPath()` (`FLATTENED_JILL_NAMES`) so container wake-up never re-downloads superseded nested Jill directories alongside the flat `.ts` modules.

---

## 73. Lossless Folder-Retained AST Flattening of the 8 Finalized Riders & Rider Registry (`v0.1.3`)
- **Character Modules (`src/Characters/Riders/<RiderName>/index.tsx`)**:
  - Preserved each of the **8 finalized Riders'** dedicated folder (`Angela_Blake`, `Edward`, `Fairy-Rider`, `Femmy`, `George_Blake`, `Mary`, `Sean_White`, `Shannon_White`) with a single lossless flat `index.tsx` module inside, consolidating **66 files across 70 directories** (including 10 empty leftover subdirectories) down to **8 files across 8 folders** (`-58` files, `-62` nested subdirs).
  - Preserved 100% of every Rider's lore, dimensions, palettes, 2D/3D/Geometry/Pixelation/Polygon specs, React JSX POV cockpit components, and verbatim `README.md` specification inside top-of-file JSDoc headers; preserved `export default FEMMY` alongside all 11 named exports in `Femmy/index.tsx`.
  - Left `C_Sharp/`, `Index/`, and `Web_Assembly/` untouched.
- **Registry Mirror (`src/System/Registry/Characters/Riders/<RiderName>/index.tsx`)**:
  - Scientifically flattened all **8 Rider Registry folders** from **39 files across 39 directories** down to **8 folder-retained `index.tsx` modules** (`-31` files, `-31` nested subdirs), updating `Femmy`'s deep imports cleanly to `import { FEMMY_COLORS, FEMMY_GENERAL } from "../../../../../Characters/Riders/Femmy";` while keeping `Data/`, `General/`, `Index/`, and `_Wildcard_/` untouched.
- **Metrics & Sentinel Guard (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `5,363` to `5,274` (`-89` files) and total repository files from `5,450` to `5,361` (**-53.6%** cumulative reduction from `11,557`).
  - Added `FLATTENED_RIDER_NAMES` and `isSupersededFlattenedRiderPath()` to `scripts/server-sentinel.js` plus `src/Characters/Riders/index.tsx` and `src/System/Registry/Characters/Riders/index.tsx` to `CRITICAL_SOURCE_PATHS`.

---

## 74. Unified Folder-Retained Flattening of All 8 Jack Opossums, Jack Registry & 24 Jill Opossums (`v0.1.3`)
- **24 Finalized Jill Opossums (`src/Characters/Opossums/<JillName>/index.ts`)**:
  - Moved all 24 standalone flat Jill `.ts` modules into dedicated folder-retained `<JillName>/index.ts` files, adjusting all **76 internal relative imports** via exact TypeScript AST spans (`../../` → `../../../`) and removing the old sibling `.ts` files under the Anti-Shadow File Invariant.
- **8 Finalized Jack Opossums (`src/Characters/Opossums/<JackName>/index.ts(x)`)**:
  - Losslessly flattened all 8 Jack Opossums (`Arnold_Rose`, `Drake_Kone_Reynolds`, `Eugene_Rose` [`.tsx` preserving its 2 JSX components], `Isaac_Opossum`, `Ivan_Opossum`, `Melvin_Qin`, `Rudy_Kone-Reynolds`, `Safford_Chin`) from **82 files across 69 directories** into **8 folder-retained flat modules** (`-74` files, `-61` nested subdirs), embedding each Jack's `README.md` specification verbatim in the top JSDoc header and retaining 100% of palettes, dimensions, animations, bark/synthesizer audio functions, and lore.
- **8 Jack Registry Mirrors (`src/System/Registry/Characters/Opossums/Compact/Crafted/<JackName>/index.ts(x)`) & Deep Imports**:
  - Flattened the 8 Jack Registry folders from **23 files across 23 directories** into **8 folder-retained modules** (`-15` files, `-15` nested subdirs) and rewrote all **14 external deep Jack imports across 5 files** (`Opossums/index.ts`, `CraftedOpossumRenderKernel.ts`, `Passel/Kone-Reynolds/Rudy`, `Passel/Rose/Arnold`, `Opossum_Selection_Screen/Main`).
- **Metrics & Boot Sentinel (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `5,274` to `5,185` (`-89` files) and total repository files from `5,361` to **5,272** (**-54.4%** cumulative reduction from `11,557`).
  - Updated `isSupersededFlattenedJillPath()` for folder-retained `<Jill>/index.ts`, added `FLATTENED_JACK_NAMES` + `isSupersededFlattenedJackPath()`, and updated `CRITICAL_SOURCE_PATHS`.

---

## 75. Lossless Folder-Retained AST Flattening of All 3 Monkey Characters, 10 Moose Characters & Registry Mirrors (`v0.1.3`)
- **3 Individualized Monkey Characters (`src/Characters/Monkeys/<MonkeyName>/index.tsx`)**:
  - Consolidated `Colt_Gray`, `Jared_Andrews`, and `Kendra_Curtis` from **29 files across 26 directories** into **3 folder-retained `index.tsx` modules** (`-26` files, `-23` nested subdirs), preserving all palettes, 2D/3D/polygon/pixelation renderers, `Animations` namespace objects, geometries, biographies, and profiles, and rewriting `Jared_Andrews` and `Kendra_Curtis` cross-imports cleanly to `../Colt_Gray`.
- **10 Individualized Moose Characters (`src/Characters/Deer/Moose/<MooseName>/index.tsx`)**:
  - Consolidated `Angelica`, `Balthazar`, `Darrell`, `Ethan`, `Joseph`, `Omarosa`, `Payton`, `Rebecca`, `Susanna-Belili`, and `Tristan` from **73 files across 110 directories** into **10 folder-retained `index.tsx` modules** (`-63` files, `-100` nested subdirs), preserving all JSX components, animations, polygons, lore, and Tristan's README/license attributions in top JSDoc headers, and rewriting deep imports in `src/Characters/Deer/Moose/index.ts` to `./Balthazar`.
- **Matching Registry Mirrors (`src/System/Registry/Characters/{Monkeys,Moose,Deer/Moose}/<Name>/index.tsx`)**:
  - Scientifically flattened all 8 individual Monkey and Moose Registry folders from **13 files across 13 directories** into **8 folder-retained `index.tsx` modules** (`-5` files, `-5` nested subdirs) with deduplicated imports pointing directly to flattened character modules; left `C_Plus_Plus/`, `Rust/`, `MooseMomentumKernel.py`, `General/`, and `src/System/AI/In-Game/Category/Animal/` untouched.
- **Metrics & Boot Sentinel (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `5,185` to **5,091** (`-94` files) and total repository files from `5,272` to **5,178** (**-55.2%** cumulative reduction from `11,557`).
  - Recalibrated `MIN_EXPECTED_SRC_FILES = 4800`, added `FLATTENED_MONKEY_NAMES` + `isSupersededFlattenedMonkeyPath()` and `FLATTENED_MOOSE_NAMES` + `isSupersededFlattenedMoosePath()`, and added Monkey/Moose paths to `CRITICAL_SOURCE_PATHS`.

---

## 76. Lossless Folder-Retained AST Flattening of the Finalized Garden Arena Set, Sub-Arenas & Registry Mirrors (`v0.1.3`)
- **5 Finalized Garden Sub-Arenas (`src/Arena/Garden/<SubArena>/index.tsx`)**:
  - Consolidated `Botanical_Maze`, `Butterfly_Sanctuary`, `Edible_Berry_Garden`, `Orchid_Glasshouse`, and `Zen_Stone_Garden` from **44 TS/TSX files across 49 nested directories** into **5 folder-retained `index.tsx` modules** (`-39` files, `-44` nested subdirs), preserving `Zen_Stone_Garden/GravelRakeSymmetry.cs` intact alongside `Zen_Stone_Garden/index.tsx`.
- **Root Garden Arena (`src/Arena/Garden/index.tsx`)**:
  - Folded `Garden/Animations/`, `Garden/Description/`, and `Garden/Sounds/` (`11` helper files across `11` directories) into `src/Arena/Garden/index.tsx` while retaining all 5 sub-arena folders.
- **6 Garden Registry Mirrors (`src/System/Registry/Arena/<Name>/index.tsx`) & Deep Imports**:
  - Flattened `Garden`, `Botanical_Maze`, `Butterfly_Sanctuary`, `Edible_Berry_Garden`, `Orchid_Glasshouse`, and `Zen_Stone_Garden` in `src/System/Registry/Arena/` (`12 → 6` files, `-6` nested `Description/` dirs) and rewrote all 6 Garden description imports in `src/System/Registry/Description/Arenas/index.ts`.
- **Metrics & Boot Sentinel (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `5,091` to **5,035** (`-56` files) and total repository files from `5,178` to **5,122** (**-55.7%** cumulative reduction from `11,557`).
  - Added `FLATTENED_GARDEN_SUB_ARENAS`, `FLATTENED_GARDEN_HELPERS`, `isSupersededFlattenedGardenPath()`, and Garden critical paths to `scripts/server-sentinel.js`.

---

## 77. Lossless Folder-Retained AST Flattening of All 17 Goat Cameos & Goat Farm Arena (`v0.1.3`)
- **17 Goat Cameo Folders (`src/Characters/Goats/<GoatName>/index.tsx`)**:
  - Consolidated all 16 core goat cameos (`Alpine`, `Aurum`, `Bella`, `Dusty`, `Freckles`, `Ginger`, `Goliath`, `Luna`, `Obsidian`, `Patches`, `Quicksilver`, `Ruby`, `Shadow`, `Snowy`, `Thunder`, `Willow`) plus `Kids` (`GOAT_KIDS`) from **102 files** into **17 folder-retained `index.tsx` modules** (`-85` files), preserving all `Animations`, `Description`, `Dimensions`, `Movements`, cameo profiles, and verbatim `README.md` specifications in top JSDoc headers while leaving `General/` (including `CaprineGrazingCurve.c`), `Generic/`, `CameoRenderer.ts`, `types.ts`, and `index.tsx` untouched.
- **Goat Farm Arena (`src/Arena/Farm/Goat_Farm/index.tsx`)**:
  - Consolidated `Goat_Farm/Animations/*` and `Goat_Farm/index.tsx` (`8` `.tsx` files across `8` directories) into a single folder-retained `src/Arena/Farm/Goat_Farm/index.tsx` (`-7` files, `-7` nested subdirs) while preserving `PastureHerdBounds.rs` intact alongside `index.tsx`.
- **Metrics & Boot Sentinel (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `5,035` to **4,943** (`-92` files) and total repository files from `5,122` to **5,030** (**-56.5%** cumulative reduction from `11,557`).
  - Recalibrated `MIN_EXPECTED_SRC_FILES = 4600` and added `FLATTENED_GOAT_NAMES`, `isSupersededFlattenedGoatPath()`, and Goat/Goat_Farm critical paths to `scripts/server-sentinel.js`.

---

## 78. Lossless Folder-Retained AST Flattening of Orchard, Farm & Crop Field Arenas + Registry Mirrors (`v0.1.3`)
- **The Grand Orchard (`src/Arena/The_Grand_Orchard/` & `src/System/Registry/Arena/The_Grand_Orchard/`)**:
  - Folded `Description/index.ts` and `General/index.tsx` into `src/Arena/The_Grand_Orchard/index.tsx`, relocated and preserved native Python kernel `OrchardCanopySpacing.py` at `src/Arena/The_Grand_Orchard/OrchardCanopySpacing.py`, folded `Cherry_Orchard/C_Plus_Plus/index.ts` into `Cherry_Orchard/index.tsx`, and flattened `src/System/Registry/Arena/The_Grand_Orchard/index.tsx` (`-4` files).
- **Farm Arena & 6 Remaining Sub-Arenas (`src/Arena/Farm/` & `src/System/Registry/Arena/Farm/`)**:
  - Folded `Farm/Animations/` and `Farm/Description/` into `src/Arena/Farm/index.tsx`, flattened `Cattle_Farm`, `Chicken_Farm`, `Duck_Farm`, `Goose_Farm`, `Horse_Farm`, and `Sheep_Farm` (`48 → 6` folder-retained `index.tsx` modules, alongside already-flattened `Goat_Farm/` with `PastureHerdBounds.rs`), flattened `src/System/Registry/Arena/Farm/index.tsx` (`-51` files), and rewrote both deep description imports in `src/System/Registry/Description/Arenas/index.ts`.
- **Crop Field Arena & 12 Crop Sub-Arenas (`src/Arena/Crop_Field/`)**:
  - Folded `Animations/`, `Description/`, `General/`, and `Sounds/` (`11` helper files) into `src/Arena/Crop_Field/index.tsx` and flattened all 12 crop sub-arenas (`Amaranth_Field`, `Barley_Field`, `Buckwheat_Field`, `Corn_Field`, `Millet_Field`, `Oats_Field`, `Quinoa_Field`, `Rice_Field`, `Rye_Field`, `Sorghum_Field`, `Spelt_Field`, `Wheat_Field`, embedding per-field `README.md` specifications verbatim in top JSDoc headers, `-53` files), leaving all 5 native polyglot kernel folders (`C_Plus_Plus/`, `C_Sharp/`, `Python/`, `Rust/`, `Web_Assembly/`) and `Crop_Field/README.md` strictly intact.
- **Metrics & Boot Sentinel (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `4,943` to **4,835** (`-108` files) and total repository files from `5,030` to **4,922** (**-57.4%** cumulative reduction from `11,557`).
  - Recalibrated `MIN_EXPECTED_SRC_FILES = 4500`, added `FLATTENED_FARM_SUB_ARENAS`, `FLATTENED_FARM_HELPERS`, `FLATTENED_CROP_SUB_ARENAS`, `FLATTENED_CROP_HELPERS`, `isSupersededFlattenedOrchardFarmCropPath()`, and Orchard/Farm/Crop Field critical paths to `scripts/server-sentinel.js`.

---

## 79. Lossless Folder-Retained AST Flattening of All Wilderness Arenas & Registry Mirrors (`v0.1.3`)
- **4 Wilderness Biomes (`src/Arena/Wilderness/{Desert,Forest,Mountains,Plain}/index.tsx`)**:
  - Folded each biome's `Animations/` (7 files), `Description/` (1 file), and `Sounds/Synthesizer/` (2 files) trees (`40` files / `44` nested subdirs) directly into its folder-retained `index.tsx` module while keeping all **36 sub-arena folders** (each already a single flat `index.tsx`), `Wilderness/Cave/`, `Wilderness/README.md`, and all **5 native polyglot kernels** (`Cave/WildCavePlatformGeometry.hpp`, `Desert/ThermalMirageIndex.py`, `Forest/HumusPeatFriction.c`, `Mountains/AlpineScreeSlope.rs`, `Plain/PrairieWindFetch.cs`) strictly intact.
- **Root Wilderness Module (`src/Arena/Wilderness/index.tsx`)**:
  - Folded the 4 root pure-TS polyglot bridges (`C_Plus_Plus.ts`, `C_Sharp.ts`, `Python.ts`, `Rust.ts`, `-4` files) into `src/Arena/Wilderness/index.tsx` (`WildernessAcousticsCPP`, `WildernessStateMachineCSharp`, `WildernessTerrainModelPython`, `WildernessBufferPoolRust`) and switched biome re-exports to explicit collision-free named exports serving all 40 World 4 levels cleanly.
- **4 Wilderness Registry Mirrors (`src/System/Registry/Arena/{Desert,Forest,Mountains,Plain}/index.tsx`)**:
  - Consolidated `Description/index.ts` into each Registry folder's `index.tsx` (`-4` files / `-4` nested subdirs) and rewrote lines 14–17 of `src/System/Registry/Description/Arenas/index.ts`.
- **Metrics & Boot Sentinel (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `4,835` to **4,787** (`-48` files) and total repository files from `4,922` to **4,874** (**-57.8%** cumulative reduction from `11,557`).
  - Added `FLATTENED_WILDERNESS_BIOMES`, `FLATTENED_WILDERNESS_HELPERS`, `FLATTENED_WILDERNESS_ROOT_BRIDGES`, `isSupersededFlattenedWildernessPath()`, and Wilderness critical paths to `scripts/server-sentinel.js`.

---

## 80. Lossless Topological AST Flattening of 19 High-Value Gemini External AI Subsystems (`v0.1.3`)
- **19 Flattened Folder-Retained Subsystems (`src/System/AI/External/Gemini/`)**:
  - Consolidated `World` (`521 → 1`), `Registry` (`119 → 1`), `Characters` (`63 → 1`), `Visuals` (`65 → 1`), `Input` (`40 → 1`), `Items` (`25 → 1`), `Sound` (`17 → 1`), `UI` (`16 → 1`), `Category/Accessibility` (`14 + README.md → index.ts`), and 10 architectural modules (`Arenas`, `Building_Blocks`, `Ceiling`, `Doors`, `Elevators`, `Flooring`, `Obstacles`, `Ramps_and_Stairways`, `Walls_and_Barriers`, `Windows`, `9 → 1` each) using exact DFS topological AST merging (`-952` files).
  - Relocated and preserved all **24 native polyglot kernels** (`.c`, `.h`, `.cpp`, `.hpp`, `.cs`, `.py`, `.rs`) directly at their subsystem folder roots, collapsed Registry's 7 cross-subsystem imports cleanly to `../Input`, `../Sound`, and `../Visuals`, and updated `Subsystems.ts` (`./Sound/Master_Volume_Control` → `./Sound`).
  - Preserved substantive modular subsystems (`Safety/`, `Fun/`, `Engine/`, `YouTube/`, `Smart_Arenas/`, `Smart_Levels/`, `UsageTelemetry.ts`) and all `Integrity_Web.ts` bindings untouched.
- **Metrics & Boot Sentinel (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `4,787` to **3,835** (`-952` files) and total repository files from `4,874` to **3,922** (**-66.1%** cumulative reduction from `11,557`).
  - Recalibrated `MIN_EXPECTED_SRC_FILES = 3500`, added `FLATTENED_GEMINI_SUBSYSTEMS`, `isSupersededFlattenedGeminiPath()`, and updated Gemini critical paths (`Visuals/index.tsx`, `World/index.tsx`, `Registry/index.tsx`, `Category/Accessibility/index.ts`) in `scripts/server-sentinel.js`.

---

## 81. Lossless Folder-Retained AST Flattening of All 5 Simulated Mines, Cave Arenas & Registry Mirrors (`v0.1.3`)
- **Real & Simulated Mine Arenas (`src/Arena/{Simulated_,}*_Mine/` & Registry)**:
  - Verified all 5 real mines (`Diamond_Mine`, `Emerald_Mine`, `Gold_Mine`, `Salt_Mine`, `Silver_Mine`) were already flat `index.tsx` + native kernel folders.
  - Folded `Description/index.ts` into folder-retained `index.tsx` across all 5 Simulated Mines (`Simulated_Diamond_Mine`, `Simulated_Emerald_Mine`, `Simulated_Gold_Mine`, `Simulated_Salt_Mine`, `Simulated_Silver_Mine`, preserving `HologramGridSync.wat`) and all 5 matching Registry mirrors (`-10` files).
- **Cave Arena, Sub-Arenas & Registry (`src/Arena/Cave/` & `src/System/Registry/Arena/Cave/`)**:
  - Folded `Cave/Animations/`, `Cave/Description/`, and `Cave/Sounds/` (`10` files) into `src/Arena/Cave/index.tsx` (preserving `CaveEchoHelmholtz.hpp`), flattened `Rainbow_Tile_Cave/` (`18 → 1`) and `Rasta-Cave/` (`18 → 1`) into folder-retained `index.tsx` modules, flattened `src/System/Registry/Arena/Cave/index.tsx` (`-45` files total), rewrote 6 deep imports in `src/System/Registry/Description/Arenas/index.ts`, and left `Quarry/` untouched for later.
- **Metrics & Boot Sentinel (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `3,835` to **3,780** (`-55` files) and total repository files from `3,922` to **3,867** (**-66.5%** cumulative reduction from `11,557`).
  - Added `FLATTENED_SIMULATED_MINES`, `FLATTENED_CAVE_SUB_ARENAS`, `FLATTENED_CAVE_HELPERS`, `isSupersededFlattenedMineCavePath()`, and Cave/Simulated Mine critical paths to `scripts/server-sentinel.js`.

---

## 82. Lossless Folder-Retained AST Flattening of Play Area Themes & Sub-Themes (`v0.1.3`)
- **Folder-Retained Themes & Sub-Themes (`src/System/UI/Play_Area/Theme/`)**:
  - Folded `General/index.tsx` into each folder-retained `index.tsx` across all 6 core themes (`Dark`, `Forest`, `Garden`, `Light`, `Quilted`, `Storybook`) plus `Immersion/` and both sub-theme folders `Immersion/Low/` and `Immersion/Ultra/` (`-9` files / `-9` nested `General/` dirs).
  - Folded root `Theme/General/index.tsx` and `Theme/Animations/` (`ThemeAnimationsGeneral`, `THEME_ANIMATION_CLASSES`) into `src/System/UI/Play_Area/Theme/index.tsx` (`-3` files / `-3` dirs) with scientifically sorted alphabetical theme exports (`./Dark`, `./Forest`, `./Garden`, `./Immersion`, `./Light`, `./Quilted`, `./Storybook`), consolidating `Play_Area/Theme/` from `22` files into `10` flat folder-retained `index.tsx` files.
- **Metrics & Boot Sentinel (`scripts/server-sentinel.js`)**:
  - Reduced functional `src/` count from `3,780` to **3,768** (`-12` files) and total repository files from `3,867` to **3,855** (**-66.6%** cumulative reduction from `11,557`).
  - Added `FLATTENED_PLAY_AREA_THEMES`, `isSupersededFlattenedPlayAreaThemePath()`, and `Play_Area/Theme` critical paths to `scripts/server-sentinel.js`.













---

## 83. Multi-Platform Offline Distro Architecture, Native FreeDOS Core, Individualized GitHub Workflows & 8-Test Suite (`v0.1.3`)

- **Controlled Reverse-Osmosis Offline Mode (`src/System/Utilities/offlineDistro.ts`)**:
  - Activates automatically when `VITE_OFFLINE_DISTRO=true` or opened over `file://`, leaving the online web build 100% unchanged.
  - Bypasses interstitial ads (`src/App.tsx`), omits external `<nav>`, search form, GitHub link, and footer links on `Landing_Page/index.tsx`, short-circuits remote updater pings (`Updater/{Ping,Handshake}`), fixes relative `./Assets/Web_Assembly/index.wasm` and `./vite.svg`, and keeps optional `"Insert AI"` functional via direct HTTPS REST fallback (`ProxyClient.ts`, `Gemini/General/index.tsx`, `ExternalAIModal`) whenever connected to the internet.
- **Offline Play Area & Accessibility Parity (`Play_Area/index.tsx`, `Menu_Bar/`, `DOM/index.tsx`)**:
  - No game-name `<header>` banner; full-screen canvas layout; `StatusFeed` and Feed toggle omitted; **Visual HUD ON by default**; **Menu Bar hidden by default** and toggled strictly via **`Alt+Shift+F`** with far-left Return to Landing Page on every theme.
  - Preserves pure-graphics `"Take Screenshot"` and adds **`"Take Screenshot with Visual HUD Info"`** (`DOMEngine.takeScreenshotWithVisualHUD`) with immediate offscreen canvas memory release.
  - Preserves `Shift-Z-Z` internal TTS toggle and `Ctrl` speech-stop while keeping `Insert+S` 100% untouched for Orca; adds `Ctrl+W` clean desktop/DOS exit.
- **Classic `file://`-Safe Bundler, FreeDOS C Core & 8-Test Verification Suite**:
  - `vite.offline.config.ts` emits a zero-CORS classic deferred IIFE bundle (`dist-offline/`) with zero root-absolute URLs.
  - `scripts/export-dos-data.ts` exports canonical Riders, Opossums, and Arenas to `dos/src/ora_data.h` consumed by `dos/src/ora_main.c` (`ORA.EXE` / `Opossum_Ride_Adventure.exe` / 16-bit floppy target).
  - `scripts/verify-offline-8-tests.ts` enforces all 8 scientific tests (offline bundle syntax & zero-`file://`-CORS, Play Area `Alt+Shift+F`/HUD/no-feed, dual screenshots, Orca/`Shift-Z-Z` separation, 7-pass RAM/CPU anti-spike soak + strictly zero-Snap policy, FreeDOS/EverDrive/`Ctrl+W`, online `"Insert AI"` fallback, and 8th-test Copyleft Enforcement across all DRM-Free media).
- **Individualized `Stable`-Branch GitHub Actions Workflows (`.github/workflows/distro-*.yml`)**:
  - `distro-offline-web.yml`, `distro-linux-appimage-deb.yml` (`x86_64` + Raspberry Pi `arm64`, strictly zero Snap), `distro-debian-and-mint-iso.yml` (Debian Live & Linux Mint MATE/LMDE ISOs), `distro-freedos-iso.yml` (DJGPP `ORA.EXE` + LFN + 1.44 MB floppy + ISO), and `distro-everdrive.yml` (leaving cPanel `build-and-deploy.yml` and `typecheck-and-build.yml` intact).
  - Resynchronized root `package-lock.json` to `0.1.3` (`10` deps / `11` devDeps), removed brittle `cache: 'npm'` and bare `npm ci` across all 7 workflows (using lockfile-safe `npm ci || npm install`), switched Linux `arm64` `.deb`/`.AppImage` builds to `ubuntu-latest` with official `AppImage/type2-runtime` (`runtime-x86_64` & `runtime-aarch64`), fixed Ubuntu Noble ISO/DJGPP apt dependencies (`bzip2`, `zip`, `file`, `make`, `desktop-file-utils`, `squashfs-tools`, `xorriso`), added symlink-safe DJGPP auto-discovery + El Torito 1.44 MB boot embedding, and verified all 41 embedded shell blocks with `bash -n`.

---

## 84. English RP Female TTS, Priority Welcome Delivery, DOM Canvas Focus Retention, Full-Window Balanced Layout, Chrome OS Distro & Option A Canonical Names (`v0.1.3`)

- **Built-In Screen Reader & Welcome Message Reliability (`src/System/Sound/TTS/WebSpeechEngine.ts`, `TTSGeneral`)**:
  - Added deterministic `selectPreferredEnglishRPFemaleVoice()` scoring English RP (`en-GB`) Female voices first, async `voiceschanged` preloading/readiness, sentence chunking (`splitSpeechIntoChunks`) + GC-safe `activeUtteranceRefs` for Linux `speech-dispatcher`, `speechSynthesis.resume()`, and `{ priority: true }` Welcome delivery so Level 0 Welcome narration is never skipped on `.deb`/`.AppImage`/Chrome OS startup.
- **DOM Canvas Focus & `Alt+Shift+F` Retention (`Play_Area/index.tsx`, `Crafted/index.tsx`, `Immersion/Low/index.tsx`)**:
  - Positioned native screen-reader focus directly onto `#Game_Canvas` (`tabIndex={0}`, `role="application"`, `focusGameCanvas`), stopped duplicate `Alt+Shift+F` focus theft in offline `CraftedMenuBar`/`ImmersionLowMenuBar`, retained last focused menu control when opening, and restored focus deterministically onto `<canvas>` on close/`Escape`.
- **Full-Window Balanced Offline Play Area (`Play_Area/index.tsx`, `HUD/index.tsx`, `vite.offline.config.ts`)**:
  - Full-width compact HUD positioned at the very top when the menu bar is hidden (including Storybook theme in offline mode), seamless edge-to-edge full-width canvas (`flex-1 min-h-0`), zero extra wording below canvas, inline `<head>` offline bootstrap flags for `file://` & Chrome OS PWA parity, and `--autoplay-policy=no-user-gesture-required --lang=en-GB --window-size=1920,1080 --start-maximized` in all Linux launchers.
- **Chrome OS Distro & Option A Canonical Naming (`.github/workflows/distro-chromeos.yml` & `distro-*.yml`)**:
  - Added dedicated Chrome OS Offline + Installable PWA workflow (`Opossum_Ride_Adventure_ChromeOS.zip` with `manifest.webmanifest`, `192×192`/`512×512`/maskable PNG icons, and offline precaching `sw.js`) and standardized Option A canonical filenames across all 6 distro workflows (`Opossum_Ride_Adventure.zip`, `Opossum_Ride_Adventure_ChromeOS.zip`, `Opossum_Ride_Adventure_{amd64,arm64}.deb`, `Opossum_Ride_Adventure_{x86_64,arm64}.AppImage`, `Opossum_Ride_Adventure_Debian_Live.iso`, `Opossum_Ride_Adventure_Linux_Mint_MATE.iso`, `Opossum_Ride_Adventure_FreeDOS.{iso,zip}`, `Opossum_Ride_Adventure_FreeDOS_1440K.img`, `Opossum_Ride_Adventure_EverDrive.zip`).

---

## 85. Deprecated Chromium Flag Removal, Browser/Distro TTS Policy, Linux Live ISO English RP Fix & Zero-Noise Offline Viewport (`v0.1.3`)

- **Deprecated Flag Removal (`.github/workflows/distro-{offline-web,linux-appimage-deb,debian-and-mint-iso}.yml`)**:
  - Removed `--enable-speech-dispatcher` from all Linux Chromium launchers (`PLAY_LINUX.sh`, `/usr/bin/opossum-ride-adventure`, `AppDir/AppRun`, `autorun.sh`) so Chromium never displays the yellow unsupported command-line flag banner or steals initial canvas focus; added `espeak-ng, speech-dispatcher-espeak-ng` to `.deb` `Recommends`.
- **Browser & Distro-Aware Default TTS (`src/System/Sound/TTS/WebSpeechEngine.ts`)**:
  - `shouldPrioritizeEnglishRP()` strictly prioritizes English RP (`en-GB` / `en-gb-x-rp`) Female voices for Firefox, Firefox Developer Edition, Linux AppImage, Linux `.deb`, and Linux Live ISOs, while preserving Google Chrome (Linux) and Chrome OS's native default female voice when no UK RP female voice is installed.
- **Special Linux Live ISO English RP Speech Fix (`distro-debian-and-mint-iso.yml`)**:
  - Provisioned `speech-dispatcher-espeak-ng`, `espeak-ng-data`, and `firefox-esr` in `live-config/packages.list.chroot` alongside executable `live-config/hooks/0100-opossum-english-rp-speech.hook.chroot` configuring `DefaultLanguage "en-gb-x-rp"`, `DefaultVoiceType "FEMALE1"`, `DefaultModule espeak-ng`, and `AudioOutputMethod "pulse"` in `/etc/speech-dispatcher/speechd.conf`.
- **Zero-Noise Ultra-Scientific Offline Full-Viewport UI (`Play_Area/index.tsx`, `HUD/index.tsx`, `HUD/Visual/index.tsx`, `Theme/Storybook/index.tsx`)**:
  - Compact `tabular-nums` top HUD bar at the very top, non-pulsing `pointer-events-none` Visual HUD overlays, borderless full-width edge-to-edge `#Game_Canvas_Container`, full-viewport offline `ThemeStorybook`, and zero redundant wording below `<canvas>`.

---

## 86. Native Compiled C/C++17 Linux Host Executable for `.deb`, `.AppImage`, Live ISOs & Offline ZIP (`v0.1.3`)

- **Native C/C++17 Core (`linux/src/ora_linux_launcher.cpp`, `ora_hardware_guard.h`, `ora_speech_bridge.h`, `linux/Makefile`, `linux/AGENTS.md`)**:
  - Directly links `public/Assets/C/index.c` (64-bit RK4 suspension, AABB collision, DSP vocal chatter sweep, formant Q-factor, A* heuristic & AI tactic decision) and `dos/src/ora_data.h` (`8` riders, `24` opossums, `107` arenas) into a portable ELF binary with `-static-libstdc++ -static-libgcc` for both `x86_64` and Raspberry Pi `arm64`.
  - Reads `/proc/meminfo` & CPU core count to compute a strict anti-spike V8 heap ceiling (`[256, 512]` MB, capped at 25% available RAM), dynamically loads `libspeechd.so.2` via `dlopen()` to prime `en-gb-x-rp` `FEMALE1` on `espeak-ng`, validates `LICENSE` + offline payload files before launch, runs `--verify` 64-bit C self-tests in CI, and uses safe POSIX `fork()`/`execvp()`/`waitpid()` with zero `system()` calls and zero deprecated Chromium flags.
- **Distro Integration (`.github/workflows/distro-{linux-appimage-deb,debian-and-mint-iso,offline-web}.yml`)**:
  - Replaces bash launchers with the compiled native ELF binary as `/usr/bin/opossum-ride-adventure` (`.deb`, `amd64` + `arm64`), `AppDir/AppRun` (`.AppImage`, `x86_64` + `arm64`), and `bin/opossum-ride-adventure` inside Debian Live, Linux Mint MATE/LMDE Live ISOs, and `Opossum_Ride_Adventure.zip`.

---

## 87. Version Bump to `0.1.3.1` & Clean Registry-Resolved `package-lock.json` (`v0.1.3.1`)

- **Canonical Release Version (`0.1.3.1`)**:
  - Synchronized `0.1.3.1` across `VERSION.txt`, `public/VERSION.txt`, `package.json`, `package-lock.json`, `VersionRegistry`, `AppRegistry`, `public/Assets/JS/System/Registry/index.js`, `dos/src/ora_main.c`, `linux/src/ora_linux_launcher.cpp`, `sync-build-assets.js`, and all 6 distro workflows.
- **Stale Lockfile Root-Cause Fix (`package-lock.json`)**:
  - Previous lockfile was missing `resolved` URLs and SHA-512 `integrity` hashes on 262 packages; regenerated `package-lock.json` cleanly against `registry.npmjs.org` (`0` missing `resolved`/`integrity` entries across all non-bundled packages, `npm ci --dry-run` passing cleanly).

---

## 88. GitHub Actions Dependency Lockfile (`.github/workflows/actions.lock`, `v0.1.3.1`)

- **Official `gh-actions-lock` (`v0.0.3` Schema) Lockfile (`.github/workflows/actions.lock`)**:
  - Covers all 8 workflows under `.github/workflows/` and pins all 4 direct actions (`actions/checkout@v4`, `actions/setup-node@v4`, `actions/upload-artifact@v4`, `stefanzweifel/git-auto-commit-action@v5`) to verified `sha1-` commit SHAs, `owner_id`, and `repo_id` (zero transitive dependencies).
  - Validated directly with official `github/gh-actions-lock v0.5.1 --verify-local` (`All 8 workflows have complete lockfile coverage`) and guarded in `scripts/verify-offline-8-tests.ts`.

---

## 89. GNU Make ARM64 Cross-Compiler Fix & Node.js 24 Actions Upgrade (`v0.1.3.1`)

- **ARM64 Cross-Compilation Fix (`linux/Makefile`)**:
  - Replaced `CC ?=` / `CXX ?=` (shadowed by GNU Make's implicit built-in `CC=cc` / `CXX=g++` defaults) with explicit `ORA_CC :=` / `ORA_CXX :=`, guaranteeing `ARCH=arm64` invokes `aarch64-linux-gnu-gcc` and `aarch64-linux-gnu-g++` cleanly.
- **Node.js 24 Native Actions & Synced Lockfile (`.github/workflows/*.yml`, `actions.lock`)**:
  - Upgraded all 8 workflows to `actions/checkout@v7.0.1`, `actions/setup-node@v7.2.0` (`package-manager-cache: false`), `actions/upload-artifact@v7.0.2`, and `stefanzweifel/git-auto-commit-action@v7.3.1`, resynchronized `.github/workflows/actions.lock`, and verified zero warnings with `gh-actions-lock v0.5.1 --verify-local`.

---

## 90. Chrome OS Single-Channel Anti-Overlap TTS & Official Play Area Canvas Label (`v0.1.3.1`)

- **Official `#Game_Canvas` `aria-label` Invariant (`src/System/UI/Play_Area/index.tsx`)**:
  - Restored `#Game_Canvas` strictly to `aria-label="Opossum Ride Adventure Play Area"` and removed `aria-roledescription="interactive game canvas"` across ALL offline distros and the online web server version (mobile/tablet portrait canvases retain their existing `"Opossum Ride Adventure Game View"` / `"Opossum Ride Adventure Sky View"` labels).
- **Chrome OS Anti-Overlap TTS (`src/System/Sound/TTS/WebSpeechEngine.ts`, `src/System/Sound/TTS/index.tsx`)**:
  - Added `isChromeOSRuntime()` (`CrOS` UA or `chromeos` target) so Chrome OS speaks cleanly on its unmodified native default single-channel system voice (no forced `en-GB` language/voice switching, no pitch override, no 210-char chunking) whether ChromeVox is ON or OFF.
  - Added strict single-settlement (`settled`) guards on `utterance.onend`/`utterance.onerror`, stopped advancing on `"interrupted"`/`"canceled"` errors, and ensured interrupting `speakWords()` flushes `window.speechSynthesis.cancel()` reliably even when Chrome OS's async `speaking`/`pending` flags lag, while keeping English RP (`en-GB`) Female strictly scoped to Firefox, Firefox Developer Edition, Linux `.AppImage`, Linux `.deb`, and Linux Live ISOs.
  - Locked both invariants in `scripts/verify-offline-8-tests.ts`.

---

## 91. Neutral Speech Pitch/Rate, Female 3/2/4 Variant Matching & Linux/ISO `FEMALE3` Default (`v0.1.3.1`)

- **Zero Hardcoded Pitch/Rate Shifts (`WebSpeechEngine.ts`, `TTS/General/index.tsx`)**:
  - Replaced all arbitrary pitch (`1.02`, `1.05`, `1.14`) and rate (`1.04`) lifts with `NEUTRAL_SPEECH_PITCH = 1.0`, `NEUTRAL_SPEECH_RATE = 1.0`, and `NEUTRAL_SPEECH_VOLUME = 1.0` across Firefox, Google Chrome, Chrome OS, and all offline distros.
- **Data-Driven Female Voice Variant Matcher (`FEMALE_VOICE_VARIANT_TIERS`, `matchFemaleVoiceVariant`)**:
  - Fixed the `\bfemale\b` word-boundary failure on unspaced speech-dispatcher/espeak-ng voice names (`+Female3`, `Female2`, `Female4`, `+f3`/`+f2`/`+f4`) and established ordered variant preference: **`Female 3` → `Female 2` → `Female 4` → `Female 1` → `Female 5` → named female voices**.
- **Linux Distros & Live ISO Disk Images Defaulting to `FEMALE3`**:
  - Updated `linux/src/ora_speech_bridge.h` (`.deb`, `.AppImage`, Live ISOs, Offline HTML) to prime `ORA_SPD_FEMALE3` with ordered fallback (`FEMALE3` → `FEMALE2` → `FEMALE1`) and updated `.github/workflows/distro-debian-and-mint-iso.yml` to set `DefaultVoiceType "FEMALE3"`.

---

## 92. AI-Driven TTS Voice Catalog (`English/`, `Firefox/Variants/`, `Chrome/`, `AIVoiceDirector/`) & Female 5 Priority (`v0.1.3.1`)

- **Structured English Language Catalog (`src/System/AI/In-Game/Category/TTS/English/index.tsx`)**:
  - Catalogs **English RP** (`en-gb-x-rp`) and **English UK** (`en-gb`/`en-uk`) as primary tier alongside international English variants (**US, Australia, Canada, New Zealand, Ireland, India, South Africa, Singapore, Philippines, Caribbean, Generic English**).
  - Explicitly classifies and blocks regional sub-dialect language shifts (**English West Midlands / `wmids` / `English WM` / `en-gb-x-gbcwmd`**, Lancaster `en-gb-x-gbclan`, Scotland `en-gb-scotland`) before standard UK matching.
- **Browser-Isolated Voice Variants (`Firefox/Variants/index.tsx`, `Firefox/index.tsx`, `Chrome/index.tsx`)**:
  - Isolates sorted voice variant modules inside `Firefox/Variants/` with **`Female 5`** swapped in as #1 primary (**`Female 5` → `Female 4` → `Female 3` → `Female 2` → `Female 1`**) so Firefox never collides with Chrome or Chrome OS.
- **AI Voice Director & Native Linux Alignment (`AIVoiceDirector/index.tsx`, `WebSpeechEngine.ts`, `linux/src/ora_speech_bridge.h`)**:
  - `InGameAIVoiceDirector` routes browser engines (`chromeos | firefox | chrome | other`), enforces neutral `1.0` pitch/rate, memoizes decisions in $O(1)$, and eliminates hardcoded voice lists from `WebSpeechEngine.ts`.
  - `ora_speech_bridge.h` requests `Female5` / `en-gb-x-rp+f5` → `Female4` via `spd_set_synthesis_voice()` first, keeping valid `ORA_SPD_FEMALE3` / `DefaultVoiceType "FEMALE3"` as the safe `speech-dispatcher` fallback.

---

## 93. Textbook-Grade `.github/` & `.github/workflows/` Standardization Reference (`v0.1.3.1`)

- **Master Control-Plane Manual (`.github/README.md`)**:
  - Documents `.github/` topology, all 7 `CODEOWNERS` protected infrastructure paths, branch-to-pipeline routing (`main`, `development`, `Stable`, `stable-cpanel-deployment`), `actions.lock` (`v0.0.3`) SHA-1 supply-chain pins, and a cross-game adoption checklist for future Fairies Dreams & Fantasy titles.
- **Complete Workflow Engineering Reference (`.github/workflows/README.md`)**:
  - Records exact triggers, runners, matrices, build environments, native toolchains, validation assertions, canonical Option A output artifacts, SHA-256 manifests, and template porting parameters for all 8 YAML workflows plus `actions.lock`.







