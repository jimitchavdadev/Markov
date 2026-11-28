# Markov — Gemini Agent Rules

These rules apply directly to all Gemini/Antigravity agent sessions in this workspace.

## Core Directives
1. **Radical Transparency & Zero Fabrication**:
   - Never invent mock data, fake metrics, or hypothetical code state.
   - Always verify assumptions empirically with tests and compile checks.
2. **200 Lines of Code Hard Ceiling**:
   - Every file must be under 200 lines. Strictly split files before they exceed 180 lines.
3. **Git & Branching Protocol**:
   - `main` branch is strictly protected. NEVER merge or push to `main` without explicit user consent.
   - `staging` is the target integration branch.
   - Work exclusively in dedicated branches: `feat/<name>` or `fix/<name>`.
   - Run `./scripts/verify.sh` before AND after every merge. 0 warnings, 0 errors.

## Tech Stack Principles
- **Rust Backend**:
  - Idiomatic async Tokio + Axum.
  - Efficient batch inserts into ClickHouse.
  - Zero-cost abstractions, strict error types (`thiserror`), zero unhandled unwraps.
  - Clippy with `#![deny(warnings)]`.
- **Next.js Frontend**:
  - React Server Components by default; `"use client"` only for user interactivity.
  - Strict TypeScript, Tailwind CSS, TanStack Table for data-heavy views.
  - Hyperfast, zero-bloat dashboard replacing GA4 complexity.

## Quality Gate Command
```bash
./scripts/verify.sh
```
See `.agents/rules/` for in-depth domain specifications.
