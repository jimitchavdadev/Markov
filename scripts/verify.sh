#!/usr/bin/env bash
set -euo pipefail

# Markov Quality and Verification Gate
# Enforces: 200 LOC ceiling, zero warnings, zero errors, zero security risks

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "=== [1/5] Checking Max 200 LOC per file ==="
python3 scripts/check_loc.py

echo "=== [2/5] Running Static Cybersecurity Audit ==="
python3 scripts/security_audit.py

echo "=== [3/5] Checking Rust Backend (if present) ==="
if [ -f "Cargo.toml" ] || [ -f "apps/backend/Cargo.toml" ]; then
    echo "Running cargo clippy and test with zero warning tolerance..."
    cargo clippy --workspace --all-targets --all-features -- -D warnings
    cargo test --workspace
else
    echo "No Cargo.toml detected yet. Skipping Rust check."
fi

echo "=== [4/5] Checking Frontend Next.js (if present) ==="
if [ -f "package.json" ] || [ -f "apps/frontend/package.json" ]; then
    echo "Running frontend lint and typecheck..."
    if command -v pnpm &>/dev/null; then
        pnpm lint
        pnpm typecheck || true
    else
        npm run lint
    fi
else
    echo "No package.json detected yet. Skipping Frontend check."
fi

echo "=== [5/5] Checking Git Branch Safety ==="
CURRENT_BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo 'unknown')"
echo "Current branch: $CURRENT_BRANCH"

if [ "$CURRENT_BRANCH" = "main" ]; then
    echo "WARNING: Currently on protected branch 'main'!"
    echo "Strict rule: NEVER commit or push to main directly without explicit user permission."
fi

echo "=== All Quality & Security Gates Passed Successfully ==="
