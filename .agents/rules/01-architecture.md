# Markov Architecture & System Design

Markov is a high-throughput, privacy-first web analytics and edge tag management platform designed to replace Google Analytics 4 (GA4) and Google Tag Manager (GTM).

## 1. High-Level Architecture
```text
[ Browser / App Client ]
       │  (Lightweight tracker <3KB / Web Worker)
       ▼
[ Markov Collector ] (Rust / Axum)
       │  (IP anonymization, UA parsing, geo-lookup, validation)
       ├─────────────────────────┐
       ▼ (Async Batch Insert)    ▼ (Server-Side Tag Engine)
[ ClickHouse OLAP ]      [ External Destinations ]
  (Raw & Aggregated)       (Meta, TikTok, Google Ads, Webhooks)
       │
       ▼ (Fast Analytical Queries)
[ Next.js Dashboard UI ]
```

## 2. Component Specifications

### A. Client Tracker (`packages/tracker`)
- Pure TypeScript, bundled size < 3KB.
- Zero-dependency, supports `navigator.sendBeacon` and fallback `fetch`.
- Cookieless by default (session hashes reset daily).
- Tag evaluation offloaded to Web Workers or server-side to avoid main-thread UI blocking.

### B. Ingestion & Collector Service (`apps/backend/collector`)
- Built in Rust using `axum` and `tokio`.
- High-concurrency event ingestion: validates event payloads, generates cryptographically salted daily visitor hashes, and buffers events in memory.
- Performs async bulk inserts into ClickHouse (e.g. batch size: 5,000 events or 1-second timeout).

### C. Analytical Storage (`ClickHouse`)
- Columnar MergeTree tables partitioned by month (`toYYYYMM(timestamp)`).
- Primary keys ordered by `(site_id, timestamp, event_name)`.
- Eliminates GA4 data sampling: 100% precision with sub-second query response times.

### D. Tag Management Engine (`apps/backend/tag-engine`)
- Replaces GTM client-side script bloat.
- Evaluates triggers (Pageview, Click, Custom Event) and variables.
- Executes server-side conversions and webhooks without exposing user devices to heavy third-party SDKs.

### E. Dashboard Application (`apps/frontend`)
- Next.js App Router with React Server Components.
- Intuitive, clutter-free UI with instant page transitions and streaming charts.
- Direct typed analytical queries against the query layer.
