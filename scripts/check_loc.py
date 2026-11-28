#!/usr/bin/env python3
"""Enforce max 200 lines of code per file across the repository."""

from pathlib import Path
import sys

MAX_LINES = 200
EXCLUDE_DIRS = {
    ".git",
    "target",
    "node_modules",
    ".next",
    "dist",
    "build",
    "coverage",
    ".turbo",
    ".cache",
}
EXCLUDE_FILES = {
    "Cargo.lock",
    "package-lock.json",
    "pnpm-lock.yaml",
    "yarn.lock",
    "bun.lockb",
}


def should_check(path: Path) -> bool:
    if any(part in EXCLUDE_DIRS for part in path.parts):
        return False
    if path.name in EXCLUDE_FILES:
        return False
    # Exclude binaries or images
    if path.suffix.lower() in {".png", ".jpg", ".jpeg", ".ico", ".svg", ".wasm"}:
        return False
    return path.is_file()


def count_lines(file_path: Path) -> int:
    try:
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            return sum(1 for _ in f)
    except Exception:
        return 0


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    violations = []

    for path in root.rglob("*"):
        if should_check(path):
            lines = count_lines(path)
            if lines > MAX_LINES:
                rel_path = path.relative_to(root)
                violations.append((rel_path, lines))

    if violations:
        print(f"\n[FAIL] Found {len(violations)} file(s) exceeding {MAX_LINES} lines:")
        for rel_path, count in sorted(violations, key=lambda x: x[1], reverse=True):
            print(f"  - {rel_path}: {count} lines (exceeds {MAX_LINES})")
        return 1

    print(f"[OK] All files comply with max {MAX_LINES} lines policy.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
