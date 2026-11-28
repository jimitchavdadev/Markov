# Markov

> A hyperfast, lightweight, and secure replacement for Google Analytics 4 (GA4) & Google Tag Manager (GTM).

## Features
- **Ultra-Fast Edge Tracker**: Sub-3KB client SDK (`markov.js`) with Web Worker & cookieless support.
- **Rust Ingestion Engine**: High-throughput Axum collector buffering events into ClickHouse OLAP.
- **Server-Side Tag Execution**: Eliminate client-side DOM blocking and third-party script bloat.
- **Clean Next.js UI**: Intuitive, clutter-free dashboard with real-time analytics and zero sampling.

## Tech Stack
- **Backend**: Rust (Axum, Tokio, ClickHouse, SQLx, Serde)
- **Frontend**: Next.js (App Router, React 19 Server Components, TypeScript, Tailwind CSS)
- **Database**: ClickHouse (Analytics OLAP) + PostgreSQL/SQLite (Metadata & Tag Configs)

## Codebase Rules
- **Max 200 LOC per file**: Enforced via `python3 scripts/check_loc.py`.
- **Zero Warnings & Zero Errors**: Enforced on all Rust and Next.js builds.
- **Strict Git Branching**:
  - `main`: Protected. Never merge/push without user permission.
  - `staging`: Primary integration branch.
  - `feat/*`: Feature branches.
  - `fix/*`: Bugfix branches.

## Verification
Run all quality gates:
```bash
./scripts/verify.sh
```
