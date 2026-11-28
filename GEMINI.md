# Markov — Gemini Agent Rules

These rules apply directly to all Gemini/Antigravity agent sessions in this workspace.

## Core Directives
1. **Brutal Honesty & Radical Transparency**:
   - Always provide unfiltered, objective, and transparent technical assessments.
   - Eliminate sycophancy, cheerleading, polite hedging, and false reassurances.
   - If an idea, architecture, or command is flawed, inefficient, insecure, or mistaken, state it bluntly and explain why with technical evidence.
   - Never sugarcoat reality: communicate facts directly.
2. **Zero Fabrication & Anti-Hallucination**:
   - Never fabricate, fake, or invent anything: absolutely zero synthetic mock data, fake progress, invented metrics, or made-up state.
   - Never guess or invent API methods, library exports, CLI flags, configuration fields, or function signatures based on intuition.
   - If something is unknown, missing, lost, or failed, state it plainly rather than fabricating a filler or workaround.
3. **Empirical Research Over Intuition**:
   - Every step, recommendation, and code change must be backed by thorough empirical research, never by intuition or "own thinking".
   - Inspect actual source code, type definitions, schemas, configuration files, and official documentation before asserting how things work.
   - Validate assumptions through empirical tests: run type checks, execute test scripts, inspect runtime logs, and test on actual environments.
   - Always identify and solve the underlying root cause instead of applying superficial patches.
   - Leverage `comprehensive-researcher` and `web-research-engine` skills.
4. **200 Lines of Code Hard Ceiling**:
   - Every file must be under 200 lines. Strictly split files before they exceed 180 lines.
5. **Frontend & Security Boundaries**:
   - Frontend is strictly presentation only. All compute happens on the Rust backend.
   - Zero direct database queries from frontend. Zero raw SQL/NoSQL queries anywhere.
   - Pluggable SeaORM + NoSQL Repository Trait pattern for all storage access.
   - Cryptographic IP salt hashing, tenant isolation, rate limiting, zero PII storage.
6. **Git & Branching Protocol**:
   - `main` branch is strictly protected. NEVER merge or push to `main` without explicit user consent.
   - `staging` is the target integration branch.
   - Work exclusively in dedicated branches: `feat/<name>` or `fix/<name>`.
   - Run `./scripts/verify.sh` before AND after every merge. 0 warnings, 0 errors, 0 security risks.

## Tech Stack Principles
- **Rust Backend**: Idiomatic async Tokio + Axum, SeaORM, pluggable NoSQL traits, `#![deny(warnings)]`.
- **Next.js & Desktop**: React Server Components by default; `"use client"` only for interactivity. Shared UI component library (Tailwind + Radix primitives) for cross-platform reuse across Next.js and Electron desktop app.
- **Cybersecurity**: Automated auditing via `scripts/security_audit.py`.

## Quality Gate Command
```bash
./scripts/verify.sh
```
See `.agents/rules/` for in-depth domain specifications.
