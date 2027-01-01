# `.github/` — CI/CD, Governance & Multi-Platform Distribution Architecture Manual

**Project:** Opossum Ride Adventure (`v0.1.3.1`)  
**Organization / Authorship:** Fairies Dreams & Fantasy  
**License:** GNU General Public License v3.0 or later (`GPL-3.0-or-later`)  
**Purpose:** Authoritative technical record, institutional memory, and reusable standardization template for all GitHub automation, repository governance, supply-chain pinning, and multi-platform DRM-free distribution pipelines.

---

## 1. Executive Overview & Architectural Purpose

The `.github/` directory is the **control plane** of the repository's automated software engineering lifecycle. Every file inside `.github/` serves one of three formal computer science functions:

1. **Governance & Change Control (`CODEOWNERS`):** Protects critical build pipelines, deployment descriptors, and self-healing boot sentinels from accidental or unauthorized modification.
2. **Cryptographic Supply-Chain Verification (`workflows/actions.lock`):** Pins every external GitHub Action referenced across all workflows to immutable `sha1-` commit hashes, repository IDs, and owner IDs.
3. **Deterministic Build, Verification & Multi-Platform Packaging (`workflows/*.yml`):** Enforces strict TypeScript verification (`tsc --noEmit`), deterministic asset layouts (`dist/Assets/{JS,CSS,Images}`), the non-negotiable **8-Test Scientific Verification Suite** (`npm run test:offline-8`), and reproducible packaging across **web, Chrome OS, Linux (`x86_64` & `arm64`), Debian/Mint Live ISOs, FreeDOS, and EverDrive cartridges**.

---

## 2. Directory Topology & Complete File Manifest

```text
.github/
├── README.md                              # This master architecture & governance manual
├── CODEOWNERS                             # Protected build/deployment/sentinel ownership rules
└── workflows/
    ├── README.md                          # Textbook-grade reference for every YAML workflow & actions.lock
    ├── actions.lock                       # Machine-verified GitHub Actions dependency lockfile (schema v0.0.3)
    ├── typecheck-and-build.yml            # CI quality gate (main, Stable, development)
    ├── build-and-deploy.yml               # Automated cPanel production bundle builder (Stable, stable-cpanel-deployment)
    ├── distro-offline-web.yml             # DRM-Free Offline HTML/JS/CSS Archive (Opossum_Ride_Adventure.zip)
    ├── distro-chromeos.yml                # Chrome OS Offline + Installable PWA (Opossum_Ride_Adventure_ChromeOS.zip)
    ├── distro-linux-appimage-deb.yml      # Linux .deb + .AppImage for x86_64 & Raspberry Pi arm64 (Zero Snap)
    ├── distro-debian-and-mint-iso.yml     # Debian Live & Linux Mint MATE/LMDE Live ISOs
    ├── distro-freedos-iso.yml             # Official FreeDOS Live ISO, 1.44 MB Floppy & ORA.EXE
    └── distro-everdrive.yml               # EverDrive & Open Homebrew Flash Cartridge Bundle
```

| Path | Category | Role | Runtime / Format |
| :--- | :--- | :--- | :--- |
| `.github/CODEOWNERS` | Governance | Enforces `@FairiesDreamsFantasy` review on 7 mission-critical paths | GitHub CODEOWNERS |
| `.github/workflows/actions.lock` | Supply Chain | Pins all 4 Node.js 24 GitHub Actions across all 8 workflows | YAML (`v0.0.3` schema) |
| `.github/workflows/typecheck-and-build.yml` | Quality Gate | Strict `tsc --noEmit`, Vite build, deterministic layout check | GitHub Actions (`ubuntu-latest`) |
| `.github/workflows/build-and-deploy.yml` | Online Deploy | Compiles and auto-commits `dist/**` for cPanel hosting | GitHub Actions (`ubuntu-latest`) |
| `.github/workflows/distro-offline-web.yml` | Offline Distro | Classic `file://` bundle + native `x86_64` C/C++ host | ZIP + SHA-256 |
| `.github/workflows/distro-chromeos.yml` | Chrome OS Distro | Offline HTML + PWA (`manifest.webmanifest`, `sw.js`, PNG icons) | ZIP + SHA-256 |
| `.github/workflows/distro-linux-appimage-deb.yml` | Linux Distros | Native C/C++17 ELF host + `.deb` & `.AppImage` (`amd64`/`arm64`) | `.deb` + `.AppImage` + SHA-256 |
| `.github/workflows/distro-debian-and-mint-iso.yml` | Linux Live ISOs | Debian Live & Linux Mint MATE/LMDE Live disc images | ISO-9660 + SHA-256 |
| `.github/workflows/distro-freedos-iso.yml` | DOS Distro | DJGPP 32-bit DPMI `ORA.EXE`, 1.44 MB FAT12 floppy, El Torito ISO | ISO + IMG + ZIP + SHA-256 |
| `.github/workflows/distro-everdrive.yml` | Cartridge Distro | Shared C core + offline bundle + EverDrive hardware manifest | ZIP + SHA-256 |

---

## 3. Governance & Code Ownership (`CODEOWNERS`)

`.github/CODEOWNERS` enforces mandatory code ownership by `@FairiesDreamsFantasy` on **7 critical infrastructure paths** so automated processes or contributors cannot silently alter build topology, deployment routes, or workspace integrity guards:

| Protected Path | Engineering Reason for Protection |
| :--- | :--- |
| `/vite.config.ts` | Guarantees deterministic `dist/Assets/{JS,CSS,Images}` chunking and Tailwind/React plugin mounts. |
| `/sync-build-assets.js` | Synchronizes post-build static assets and version metadata cleanly into `dist/`. |
| `/package.json` | Controls canonical dependencies, scripts, version (`0.1.3.1`), and `GPL-3.0-or-later` license declaration. |
| `/.cpanel.yml` | Governs production cPanel deployment copy rules on hosting servers. |
| `/.github/CODEOWNERS` | Self-protects the ownership policy against unauthorized edits. |
| `/.github/workflows/` | Protects all 8 CI/CD pipelines and `actions.lock` supply-chain pins. |
| `/scripts/server-sentinel.js` | Protects the workspace integrity & partial-hydration recovery sentinel. |

---

## 4. Branch-to-Pipeline Topology

```text
  [main / development]
         │
         └──► typecheck-and-build.yml  (tsc --noEmit + npm run build + layout verification)

  [stable-cpanel-deployment]
         │
         └──► build-and-deploy.yml     (tsc + build + layout check + commit dist/** [skip ci])

  [Stable]  (Production Release & Full Multi-Platform Distribution Branch)
         ├──► typecheck-and-build.yml
         ├──► build-and-deploy.yml
         ├──► distro-offline-web.yml           ──► Opossum_Ride_Adventure.zip
         ├──► distro-chromeos.yml              ──► Opossum_Ride_Adventure_ChromeOS.zip
         ├──► distro-linux-appimage-deb.yml    ──► Opossum_Ride_Adventure_{amd64,arm64}.deb
         │                                     ──► Opossum_Ride_Adventure_{x86_64,arm64}.AppImage
         ├──► distro-debian-and-mint-iso.yml   ──► Opossum_Ride_Adventure_Debian_Live.iso
         │                                     ──► Opossum_Ride_Adventure_Linux_Mint_MATE.iso
         ├──► distro-freedos-iso.yml           ──► Opossum_Ride_Adventure_FreeDOS.{iso,zip}
         │                                     ──► Opossum_Ride_Adventure_FreeDOS_1440K.img
         └──► distro-everdrive.yml             ──► Opossum_Ride_Adventure_EverDrive.zip
```

All 6 `distro-*.yml` workflows also support manual triggering via `workflow_dispatch` and pull-request verification against `Stable`.

---

## 5. Supply-Chain Integrity & Action Lockfile (`workflows/actions.lock`)

Every workflow in `.github/workflows/` uses strictly **Node.js 24–native GitHub Actions** (zero deprecated Node.js 20 actions) pinned in `.github/workflows/actions.lock` (`version: 'v0.0.3'`, verified with official `github/gh-actions-lock`):

| Action Reference | Commit Pin (`sha1`) | Owner ID | Repo ID | Workflows Using Action |
| :--- | :--- | :---: | :---: | :--- |
| `actions/checkout@v7.0.1` | `sha1-3d3c42e5aac5ba805825da76410c181273ba90b1` | `44036562` | `197814629` | All 8 workflows |
| `actions/setup-node@v7.2.0` | `sha1-8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` | `44036562` | `189476904` | All 8 workflows (`package-manager-cache: false`) |
| `actions/upload-artifact@v7.0.2` | `sha1-cf430e030ddbb5b0abf93d22962f4752f3646cd9` | `44036562` | `192625955` | All 6 `distro-*.yml` workflows |
| `stefanzweifel/git-auto-commit-action@v7.3.1` | `sha1-ba8f12b1ba51822476f48735ae8e6308bd9f8be6` | `1080923` | `191163758` | `build-and-deploy.yml` |

### Lockfile Maintenance Rules
- **Never edit `actions.lock` by hand** unless synchronizing with official `gh-actions-lock`.
- Whenever an action version is upgraded or a new `.yml` workflow is added, regenerate and verify:
  ```bash
  gh-actions-lock --verify-local
  npm run test:offline-8
  ```
- Test 4 of `scripts/verify-offline-8-tests.ts` automatically fails if any `.github/workflows/*.yml` file is missing from `.github/workflows/actions.lock`.

---

## 6. Cross-Game Standardization & Template Adoption Guide

This `.github/` suite is engineered to act as a **drop-in CI/CD and multi-platform distribution template** for future Fairies Dreams & Fantasy games.

### Step-by-Step Porting Checklist for New Games
1. **Copy `.github/` verbatim** (`CODEOWNERS`, `README.md`, `workflows/README.md`, `workflows/actions.lock`, and the relevant `workflows/*.yml` files).
2. **Update Game Identity Constants** across the copied workflows:
   - Canonical artifact prefix (e.g., replace `Opossum_Ride_Adventure` with `<New_Game_Title>`).
   - Package & binary slugs (e.g., `opossum-ride-adventure` → `<new-game-slug>`).
   - FreeDOS 8.3 executable & volume IDs (e.g., `ORA.EXE`, `ORA_FREEDOS`, `ORA_DEBIAN_LIVE`, `ORA_MINT_MATE`).
   - Desktop `.desktop` metadata (`Name`, `Comment`, `Icon`, `Categories`, `Keywords`) and `manifest.webmanifest` (`name`, `short_name` ≤ 12 chars).
   - Required hero artwork path (`Assets/Images/<Game_Illustration>.png`).
3. **Preserve Non-Negotiable Engineering Invariants (Do Not Remove):**
   - **Zero-Snap Policy:** Never introduce `snapcraft.yaml` or `snap/`; keep `.deb` and `.AppImage` (`x86_64` + `arm64`) as canonical Linux packages.
   - **Zero Deprecated Browser Flags:** Never pass `--enable-speech-dispatcher` to Chromium/Chrome.
   - **Lockfile-Safe Installs:** Keep `package-manager-cache: false` on `actions/setup-node@v7.2.0` and `if [ -f package-lock.json ]; then npm ci || npm install; else npm install; fi`.
   - **Mandatory Verification Gate:** Keep `npx tsc --noEmit`, `npm run test:offline-8` (adapted to the new game's verification suite), `bash -n` on generated shell scripts, `desktop-file-validate` on `.desktop` files, and `sha256sum` manifests on every release artifact.
   - **Accessibility & Copyleft Preservation:** Keep `Insert+S` untouched for Orca, `Ctrl` speech stop, `Ctrl+W` clean desktop exit, `LICENSE` (`GPL-3.0-or-later`) bundled into every artifact, and `actions.lock` coverage at 100%.

---

## 7. Related Documentation

- Detailed workflow-by-workflow engineering specifications: **[`.github/workflows/README.md`](./workflows/README.md)**
- Native Linux C/C++17 host architecture: **`linux/AGENTS.md`** & **`linux/Makefile`**
- Non-negotiable 8-test verification harness: **`scripts/verify-offline-8-tests.ts`**
- Project protection & craftsmanship log: **`PROTECTIONS_NOTICES.md`** & **`logic_backup.md`**
