# Markov — Project Context & Progress Ledger

This document tracks the current development state, architectural decisions, completed milestones, and research findings for **Markov** (the GA4 & GTM replacement).

---

## 1. Project Mission & Core Principles
- **Mission**: Build a hyperfast, lightweight, and secure replacement for Google Analytics 4 (GA4) and Google Tag Manager (GTM).
- **Core Directives**:
  - Radical Transparency & Brutal Honesty (objective, zero sycophancy).
  - Zero Fabrication & Anti-Hallucination (no mock data, zero guess-work).
  - Empirical Research Over Intuition (evidence-backed engineering).
- **Hard Constraints**:
  - Max 200 lines per file (enforced by `scripts/check_loc.py`).
  - Zero warnings and zero errors across all toolchains.
  - Protected `main` branch: all work on `feat/*` or `fix/*`, merged to `staging`.

---

## 2. Master Architecture & Decisions
- **Backend**: Rust (Axum, Tokio). Authority on all compute, sessionization, and metrics.
- **Database Abstraction**:
  - Relational Metadata: **SeaORM** (async ORM for Postgres, MySQL, SQLite).
  - OLAP / NoSQL Events: Pluggable repository traits (`EventStore`, `AnalyticsStore`) supporting ClickHouse, MongoDB, and DuckDB.
  - Zero raw SQL/NoSQL queries.
- **Frontend**: Next.js App Router (React 19 Server Components, Tailwind CSS, TanStack Table).
  - Presentation layer ONLY. Zero direct DB queries or drivers in `apps/frontend`.
- **Security & Privacy**:
  - Cryptographic daily salted IP hashing (`blake3`/`sha256`). Zero raw IP or PII storage.
  - Multi-tenant `site_id` scoping on every endpoint.
  - Rate limiting (token bucket) on public ingestion endpoints.
  - Constant-time token verification for admin/query APIs.

---

## 3. Progress & Completed Milestones
- [x] Initialized Git repository with protected `main` and active `staging` branches.
- [x] Created public GitHub repository: [github.com/jimitchavdadev/Markov](https://github.com/jimitchavdadev/Markov).
- [x] Implemented automated verification tooling (`scripts/check_loc.py`, `scripts/verify.sh`, `scripts/pre-commit`).
- [x] Implemented automated cybersecurity scanner (`scripts/security_audit.py`).
- [x] Created agent rules in `.agents/rules/` (`01` through `06`).
- [x] Installed specialized agent skills (`verify-quality`, `git-workflow-manager`, `rust-backend-architect`, `nextjs-analytics-ui`, `cybersecurity-auditor`, `comprehensive-researcher`, `web-research-engine`).
- [x] Created zero-dependency empirical research tool (`scripts/research_tool.py`).
- [x] Completed deep technical research on GTM Standard vs. GTM 360 mechanics, limits, and pricing.

---

## 4. Empirical Research Archive
- **GTM Deep Dive**: [docs/research/gtm-analysis.md](file:///home/zoro/Projects/Markov/docs/research/gtm-analysis.md)
  - Breakdown of `gtm.js` vs Server-Side GTM, Consent Mode v2, Tag Zones, 200 KB container limits, $100k+ 360 pricing, and architectural flaws exploited by Markov.

---

## 5. Next Immediate Roadmap
- [ ] **Phase 1**: Scaffold Monorepo (`apps/backend` Cargo workspace, `apps/frontend` Next.js, `packages/tracker` sub-3KB SDK).
- [ ] **Phase 2**: Rust Ingestion Collector & Event Buffer with SeaORM + ClickHouse traits.
- [ ] **Phase 3**: Server-Side Tag Evaluation Engine (Triggers, Variables, Conversions).
- [ ] **Phase 4**: Next.js Analytics Dashboard (Streaming RSC, real-time views).
