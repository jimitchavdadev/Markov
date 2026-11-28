---
name: rust-backend-architect
description: >-
  Guides architecture, implementation, and optimization of the Rust collector,
  tag evaluation engine, and ClickHouse OLAP ingestion pipelines under strict < 200 LOC constraints.
  Use when writing, refactoring, or optimizing Rust backend services.
---

# Rust Backend Architect Skill

Procedures for developing Markov's high-throughput, memory-safe backend services.

## Core Responsibilities
- High-concurrency event ingestion (`apps/backend/collector`).
- ClickHouse bulk writing and table schemas (`apps/backend/storage`).
- Server-side tag execution & webhook forwarding (`apps/backend/tag-engine`).
- Analytical query API for the dashboard (`apps/backend/api`).

## Decomposition Template (< 200 LOC per file)
When introducing a new service or feature, structure files as follows:
- `mod.rs`: Public exports and module visibility (< 50 lines).
- `types.rs`: Serde request/response structs and data models (< 150 lines).
- `handlers.rs`: Axum endpoint handlers and request extraction (< 180 lines).
- `service.rs`: Core domain logic and async channels (< 180 lines).
- `errors.rs`: `thiserror` domain error enums (< 80 lines).

## Clippy & Quality Verification
Always verify against zero warnings:
```bash
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test --workspace
python3 scripts/check_loc.py
```
