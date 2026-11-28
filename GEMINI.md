# Markov — Gemini Agent Rules

These rules apply directly to all Gemini/Antigravity agent sessions in this workspace.

## Core Directives
1. **Radical Transparency & Zero Fabrication**:
   - Never invent mock data, fake metrics, or hypothetical code state.
   - Empirically verify with tests, compile checks, and security audits.
   - Leverage the `comprehensive-researcher` skill for authoritative documentation lookups.
2. **200 Lines of Code Hard Ceiling**:
   - Every file must be under 200 lines. Strictly split files before they exceed 180 lines.
3. **Frontend & Security Boundaries**:
   - Frontend is strictly presentation only. All compute happens on the Rust backend.
   - Zero direct database queries from frontend. Zero raw SQL/NoSQL queries anywhere.
   - Pluggable SeaORM + NoSQL Repository Trait pattern for all storage access.
   - Cryptographic IP salt hashing, tenant isolation, rate limiting, zero PII storage.
4. **Git & Branching Protocol**:
   - `main` branch is strictly protected. NEVER merge or push to `main` without explicit user consent.
   - `staging` is the target integration branch.
   - Work exclusively in dedicated branches: `feat/<name>` or `fix/<name>`.
   - Run `./scripts/verify.sh` before AND after every merge. 0 warnings, 0 errors, 0 security risks.

## Tech Stack Principles
- **Rust Backend**: Idiomatic async Tokio + Axum, SeaORM, pluggable NoSQL traits, `#![deny(warnings)]`.
- **Next.js Frontend**: React Server Components by default; `"use client"` only for interactivity.
- **Cybersecurity**: Automated auditing via `scripts/security_audit.py`.

## Quality Gate Command
```bash
./scripts/verify.sh
```
See `.agents/rules/` for in-depth domain specifications.
