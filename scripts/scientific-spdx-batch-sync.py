#!/usr/bin/env python3
# SPDX-License-Identifier: GPL-3.0-or-later
"""
Opossum Ride Adventure — Scientific GitHub Push & SPDX GPL-3.0-or-later Batch Sync Utility
Fairies Dreams & Fantasy

Purpose:
  Eliminates GitHub REST API / AI Studio single-push file-count ceiling failures
  and avoids lossy browser ZIP truncation by partitioning bulk 1-line SPDX header
  migrations into deterministic, cryptographically verifiable batches while keeping
  every file's GPL-3.0-or-later license alignment strictly auditable.

Usage:
  python3 scripts/scientific-spdx-batch-sync.py status [--batch-size 350]
  python3 scripts/scientific-spdx-batch-sync.py apply [--batch-size 350]
  python3 scripts/scientific-spdx-batch-sync.py apply-all
  python3 scripts/scientific-spdx-batch-sync.py verify
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
import subprocess
import sys
from pathlib import Path
from typing import List, Tuple

ROOT = Path(__file__).resolve().parent.parent
EXCLUDED_DIRS = {
    "node_modules",
    "dist",
    ".git",
    ".aistudio",
    "__pycache__",
    ".vite",
}
HEADER_SCAN_LINES = 15
OLD_SPDX = "SPDX-License-Identifier: Apache-2.0"
NEW_SPDX = "SPDX-License-Identifier: GPL-3.0-or-later"
DEFAULT_BATCH_SIZE = 350

MANIFEST_CHECKS = [
    ("package.json", '"license": "GPL-3.0-or-later"'),
    (
        "src/System/Security/Copyleft_Enforcement/Native_And_Offline/Rust/Cargo.toml",
        'license = "GPL-3.0-or-later"',
    ),
    (
        "src/System/Security/Copyleft_Enforcement/Native_And_Offline/CSharp/FdfOpossumCopyleftCore.csproj",
        "<PackageLicenseExpression>GPL-3.0-or-later</PackageLicenseExpression>",
    ),
]


def iter_repo_files() -> List[Path]:
    """Deterministic, lexicographically sorted walk of all source files."""
    files: List[Path] = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = sorted(d for d in dirnames if d not in EXCLUDED_DIRS)
        for name in sorted(filenames):
            if name.endswith(".pyc"):
                continue
            files.append(Path(dirpath) / name)
    return files


def scan_headers() -> Tuple[List[Path], List[Path]]:
    """Return (gpl_files, pending_apache_files) inspecting only the top 15 lines."""
    gpl_files: List[Path] = []
    pending_apache: List[Path] = []

    for path in iter_repo_files():
        try:
            with path.open("r", encoding="utf-8", errors="strict") as handle:
                head = [handle.readline() for _ in range(HEADER_SCAN_LINES)]
        except (UnicodeDecodeError, OSError):
            continue

        joined = "".join(head)
        if OLD_SPDX in joined:
            pending_apache.append(path)
        elif NEW_SPDX in joined:
            gpl_files.append(path)

    return gpl_files, pending_apache


def update_header_in_file(path: Path) -> bool:
    """Replace OLD_SPDX with NEW_SPDX exclusively within the top 15 lines."""
    raw = path.read_text(encoding="utf-8")
    lines = raw.splitlines(keepends=True)
    changed = False
    limit = min(HEADER_SCAN_LINES, len(lines))
    for i in range(limit):
        if OLD_SPDX in lines[i]:
            lines[i] = lines[i].replace(OLD_SPDX, NEW_SPDX)
            changed = True
    if changed:
        path.write_text("".join(lines), encoding="utf-8")
    return changed


def compute_path_digest(paths: List[Path]) -> str:
    """Deterministic SHA-256 digest over relative POSIX paths for auditability."""
    h = hashlib.sha256()
    for p in paths:
        h.update(p.relative_to(ROOT).as_posix().encode("utf-8"))
        h.update(b"\n")
    return h.hexdigest()[:16]


def get_git_dirty_count() -> int:
    try:
        out = subprocess.check_output(
            ["git", "status", "--porcelain=v1", "-uall"],
            cwd=str(ROOT),
            text=True,
        )
        return sum(1 for line in out.splitlines() if line.strip())
    except Exception:
        return -1


def check_manifests() -> Tuple[bool, List[str]]:
    issues: List[str] = []
    for rel, expected in MANIFEST_CHECKS:
        target = ROOT / rel
        if not target.exists():
            issues.append(f"MISSING manifest: {rel}")
            continue
        text = target.read_text(encoding="utf-8")
        if expected not in text:
            issues.append(f"MISMATCH in {rel}: expected {expected}")
    return len(issues) == 0, issues


def scan_zero_and_stub_files() -> Tuple[List[str], List[str]]:
    """Detect any 0-byte files or empty/export-{}-only TypeScript stubs inside src/."""
    src_root = ROOT / "src"
    zero_byte_files: List[str] = []
    empty_ts_stubs: List[str] = []
    if not src_root.exists():
        return zero_byte_files, empty_ts_stubs

    for dirpath, dirnames, filenames in os.walk(src_root):
        dirnames[:] = sorted(d for d in dirnames if d not in EXCLUDED_DIRS)
        for name in sorted(filenames):
            p = Path(dirpath) / name
            try:
                sz = p.stat().st_size
            except OSError:
                continue
            rel = p.relative_to(ROOT).as_posix()
            if sz == 0:
                zero_byte_files.append(rel)
            elif sz < 160 and p.suffix in {".ts", ".tsx"}:
                try:
                    raw = p.read_text(encoding="utf-8", errors="ignore")
                except OSError:
                    continue
                code_lines = [
                    line.strip()
                    for line in raw.splitlines()
                    if line.strip() and not line.strip().startswith(("//", "/*", "*"))
                ]
                if len(code_lines) == 0 or code_lines == ["export {};"]:
                    empty_ts_stubs.append(rel)
    return zero_byte_files, empty_ts_stubs


def cmd_status(batch_size: int) -> int:
    gpl_files, pending_apache = scan_headers()
    manifests_ok, manifest_issues = check_manifests()
    zero_files, stub_files = scan_zero_and_stub_files()
    dirty = get_git_dirty_count()
    total_spdx = len(gpl_files) + len(pending_apache)
    waves_remaining = math.ceil(len(pending_apache) / batch_size) if pending_apache else 0

    report = {
        "repository": "Opossum-Ride-Adventure",
        "license_target": "GPL-3.0-or-later",
        "spdx_gpl3_aligned": len(gpl_files),
        "spdx_apache_pending": len(pending_apache),
        "spdx_total_tracked": total_spdx,
        "alignment_percent": round((len(gpl_files) / total_spdx) * 100.0, 2) if total_spdx else 100.0,
        "zero_byte_files_in_src": len(zero_files),
        "empty_export_stubs_in_src": len(stub_files),
        "git_dirty_files": dirty,
        "recommended_batch_size": batch_size,
        "waves_remaining_at_batch_size": waves_remaining,
        "pending_manifest_sha256_16": compute_path_digest(pending_apache),
        "package_manifests_aligned": manifests_ok,
        "manifest_issues": manifest_issues,
    }
    print(json.dumps(report, indent=2))
    return 0


def cmd_apply(batch_size: int, apply_all: bool) -> int:
    _, pending_apache = scan_headers()
    if not pending_apache:
        print("OK: 0 pending Apache-2.0 headers remain. Repository is 100% GPL-3.0-or-later aligned.")
        return 0

    target_batch = pending_apache if apply_all else pending_apache[:batch_size]
    updated: List[Path] = []
    for path in target_batch:
        if update_header_in_file(path):
            updated.append(path)

    remaining_after = len(pending_apache) - len(updated)
    summary = {
        "mode": "apply-all" if apply_all else f"batch-{batch_size}",
        "updated_files": len(updated),
        "first_file": updated[0].relative_to(ROOT).as_posix() if updated else None,
        "last_file": updated[-1].relative_to(ROOT).as_posix() if updated else None,
        "batch_sha256_16": compute_path_digest(updated),
        "remaining_apache_headers": remaining_after,
        "git_dirty_files_now": get_git_dirty_count(),
    }
    print(json.dumps(summary, indent=2))
    return 0


def cmd_check_stubs() -> int:
    zero_files, stub_files = scan_zero_and_stub_files()
    clean = len(zero_files) == 0 and len(stub_files) == 0
    result = {
        "zero_stub_gate_passed": clean,
        "zero_byte_files_in_src": len(zero_files),
        "empty_export_stubs_in_src": len(stub_files),
        "zero_byte_sample": zero_files[:20],
        "empty_stub_sample": stub_files[:20],
    }
    print(json.dumps(result, indent=2))
    return 0 if clean else 1


def cmd_verify() -> int:
    gpl_files, pending_apache = scan_headers()
    manifests_ok, manifest_issues = check_manifests()
    zero_files, stub_files = scan_zero_and_stub_files()
    zero_stub_clean = len(zero_files) == 0 and len(stub_files) == 0
    ok = len(pending_apache) == 0 and manifests_ok and zero_stub_clean
    result = {
        "verified_gpl3_complete": ok,
        "spdx_gpl3_aligned": len(gpl_files),
        "spdx_apache_pending": len(pending_apache),
        "package_manifests_aligned": manifests_ok,
        "manifest_issues": manifest_issues,
        "zero_stub_gate_passed": zero_stub_clean,
        "zero_byte_files_in_src": len(zero_files),
        "empty_export_stubs_in_src": len(stub_files),
        "zero_byte_sample": zero_files[:10],
        "empty_stub_sample": stub_files[:10],
    }
    print(json.dumps(result, indent=2))
    return 0 if ok else 1


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Scientific deterministic SPDX GPL-3.0-or-later batch sync and zero-stub integrity gate."
    )
    sub = parser.add_subparsers(dest="command", required=True)

    p_status = sub.add_parser("status", help="Inspect exact SPDX alignment, zero-stub gate, and Git dirty counts.")
    p_status.add_argument("--batch-size", type=int, default=DEFAULT_BATCH_SIZE)

    p_apply = sub.add_parser("apply", help="Apply the next deterministic batch of GPL-3.0-or-later headers.")
    p_apply.add_argument("--batch-size", type=int, default=DEFAULT_BATCH_SIZE)

    sub.add_parser("apply-all", help="Apply all remaining GPL-3.0-or-later headers (ideal for local/VPS native git push).")
    sub.add_parser("check-stubs", help="Exit 0 only if zero 0-byte files and zero empty export-{}-only stubs exist in src/.")
    sub.add_parser("verify", help="Exit 0 only if 100% of SPDX headers, package manifests, and zero-stub checks pass.")

    args = parser.parse_args()
    if args.command == "status":
        return cmd_status(max(1, args.batch_size))
    if args.command == "apply":
        return cmd_apply(max(1, args.batch_size), apply_all=False)
    if args.command == "apply-all":
        return cmd_apply(DEFAULT_BATCH_SIZE, apply_all=True)
    if args.command == "check-stubs":
        return cmd_check_stubs()
    if args.command == "verify":
        return cmd_verify()
    return 2


if __name__ == "__main__":
    sys.exit(main())

