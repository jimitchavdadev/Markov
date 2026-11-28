# Markov Agent Development Guidelines

Welcome to Markov — the hyperfast, lightweight, and secure replacement for GA4 & GTM.

## 1. Project Mission & Tech Stack
- **Product**: "Markov" — modern web analytics and edge tag management.
- **Backend Compute Authority**: Rust (Axum, Tokio, SeaORM for relational metadata, pluggable Repository traits for NoSQL/ClickHouse OLAP).
- **Frontend Presentation Layer**: Next.js App Router (React 19 Server Components, TypeScript, Tailwind CSS). Strictly presentation only — ZERO direct database access.
- **Tracker**: Ultra-lightweight client SDK (<3KB) with optional Web Worker / Server-side evaluation.

## 2. Security & Database Standards
1. **Frontend Isolation**: Frontend NEVER talks directly to any database. All data aggregation, metric calculations, and tag processing occur exclusively on the backend.
2. **Pluggable ORM & Storage**: Use SeaORM for SQL metadata and strongly typed repository traits (`EventStore`) for NoSQL/OLAP. Zero raw SQL/NoSQL queries allowed.
3. **Endpoint Protection**: Multi-tenant site scoping, token-based auth, rate limiting on ingestion, daily salted IP hashing, zero PII storage.
4. **Automated Security Audit**: Must pass `python3 scripts/security_audit.py` with 0 security risks.

## 3. Empirical Research Directives
- Use the `comprehensive-researcher` skill for all architectural choices, API investigations, and dependency vetting.
- Verify library signatures directly against official documentation (`docs.rs`, Next.js docs).
- Zero hallucination or synthetic filler: empirical verification takes precedence over intuition.

## 4. Hard Non-Negotiable Constraints
1. **Max 200 Lines Per File**: No file may exceed 200 lines. Check: `python3 scripts/check_loc.py`.
2. **Zero Warnings & Zero Errors**: All builds, clippy passes, and audits must be completely clean.
3. **Protected Main Branch**:
   - `main` is protected. NEVER merge or push to `main` without explicit user permission.
   - `staging` is the primary integration branch.
   - Features in `feat/<name>`, bugs in `fix/<name>`.

## 5. Verification Workflow
Run the universal quality & security gate before and after any change or merge:
```bash
./scripts/verify.sh
```

## 6. Domain Rules
Detailed rules in `.agents/rules/`:
- `01-architecture.md`: System design, backend compute authority, pluggable storage.
- `02-rust-backend.md`: SeaORM, repository traits, Tokio async, zero-copy, zero panics.
- `03-frontend-nextjs.md`: Presentation-only RSC, zero DB drivers, Tailwind, CSP.
- `04-git-branching.md`: Strict branch rules, merge protocol, bugfix isolation.
- `05-code-quality.md`: 200 LOC ceiling, modular design, clean abstractions.
- `06-security-standards.md`: Zero-trust security, tenant isolation, anti-theft, IP hashing.
