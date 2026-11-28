# Rust Backend Engineering Standards

These standards apply to all Rust crates in the Markov workspace (`apps/backend/`).

## 1. Safety & Performance Principles
- **Zero-Copy & Memory Efficiency**: Prefer borrowing (`&str`, `&[u8]`) over cloning. Use `Arc<str>` or `bytes::Bytes` for shared immutable payloads.
- **Async Runtime**: Use Tokio. Never perform blocking I/O on the async executor.
- **Zero Panics in Request Handlers**: Never invoke `.unwrap()` or `.expect()` in HTTP handlers or data processing paths. Always return an explicit `Result<T, AppError>`.

## 2. Pluggable ORM & Storage Architecture
- **Relational Metadata**: Use **SeaORM** for all relational entities (Sites, Users, Workspaces, Tag Configs).
- **NoSQL / OLAP Event Stores**: Implement the repository trait pattern (`EventStore`, `AnalyticsStore`) to decouple database implementations (ClickHouse, MongoDB, SQLite).
- **Zero Raw Queries**: No raw SQL string formatting or dynamic concatenation (`format!("SELECT...")`). All queries must use typed query builders or parameterized models.

## 3. Security & Error Handling
- Validate all incoming payloads with strongly typed Serde models.
- Domain errors defined via `thiserror` in libraries, mapped to clean HTTP status codes in Axum.
- Use `tracing` for structured logs (`tracing::info!`, `tracing::error!`). Never log sensitive tokens or PII.

## 4. Module & File Decomposition (< 200 Lines Rule)
- No single `.rs` file may exceed 200 lines.
- Structure complex modules using directories:
  ```text
  collector/
  ├── mod.rs          # Module declarations & public exports (<50 lines)
  ├── handlers.rs     # Axum endpoints & validation (<180 lines)
  ├── models.rs       # Serde DTOs & entities (<150 lines)
  ├── service.rs      # Business logic & buffering (<180 lines)
  ├── repository.rs   # SeaORM & EventStore traits (<150 lines)
  └── errors.rs       # Domain error enums (<80 lines)
  ```
