# `.github/workflows/` — Complete Workflow Engineering Reference & Standardization Textbook

**Project:** Opossum Ride Adventure (`v0.1.3.1`)  
**License:** GNU General Public License v3.0 or later (`GPL-3.0-or-later`)  
**Total Workflows:** 8 Active YAML Pipelines + 1 Cryptographic Dependency Lockfile (`actions.lock`)  
**Standard Runner:** `ubuntu-latest` with Node.js `22` runtime and Node.js `24`–native GitHub Actions (`@v7.x`)

---

## 1. Master Workflow Index

| # | File | Workflow Name | Triggers & Branches | Permissions | Primary Outputs / Artifacts |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | [`typecheck-and-build.yml`](./typecheck-and-build.yml) | Quality Gate - TypeScript TypeCheck & Build Verification | `push` / `pull_request` on `main`, `Stable`, `development` | Default (`read`) | CI pass/fail status (no uploaded artifact) |
| 2 | [`build-and-deploy.yml`](./build-and-deploy.yml) | Automate Game Build for cPanel | `push` on `Stable`, `stable-cpanel-deployment`; `workflow_dispatch` | `contents: write` | Auto-committed `dist/**` production bundle `[skip ci]` |
| 3 | [`distro-offline-web.yml`](./distro-offline-web.yml) | Distro — Offline HTML/JS/CSS Archive (Zero Ads, Optional Insert AI) | `push` / `pull_request` on `Stable`; `workflow_dispatch` | `contents: read` | `Opossum_Ride_Adventure.zip`, `SHA256SUMS.txt` (`opossum-offline-html-zip`) |
| 4 | [`distro-chromeos.yml`](./distro-chromeos.yml) | Distro — Chrome OS Offline & Installable PWA Edition (Chromebooks / ChromeOS Flex) | `push` / `pull_request` on `Stable`; `workflow_dispatch` | `contents: read` | `Opossum_Ride_Adventure_ChromeOS.zip`, `SHA256SUMS_CHROMEOS.txt` (`opossum-chromeos-offline-pwa`) |
| 5 | [`distro-linux-appimage-deb.yml`](./distro-linux-appimage-deb.yml) | Distro — Linux AppImage & Debian .deb (x86_64 + Raspberry Pi ARM64, Zero Snap) | `push` / `pull_request` on `Stable`; `workflow_dispatch` | `contents: read` | `Opossum_Ride_Adventure_{amd64,arm64}.deb`, `Opossum_Ride_Adventure_{x86_64,arm64}.AppImage`, `SHA256SUMS_{amd64,arm64}.txt` |
| 6 | [`distro-debian-and-mint-iso.yml`](./distro-debian-and-mint-iso.yml) | Distro — Individualized Debian & Linux Mint (MATE / LMDE) Live ISOs | `push` / `pull_request` on `Stable`; `workflow_dispatch` | `contents: read` | `Opossum_Ride_Adventure_Debian_Live.iso`, `Opossum_Ride_Adventure_Linux_Mint_MATE.iso`, `SHA256SUMS_{debian-live,mint-mate-lmde}.txt` |
| 7 | [`distro-freedos-iso.yml`](./distro-freedos-iso.yml) | Distro — Official FreeDOS Live ISO, Floppy & Native EXE (ORA.EXE) | `push` / `pull_request` on `Stable`; `workflow_dispatch` | `contents: read` | `Opossum_Ride_Adventure_FreeDOS.iso`, `Opossum_Ride_Adventure_FreeDOS.zip`, `Opossum_Ride_Adventure_FreeDOS_1440K.img`, `SHA256SUMS_FREEDOS.txt` |
| 8 | [`distro-everdrive.yml`](./distro-everdrive.yml) | Distro — Official EverDrive & Open Homebrew Cartridge Package | `push` / `pull_request` on `Stable`; `workflow_dispatch` | `contents: read` | `Opossum_Ride_Adventure_EverDrive.zip`, `SHA256SUMS_EVERDRIVE.txt` (`opossum-everdrive-cartridge-bundle`) |
| — | [`actions.lock`](./actions.lock) | Machine-Generated GitHub Actions Lockfile (`v0.0.3`) | Verified locally & in Test 4 of `verify-offline-8-tests.ts` | N/A | Immutable `sha1-` pins for all 4 direct actions across all 8 workflows |

---

## 2. Shared Engineering Invariants Across All Workflows

Every workflow in this directory adheres to a strict set of computer science invariants:

1. **Deterministic Dependency Installation:**
   - Uses `actions/setup-node@v7.2.0` with `node-version: 22` and `package-manager-cache: false` (eliminating cache-restore flakiness).
   - Uses lockfile-safe resolution (`if [ -f package-lock.json ]; then npm ci || npm install; else npm install; fi`).
2. **Non-Negotiable Pre-Packaging Quality Gates:**
   - Every workflow executes strict TypeScript type-checking (`npx tsc --noEmit`).
   - All 6 `distro-*.yml` workflows execute `npm run export:dos-data`, `npm run build:offline` (with `VITE_OFFLINE_DISTRO="true"` and distro-specific `VITE_DISTRO_TARGET`), and the full **8-Test Scientific Verification Suite** (`npm run test:offline-8`).
3. **Cryptographic Release Provenance:**
   - Every downloadable artifact is accompanied by a `sha256sum` manifest (`SHA256SUMS*.txt`) uploaded alongside the package with `if-no-files-found: error`.
4. **Static & Runtime Sanity Validation:**
   - Embedded shell scripts are syntax-checked with `bash -n`.
   - Generated JavaScript (`sw.js`) is syntax-checked with `node --check`.
   - Generated JSON (`manifest.webmanifest`, `EVERDRIVE_MANIFEST.json`) is parsed with `JSON.parse`.
   - `.desktop` files are validated with `desktop-file-validate`.
   - Native ELF binaries are checked with `file` for exact target ISA (`x86-64` vs `ARM aarch64`) and self-tested on host (`--verify --payload-dir ./dist-offline`).
5. **Accessibility & Packaging Mandates:**
   - **Zero Snap:** `snapcraft.yaml` and `snap/` are explicitly forbidden and fail CI immediately.
   - **Zero Deprecated Flags:** `--enable-speech-dispatcher` is strictly forbidden across all launchers and workflows.
   - **Option A Canonical Filenames:** Clean, predictable filenames without version churn in the filename (version metadata is tracked inside `VERSION.txt`, `DEBIAN/control`, `APPINFO/OPOSSUM.LSM`, `README_*.txt`, and `EVERDRIVE_MANIFEST.json`).

---

## 3. Detailed Workflow Specifications

### 3.1 `typecheck-and-build.yml` — Continuous Quality Gate
- **Purpose:** Fast regression shield ensuring TypeScript soundness and deterministic web bundle layout on every push and pull request.
- **Triggers:** `push` and `pull_request` on `main`, `Stable`, and `development`.
- **Job:** `quality-gate` on `ubuntu-latest`.
- **Pipeline Steps:**
  1. `actions/checkout@v7.0.1` → `actions/setup-node@v7.2.0` (Node 22).
  2. Lockfile-safe `npm ci || npm install`.
  3. `npx tsc --noEmit` (zero TypeScript errors allowed).
  4. `npm run build` (`vite build && node sync-build-assets.js`).
  5. **Deterministic Layout Assertion:** Verifies all 7 canonical files exist (`dist/index.html`, `dist/Assets/JS/{index,vendor,registry}.js`, `dist/Assets/CSS/{index,style}.css`, `dist/Assets/Images/Opossum_Ride_Illustration.png`) and asserts zero stray `.js/.css/.png/.jpg/.jpeg/.webp/.svg` files exist directly at `dist/Assets/` root.

---

### 3.2 `build-and-deploy.yml` — Automated cPanel Production Deployment
- **Purpose:** Compiles the online production bundle and commits verified `dist/**` output back to production hosting branches for zero-downtime cPanel pull deployment.
- **Triggers:** `push` on `Stable`, `stable-cpanel-deployment`, and `workflow_dispatch`.
- **Permissions:** `contents: write` (strictly scoped to commit `dist/**` via `GITHUB_TOKEN`).
- **Pipeline Steps:**
  1. Checkout with `${{ secrets.GITHUB_TOKEN }}`, Node 22 setup, lockfile-safe dependency install.
  2. `npx tsc --noEmit` → `npm run build` → identical deterministic `dist/Assets` layout check.
  3. `stefanzweifel/git-auto-commit-action@v7.3.1` commits `file_pattern: "dist/**"` to `${{ github.ref_name }}` with `[skip ci]` to prevent recursive workflow loops.

---

### 3.3 `distro-offline-web.yml` — Offline HTML/JS/CSS Archive
- **Purpose:** Produces the universal DRM-free, zero-ad, `file://`-safe archive that runs directly out of the box in desktop browsers and includes the compiled native `x86_64` Linux host launcher.
- **Triggers:** `push` / `pull_request` on `Stable`, `workflow_dispatch`.
- **Build Environment:** `VITE_OFFLINE_DISTRO="true"`, `VITE_DISTRO_TARGET="offline-html"`.
- **APT Packages Installed:** `zip`, `gcc`, `g++`, `make`, `file`.
- **Native Host Build:** Compiles `linux/build/opossum-ride-adventure-x86_64` via `make -C linux ARCH=x86_64 all` and executes `--verify --payload-dir ./dist-offline`.
- **Staged Archive Structure (`Opossum_Ride_Adventure.zip`):**
  - `Opossum_Ride_Adventure/index.html` + classic deferred offline JS/CSS/Images + `LICENSE`
  - `Opossum_Ride_Adventure/bin/opossum-ride-adventure` (compiled `x86_64` ELF binary)
  - `Opossum_Ride_Adventure/PLAY_LINUX.sh` (validated with `bash -n`; delegates to native ELF binary on `x86_64`, falls back to Chromium/Firefox without deprecated flags)
  - `Opossum_Ride_Adventure/README_OFFLINE.txt`
- **Uploaded Artifact:** `opossum-offline-html-zip` (`Opossum_Ride_Adventure.zip` + `SHA256SUMS.txt`).

---

### 3.4 `distro-chromeos.yml` — Chrome OS Offline & Installable PWA Edition
- **Purpose:** Produces a dedicated Chromebook / ChromeOS Flex distribution that works both directly from Chrome OS Files (`file://`) and as an installable full-screen offline PWA pinned to the Chrome OS Shelf.
- **Triggers:** `push` / `pull_request` on `Stable`, `workflow_dispatch`.
- **Build Environment:** `VITE_OFFLINE_DISTRO="true"`, `VITE_DISTRO_TARGET="chromeos"`.
- **APT Packages Installed:** `zip`, `python3-pil`.
- **PWA Asset Generation Pipeline:**
  1. Uses Python Pillow (`Image.Resampling.LANCZOS`) to center-crop `Opossum_Ride_Illustration.png` into `icons/icon-192.png`, `icons/icon-512.png`, and `icons/icon-maskable-512.png` (15% safe-zone matte-black padding).
  2. Writes & validates `manifest.webmanifest` (`display: "fullscreen"`, `display_override: ["fullscreen", "standalone"]`, `short_name: "OpossumRide"` ≤ 12 chars).
  3. Dynamically enumerates every local file in the bundle to generate an offline-first Service Worker (`sw.js`) and syntax-checks it with `node --check`.
  4. Injects `<link rel="manifest">` and a protocol-guarded Service Worker registrar (`https:`, `localhost`, `127.0.0.1` only — zero console errors under `file://`).
  5. Bundles `README_CHROMEOS.txt` covering Files offline launch, Shelf PWA install, and Crostini `.deb` option.
- **Uploaded Artifact:** `opossum-chromeos-offline-pwa` (`Opossum_Ride_Adventure_ChromeOS.zip` + `SHA256SUMS_CHROMEOS.txt`).

---

### 3.5 `distro-linux-appimage-deb.yml` — Linux `.deb` & `.AppImage` (`x86_64` + Raspberry Pi `arm64`)
- **Purpose:** Produces native Linux system packages (`.deb`) and portable cross-distro executables (`.AppImage`) for both Intel/AMD PCs and Raspberry Pi / ARM64 Chromebooks while strictly prohibiting Snap.
- **Triggers:** `push` / `pull_request` on `Stable`, `workflow_dispatch`.
- **Build Environment:** `VITE_OFFLINE_DISTRO="true"`, `VITE_DISTRO_TARGET="linux-appimage"`.
- **Build Matrix (`fail-fast: false`):**

| Matrix Target | `deb_arch` | `appimage_arch` | Canonical Filenames | Native Compiler (`linux/Makefile`) |
| :--- | :---: | :---: | :--- | :--- |
| x86_64 (AMD/Intel PC, Mint MATE, Crostini) | `amd64` | `x86_64` | `Opossum_Ride_Adventure_amd64.deb`, `Opossum_Ride_Adventure_x86_64.AppImage` | `gcc` / `g++` (`ORA_CC` / `ORA_CXX`) |
| ARM64 (Raspberry Pi 3/4/5/400/500 & ARM Chromebooks) | `arm64` | `aarch64` | `Opossum_Ride_Adventure_arm64.deb`, `Opossum_Ride_Adventure_arm64.AppImage` | `aarch64-linux-gnu-gcc` / `aarch64-linux-gnu-g++` |

- **Key Steps:**
  1. **Zero-Snap Enforcement:** Fails immediately if `snapcraft.yaml` or `snap/` exists.
  2. **Native C/C++17 Host Build:** Compiles `linux/src/ora_linux_launcher.cpp` + `public/Assets/C/index.c` + `dos/src/ora_data.h` with static libstdc++/libgcc; verifies target ISA via `file` (`ARM aarch64` vs `x86-64`) and executes host `--verify` on `x86_64`.
  3. **`.deb` Packaging:** Stages `/opt/opossum-ride-adventure`, `/usr/bin/opossum-ride-adventure` (native ELF), `.desktop` entry (validated via `desktop-file-validate`), 256×256 hicolor icon, `GPL-3.0-or-later` copyright file, and `DEBIAN/control` (`Depends: libc6, speech-dispatcher`, `Recommends: chromium | chromium-browser | firefox | firefox-esr, orca, pipewire | pulseaudio, espeak-ng, speech-dispatcher-espeak-ng`); builds via `dpkg-deb --build --root-owner-group`.
  4. **`.AppImage` Packaging:** Installs native ELF directly as `AppDir/AppRun` and `AppDir/usr/bin/opossum-ride-adventure`, fetches official `AppImage/appimagetool` + architecture-matched `AppImage/type2-runtime` (`runtime-x86_64` / `runtime-aarch64`), and builds with `--appimage-extract-and-run --runtime-file`.
- **Uploaded Artifacts:** `opossum-linux-amd64-deb-appimage` and `opossum-linux-arm64-deb-appimage` (each with `SHA256SUMS_${deb_arch}.txt`).

---

### 3.6 `distro-debian-and-mint-iso.yml` — Debian Live & Linux Mint MATE/LMDE Live ISOs
- **Purpose:** Produces two individualized optical/USB ISO-9660 Live disc images ready for CD/DVD/BD burning or USB flashing with native C/C++ host launching, Orca/PipeWire parity, and pre-configured English RP `FEMALE3` speech-dispatcher hooks.
- **Triggers:** `push` / `pull_request` on `Stable`, `workflow_dispatch`.
- **Build Matrix (`fail-fast: false`):**

| `edition_id` | `distro_target` | Volume ID | Canonical ISO Filename |
| :--- | :--- | :--- | :--- |
| `debian-live` | `linux-debian-iso` | `ORA_DEBIAN_LIVE` | `Opossum_Ride_Adventure_Debian_Live.iso` |
| `mint-mate-lmde` | `linux-mint-mate-iso` | `ORA_MINT_MATE` | `Opossum_Ride_Adventure_Linux_Mint_MATE.iso` |

- **APT Packages Installed:** `xorriso`, `isolinux`, `syslinux-common`, `squashfs-tools`, `dosfstools`, `mtools`, `desktop-file-utils`, `gcc`, `g++`, `make`, `file`.
- **Disc Contents & Chroot Configuration:**
  - `Opossum_Ride_Adventure/` payload + `bin/opossum-ride-adventure` (compiled `x86_64` ELF)
  - `autorun.sh` (validated with `bash -n`) & `Opossum_Ride_Adventure.desktop`
  - `live-config/autostart/opossum-live-session.desktop`
  - `live-config/packages.list.chroot` (`mate-desktop-environment-core`, `orca`, `speech-dispatcher`, `speech-dispatcher-espeak-ng`, `espeak-ng`, `espeak-ng-data`, `pipewire`, `pipewire-pulse`, `wireplumber`, `chromium`, `firefox-esr`, `alsa-utils`)
  - `live-config/hooks/0100-opossum-english-rp-speech.hook.chroot` (validated with `bash -n`; configures `/etc/speech-dispatcher/speechd.conf` with `DefaultLanguage "en-gb-x-rp"`, `DefaultVoiceType "FEMALE3"`, `DefaultModule espeak-ng`, `AudioOutputMethod "pulse"`)
- **ISO Generation & Inspection:** `xorriso -as mkisofs -iso-level 3 -full-iso9660-filenames -volid ... -rock -joliet`, verified via `xorriso -indev ... -find / -maxdepth 3`.
- **Uploaded Artifacts:** `opossum-iso-debian-live` and `opossum-iso-mint-mate-lmde` (each with `SHA256SUMS_${edition_id}.txt`).

---

### 3.7 `distro-freedos-iso.yml` — Official FreeDOS Live ISO, 1.44 MB Floppy & `ORA.EXE`
- **Purpose:** Cross-compiles the authentic native C FreeDOS core (`dos/src/ora_main.c` + `dos/src/ora_data.h`) into 32-bit DPMI DOS executables and packages them across all three classic DOS distribution formats (bootable El Torito ISO, 1.44 MB FAT12 floppy image, and FDNPKG-compatible ZIP).
- **Triggers:** `push` / `pull_request` on `Stable`, `workflow_dispatch`.
- **Build Environment:** `VITE_OFFLINE_DISTRO="true"`, `VITE_DISTRO_TARGET="freedos"`.
- **Toolchains:**
  - Host C self-test: `make -C dos host-test`.
  - Cross-compiler: `andrewwutw/build-djgpp` `v3.4` (`djgpp-linux64-gcc1220.tar.bz2`), auto-discovering `*msdosdjgpp-gcc` symlinks/binaries in `/opt/djgpp/bin` and invoking `make -C dos djgpp CC_DJGPP=...`.
- **Generated Artifacts:**
  1. `Opossum_Ride_Adventure_FreeDOS_1440K.img` — 1.44 MB 3.5" FAT12 floppy image (`mkfs.fat -C -F 12 ... 1440`) containing `OPOSSUM/ORA.EXE`, `FDAUTO.BAT`, and `LICENSE.TXT` (inspected with `mdir`).
  2. `Opossum_Ride_Adventure_FreeDOS.zip` — FDNPKG-compatible archive (`OPOSSUM/`, `APPINFO/OPOSSUM.LSM`, `FDAUTO.BAT`).
  3. `Opossum_Ride_Adventure_FreeDOS.iso` — ISO-9660 (`ORA_FREEDOS`, Joliet + Rock Ridge) embedding `BOOT/ORA1440.IMG` as an El Torito floppy-emulation boot image (`-b BOOT/ORA1440.IMG -c BOOT/BOOT.CAT`).
  4. `SHA256SUMS_FREEDOS.txt`.
- **Uploaded Artifact:** `opossum-freedos-iso-floppy-exe`.

---

### 3.8 `distro-everdrive.yml` — Official EverDrive & Open Homebrew Cartridge Bundle
- **Purpose:** Packages the shared ISO C core (`ora_main.c`, `ora_data.h`, `Makefile`), offline web payload, `GPL-3.0-or-later` license, and validated hardware manifest for DRM-free flash cartridges (Krikzz EverDrive 64, Mega EverDrive, FXPak Pro / SD2SNES, EverDrive N8 / Pro, and custom x86 CF/SD-to-IDE open flash cartridges).
- **Triggers:** `push` / `pull_request` on `Stable`, `workflow_dispatch`.
- **Build Environment:** `VITE_OFFLINE_DISTRO="true"`, `VITE_DISTRO_TARGET="everdrive"`.
- **Verification:** Runs `npm run test:offline-8` (including the 8th Test Sovereign Copyleft Compliance suite across all DRM-free media), `make -C dos host-test`, and `JSON.parse` validation on `EVERDRIVE_MANIFEST.json`.
- **Uploaded Artifact:** `opossum-everdrive-cartridge-bundle` (`Opossum_Ride_Adventure_EverDrive.zip` + `SHA256SUMS_EVERDRIVE.txt`).

---

## 4. `actions.lock` Supply-Chain Specification

`actions.lock` is generated by official `gh actions-lock` (`version: 'v0.0.3'`) and maps every `.github/workflows/*.yml` file to its exact direct action dependencies and immutable GitHub repository/commit metadata:

- **Direct Actions Pinned (4 total, 0 transitive):**
  - `actions/checkout@v7.0.1` (`sha1-3d3c42e5aac5ba805825da76410c181273ba90b1`)
  - `actions/setup-node@v7.2.0` (`sha1-8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`)
  - `actions/upload-artifact@v7.0.2` (`sha1-cf430e030ddbb5b0abf93d22962f4752f3646cd9`)
  - `stefanzweifel/git-auto-commit-action@v7.3.1` (`sha1-ba8f12b1ba51822476f48735ae8e6308bd9f8be6`)
- **Automated Enforcement:** Both `gh-actions-lock --verify-local` and Test 4 of `scripts/verify-offline-8-tests.ts` verify 100% coverage across all `.yml` workflows.

---

## 5. Template Standardization Matrix for Future Games

When reusing these workflows in another Fairies Dreams & Fantasy title, use this table as your exact customization ledger:

| Parameter | Value in Opossum Ride Adventure | Change in New Game? |
| :--- | :--- | :---: |
| Node.js Runtime & Action Versions | Node `22`, Actions `@v7.x`, `package-manager-cache: false` | Keep identical |
| Release Branch & Triggers | `Stable` (+ `stable-cpanel-deployment` for cPanel) | Keep identical |
| `VITE_OFFLINE_DISTRO` / `VITE_DISTRO_TARGET` | `"true"` / `offline-html`, `chromeos`, `linux-appimage`, `linux-debian-iso`, `linux-mint-mate-iso`, `freedos`, `everdrive` | Keep identical |
| Canonical Artifact Prefix | `Opossum_Ride_Adventure` | Update to new game title |
| Linux Package & Binary Slug | `opossum-ride-adventure` | Update to new game slug |
| FreeDOS 8.3 Binary & ISO Volume IDs | `ORA.EXE`, `ORA_FREEDOS`, `ORA_DEBIAN_LIVE`, `ORA_MINT_MATE` | Update to new game 3-letter prefix |
| Required `dist/Assets` Verification Paths | `dist/Assets/{JS,CSS,Images}/...` | Update illustration filename |
| Zero-Snap & Zero-Deprecated-Flag Guards | Strictly enforced in CI & 8-test suite | Keep identical |
| `actions.lock` Supply-Chain Pinning | 100% coverage of all `.yml` files | Keep identical (re-verify via `gh-actions-lock`) |
