# Markov Agent Development Guidelines

Welcome to Markov — the hyperfast, lightweight, and secure replacement for GA4 & GTM.

## 1. Project Mission & Tech Stack
- **Product**: "Markov" — modern web analytics and edge tag management.
- **Backend**: Rust (Axum, Tokio, ClickHouse OLAP, SQLx, Serde).
- **Frontend**: Next.js App Router (React 19 Server Components, TypeScript, Tailwind CSS).
- **Tracker**: Ultra-lightweight client SDK (<3KB) with optional Web Worker / Server-side evaluation.

## 2. Hard Non-Negotiable Constraints
1. **Max 200 Lines Per File**: No code, test, script, or configuration file may exceed 200 lines.
   - If a file approaches 180 lines, decompose it into smaller submodules, types, or utilities.
   - Automated check: `python3 scripts/check_loc.py`
2. **Zero Warnings & Zero Errors**: All builds, linting, and clippy passes must be completely clean.
   - Rust: `cargo clippy --workspace --all-targets --all-features -- -D warnings`
   - Next.js: `pnpm lint && pnpm typecheck`
3. **Protected Main Branch**:
   - `main` is protected. NEVER merge or push to `main` without explicit user permission.
   - `staging` is the primary integration branch.
   - All features start in `feat/<name>`, all bugs in `fix/<name>`.
   - Merges go to `staging`. Pre-merge and post-merge verification is mandatory.

## 3. Monorepo Architecture
```text
Markov/
├── apps/
│   ├── backend/          # Rust workspace (collector, engine, api)
│   └── frontend/         # Next.js App Router dashboard
├── packages/
│   └── tracker/          # Client-side analytics & tag loader (<3KB)
├── scripts/              # Quality gates & verification scripts
└── .agents/              # Agent rules and skills
```

## 4. Verification Workflow
Run the universal quality gate before and after any change or merge:
```bash
./scripts/verify.sh
```

## 5. Domain Rules
Detailed rules are in `.agents/rules/`:
- `01-architecture.md`: System design, event pipeline, OLAP schema, tag manager.
- `02-rust-backend.md`: Memory safety, async Tokio, zero-copy, Axum handlers.
- `03-frontend-nextjs.md`: App Router, RSC, client boundaries, Tailwind.
- `04-git-branching.md`: Strict branch rules, merge protocol, bugfix isolation.
- `05-code-quality.md`: 200 LOC ceiling, modular design, clean abstractions.
