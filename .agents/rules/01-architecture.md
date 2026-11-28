# Markov Architecture & System Design

Markov is a high-throughput, privacy-first web analytics and edge tag management platform designed to replace Google Analytics 4 (GA4) and Google Tag Manager (GTM).

## 1. High-Level Architecture
```text
[ Browser / App Client ]
       │  (Lightweight tracker <3KB / Web Worker)
       ▼
[ Markov Ingestion & API ] (Rust / Axum)
       │  (Rate limit, IP anonymization, Serde validation)
       ├───────────────────────────────────────────┐
       ▼ (Pluggable EventStore Trait)              ▼ (SeaORM Layer)
[ OLAP / NoSQL Database ]                  [ Relational Metadata DB ]
  (ClickHouse / MongoDB / Document)          (Postgres / MySQL / SQLite)
       │
       ▼ (Secure Internal API / Aggregated DTOs Only)
[ Next.js Dashboard UI ]  <-- Presentation ONLY (Zero Direct DB Access)
```

## 2. Component Specifications

### A. Client Tracker (`packages/tracker`)
- Pure TypeScript, bundled size < 3KB.
- Zero-dependency, supports `navigator.sendBeacon` and fallback `fetch`.
- Cookieless by default (session hashes reset daily).

### B. Ingestion & Compute Engine (`apps/backend`)
- High-concurrency event ingestion: validates payloads, hashes IPs with daily salt, and buffers events.
- Performs all data aggregation, sessionization, and metrics processing on the backend.
- Server-side tag execution: dispatches conversion webhooks without client DOM lag.

### C. Pluggable Storage & ORM Architecture
- **Metadata & Configs**: Managed via **SeaORM** (type-safe active models for Postgres, MySQL, SQLite).
- **Event Storage**: Columnar OLAP (ClickHouse) and NoSQL stores accessed via strongly typed repository traits (`EventStore`).
- **Zero Raw Queries**: All database operations are fully parameterized and typed.

### D. Presentation Layer (`apps/frontend`)
- Next.js App Router with React Server Components.
- Strictly a presentation layer: displays aggregated data delivered by the Rust backend API.
- Zero database credentials or drivers in the frontend repository.
