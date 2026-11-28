# Rust Backend Engineering Standards

These standards apply to all Rust crates in the Markov workspace (`apps/backend/`).

## 1. Safety & Performance Principles
- **Zero-Copy & Memory Efficiency**: Prefer borrowing (`&str`, `&[u8]`) over cloning. Use `Arc<str>` or `bytes::Bytes` for shared immutable payloads.
- **Async Runtime**: Use Tokio. Never perform blocking I/O (file system, blocking DNS, synchronous DB calls) on the async executor. Offload to `tokio::task::spawn_blocking` if unavoidable.
- **Zero Panics in Request Handlers**: Never invoke `.unwrap()` or `.expect()` in HTTP handlers or data processing paths. Always return an explicit `Result<T, AppError>`.

## 2. Code Quality & Lints
Every Rust crate must adhere to strict compiler and clippy checks:
```bash
cargo clippy --workspace --all-targets --all-features -- -D warnings
```
- Warnings are treated as hard errors.
- Unused variables, dead code, or unformatted files (`cargo fmt --check`) are not permitted.

## 3. Error Handling Architecture
- Define domain error enums using `thiserror` in internal crates.
- Map domain errors cleanly to HTTP status codes in Axum handler layers.
- Use `tracing` for structured logs (`tracing::info!`, `tracing::error!`). Never use `println!` in production code.

## 4. Module & File Decomposition (< 200 Lines Rule)
- No single `.rs` file may exceed 200 lines.
- Structure complex modules using directories:
  ```text
  collector/
  ├── mod.rs          # Module declarations & public exports (<50 lines)
  ├── handlers.rs     # HTTP route endpoints (<180 lines)
  ├── models.rs       # Serde request/response structs (<150 lines)
  ├── service.rs      # Business logic & buffering (<180 lines)
  └── errors.rs       # Domain error enums (<80 lines)
  ```
