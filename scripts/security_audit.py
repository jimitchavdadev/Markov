#!/usr/bin/env python3
"""Markov Static Cybersecurity & Vulnerability Auditor.

Checks for:
1. Leaked secrets & credentials.
2. Direct database access from frontend (apps/frontend).
3. Raw SQL string formatting / injection vulnerabilities.
4. Unsafe Rust code blocks without safety documentation.
5. Insecure frontend DOM injections (e.g. dangerouslySetInnerHTML).
"""

from pathlib import Path
import re
import sys

MAX_LOC = 200
SECRET_PATTERNS = [
    re.compile(r'(?i)(api[_-]?key|secret|password|bearer|auth[_-]?token)\s*=\s*["\'][a-zA-Z0-9_\-\.]{16,}["\']'),
    re.compile(r"-----BEGIN (RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----"),
    re.compile(r"(?i)(ghp|gho|ghu|ghs|ghr)_[a-zA-Z0-9]{36}"),
]
RAW_SQL_PATTERNS = [
    re.compile(r'format!\s*\(\s*"(SELECT|INSERT|UPDATE|DELETE|DROP)\s+', re.IGNORECASE),
    re.compile(r'query\s*\(\s*&format!\s*\(', re.IGNORECASE),
]
FORBIDDEN_FRONTEND_DEPS = [
    re.compile(r'import\s+.*from\s+["\'](@clickhouse/client|pg|mysql|sqlx|sea-orm)["\']'),
    re.compile(r'require\s*\(\s*["\'](@clickhouse/client|pg|mysql|sqlx|sea-orm)["\']\s*\)'),
]
EXCLUDE_DIRS = {".git", "target", "node_modules", ".next", "dist", "build"}


def audit_file(path: Path) -> list[str]:
    violations = []
    text = path.read_text(encoding="utf-8", errors="ignore")
    rel_path = str(path)

    # 1. Leaked Secrets
    for pat in SECRET_PATTERNS:
        if pat.search(text):
            violations.append(f"Potential hardcoded secret or private key in {rel_path}")

    # 2. Frontend direct DB access forbidden
    if "apps/frontend" in rel_path or "packages/tracker" in rel_path:
        for pat in FORBIDDEN_FRONTEND_DEPS:
            if pat.search(text):
                violations.append(f"Direct DB driver forbidden in client/frontend: {rel_path}")
        if "dangerouslySetInnerHTML" in text:
            violations.append(f"XSS risk: dangerouslySetInnerHTML detected in {rel_path}")

    # 3. Rust Backend Security: No raw SQL string formatting
    if path.suffix == ".rs":
        for pat in RAW_SQL_PATTERNS:
            if pat.search(text):
                violations.append(f"SQL Injection risk: raw SQL format! string in {rel_path}")
        if "unsafe " in text and "// SAFETY:" not in text:
            violations.append(f"Rust unsafe block missing '// SAFETY:' justification in {rel_path}")

    return violations


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    total_violations = []

    for path in root.rglob("*"):
        if any(part in EXCLUDE_DIRS for part in path.parts) or not path.is_file():
            continue
        if path.suffix.lower() in {".png", ".jpg", ".ico", ".wasm", ".lock"}:
            continue
        violations = audit_file(path)
        total_violations.extend(violations)

    if total_violations:
        print("\n[SECURITY AUDIT FAIL] Vulnerabilities detected:")
        for v in total_violations:
            print(f"  - [FAIL] {v}")
        return 1

    print("[SECURITY AUDIT OK] Zero security threats or leakage risks detected.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
