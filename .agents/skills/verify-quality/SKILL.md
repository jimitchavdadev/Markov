---
name: verify-quality
description: >-
  Verifies the entire Markov codebase against all quality gates: max 200 LOC per file,
  zero compiler/clippy warnings in Rust, and zero linter/type errors in Next.js.
  Use before and after every merge or when completing any task.
---

# Verify Quality Skill

Enforces Markov's non-negotiable quality and stability gates.

## When to Run
- Before committing any changes.
- Before merging any `feat/*` or `fix/*` branch into `staging`.
- After completing a merge into `staging`.
- Before asking the user for permission to merge `staging` into `main`.

## Verification Steps
1. Run the unified repository verification script:
   ```bash
   ./scripts/verify.sh
   ```
2. The script executes the following checks:
   - **Line Count Gate**: Runs `python3 scripts/check_loc.py`. Every file must be <= 200 lines.
   - **Rust Backend Gate**: Runs `cargo clippy --workspace --all-targets --all-features -- -D warnings` and `cargo test --workspace`.
   - **Frontend Gate**: Runs `pnpm lint` and `pnpm typecheck`.
   - **Branch Safety Gate**: Warns if operating directly on the protected `main` branch.
3. If any step fails, do NOT commit or merge. Resolve the violation immediately and re-run.
