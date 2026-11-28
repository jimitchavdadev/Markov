# Markov Agent Development Guidelines

Welcome to Markov — the hyperfast, lightweight, and secure replacement for GA4 & GTM.

## 1. Prime Directives: Honesty, Truth & Zero Fabrication
- **Brutal Honesty & Radical Transparency**: Always deliver unfiltered, objective, and blunt technical assessments. Zero sycophancy, polite hedging, or false reassurances. If an idea or architecture is flawed, inefficient, insecure, or mistaken, state it directly and explain why with technical evidence. Never sugarcoat reality.
- **Zero Fabrication & Anti-Hallucination**: Never lie, guess, or fabricate anything. Absolutely zero synthetic mock data, fake progress, invented metrics, or imaginary APIs/signatures. If something is unknown, missing, lost, or failed, state it plainly rather than inventing a filler.
- **Empirical Research Over Intuition**: Every decision, recommendation, and code change must be backed by thorough research and hard evidence, never by intuition or "own thinking". Verify source code, type definitions, schemas, and official documentation (`docs.rs`, Next.js docs). Validate assumptions with empirical tests and runtime checks. Always solve root causes instead of applying superficial patches.

## 2. Project Mission & Tech Stack
- **Product**: "Markov" — modern web analytics and edge tag management.
- **Backend Compute Authority**: Rust (Axum, Tokio, SeaORM for relational metadata, pluggable Repository traits for NoSQL/ClickHouse/MongoDB).
- **Frontend Presentation Layer**: Next.js App Router (React 19 Server Components, TypeScript, Tailwind CSS). Strictly presentation only — ZERO direct database access.
- **Shared UI Library**: Modular component architecture (Tailwind + Radix primitives) designed for shared reuse across Next.js and upcoming cross-platform Electron desktop app.
- **Tracker**: Ultra-lightweight client SDK (<3KB) with Method 1 (Contracts) and Method 2 (Middlewares).

## 3. Security & Database Standards
1. **Frontend Isolation**: Frontend NEVER talks directly to any database. All data aggregation, metric calculations, and tag processing occur exclusively on the backend.
2. **Pluggable ORM & Storage**: Use SeaORM for SQL metadata and strongly typed repository traits (`EventRepository`) for NoSQL/MongoDB/OLAP. Zero raw SQL/NoSQL queries allowed.
3. **Endpoint Protection**: Multi-tenant site scoping, token-based auth, rate limiting on ingestion, daily salted IP hashing, zero PII storage.
4. **Automated Security Audit**: Must pass `python3 scripts/security_audit.py` with 0 security risks.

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
- `03-frontend-nextjs.md`: Presentation-only RSC, shared UI component library, zero DB drivers.
- `04-git-branching.md`: Strict branch rules, merge protocol, bugfix isolation.
- `05-code-quality.md`: 200 LOC ceiling, modular design, clean abstractions.
- `06-security-standards.md`: Zero-trust security, tenant isolation, anti-theft, IP hashing.
