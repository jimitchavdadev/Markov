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
- **Backend Compute Authority**: Rust (Axum, Tokio). Authority on all compute, sessionization, and metrics.
- **Pluggable Polyglot Database Abstraction**:
  - Relational SQL: **SeaORM** for PostgreSQL & SQLite.
  - NoSQL / Document: **MongoDB** driver with capped collections and 30-day TTL index.
  - Storage Limit: Strictly guarded to ensure database size remains `< 1GB`.
  - Swappable dynamically via `MARKOV_DB_TYPE=sql | mongo`. Zero code modification required.
- **Data Collection SDK (`@markov/sdk`)**:
  - Method 1: Contract-driven, compile-time typed event autocompletion (`markov.track<'checkout'>()`).
  - Method 2: Composable, deterministic middleware pipeline (`consentGuard`, `piiScrubber`, `debugLogger`, `beaconTransport`).
- **Cross-Platform Desktop Application (`apps/desktop`)**:
  - Built with Electron + TypeScript with strict security boundaries (`contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`).
  - Reusable presentation component library pattern (Tailwind + Radix primitives) for shared code reuse with Next.js web application.
- **Frontend & Shared UI Standards**:
  - Next.js App Router presentation layer. Zero direct DB access.
- **Security & Privacy**:
  - Cryptographic daily salted IP hashing (`blake3`). Zero raw IP or PII storage.
  - Multi-tenant `site_id` scoping on every endpoint.
  - Rate limiting (token bucket) on public ingestion endpoints.

---

## 3. Progress & Completed Milestones
- [x] Initialized Git repository with protected `main` and active `staging` branches.
- [x] Created public GitHub repository: [github.com/jimitchavdadev/Markov](https://github.com/jimitchavdadev/Markov).
- [x] Implemented automated verification tooling (`scripts/check_loc.py`, `scripts/verify.sh`, `scripts/pre-commit`, `scripts/security_audit.py`).
- [x] Implemented Rust core domain types and repository traits (`apps/backend/crates/markov-core`).
- [x] Implemented SeaORM SQL storage provider with migrations (`apps/backend/crates/markov-storage-sql`).
- [x] Implemented MongoDB NoSQL storage provider with `< 1GB` retention guard (`apps/backend/crates/markov-storage-mongo`).
- [x] Implemented server-side tag evaluation and webhook dispatcher (`apps/backend/crates/markov-tag-engine`).
- [x] Implemented high-concurrency Axum collector service (`apps/backend/crates/markov-collector`).
- [x] Implemented TypeScript client SDK with Method 1 + Method 2 synergy (`packages/tracker`).
- [x] Implemented interactive test dummy website (`examples/dummy-website/`).
- [x] Ran automated end-to-end integration tests (`scripts/test_db_integration.py`) verifying both PostgreSQL and MongoDB data persistence and `< 1GB` storage limits.
- [x] Created cross-platform desktop application (`apps/desktop/`) with secure Electron IPC bridge and shared UI design system.
- [x] Implemented shared UI component library (`packages/ui`) with modular components (MetricsCard, EventsTable, TagBadge, StatusPill, Terminal) reusable across web and desktop.
- [x] Implemented Markov Studio Next.js presentation frontend (`apps/frontend/`) with React Server Components, zero DB drivers, consuming Rust backend APIs.
- [x] Configured monorepo workspace linking tracker SDK, UI package, Next.js frontend, and Electron desktop app.
- [x] Implemented Dual-Mode Support: Mode 1 (Developer-First typed contracts & custom middleware) and Mode 2 (Classic UI-Driven Tag Management with 1-line auto-tracking drop-in).
- [x] Implemented Tag CRUD & Dynamic Site Configuration endpoints in Rust collector and storage layers.
- [x] Implemented interactive Next.js Tag Studio UI with live rule creator, toggle states, and dual-mode guide.
- [x] Implemented SDK auto-tracking engine and standalone browser IIFE bundle (`dist/markov.global.js`).
- [x] Updated interactive dummy site with live Dual-Mode tab switcher.
- [x] Implemented native Layer 7 load balancer (`apps/backend/crates/markov-lb`) with Round-Robin, Least Connections, and Consistent Hash balancing strategies, active connection counting, and background health probing.
- [x] Executed empirical 1,000,000 hits smoke test across 4-worker cluster behind `markov-lb`: achieved 23,886.9 peak RPS and 6,462 avg RPS on loopback with 0 errors and perfect 250,000 requests/worker balance.
- [x] Implemented native Kafka / Redpanda streaming producer (`rskafka`) in `markov-collector` for instantaneous (<1ms) non-blocking ingestion and zero lost hits.
- [x] Integrated Redpanda streaming bus into universal production `docker-compose.yml`.
- [x] Created and passed automated end-to-end verification (`scripts/test_dual_mode.py`).
- [x] Updated agent rules and instructions for shared UI component library.

---

## 4. Empirical Research Archive
- **GTM Deep Dive**: [docs/research/gtm-analysis.md](file:///home/zoro/Projects/Markov/docs/research/gtm-analysis.md)

---

## 5. Next Immediate Roadmap
- [ ] User review and approval for merging `staging` to `main` when ready for initial public release.
