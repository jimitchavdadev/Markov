# Markov Cybersecurity & Data Protection Standards

Markov must maintain zero-trust security across all services, endpoints, and storage systems.

## 1. Architectural Boundaries & Data Isolation
- **Frontend Isolation**: The Next.js frontend is strictly a presentation layer. It must **never** connect directly to any database (no ClickHouse, Postgres, MySQL, or Mongo drivers in `apps/frontend`).
- **Backend Compute Authority**: All event transformation, metrics aggregation, session collation, and tag routing must occur inside the Rust backend.
- **Tenant Isolation**: Every database interaction and API endpoint must enforce multi-tenant isolation via cryptographic `site_id` scoping to prevent tenant hopping.

## 2. API & Endpoint Security
- **Public Ingestion (`/api/v1/collect`)**:
  - Protected by IP rate limiting (token bucket) to thwart DDoS and spamming.
  - Strict payload size limits (max 64 KB).
  - Strongly typed Serde deserialization: reject unknown fields and malformed payloads without panics.
- **Query & Admin Endpoints (`/api/v1/analytics/*`, `/api/v1/tags/*`)**:
  - Require signed Bearer tokens / HttpOnly session cookies.
  - Constant-time token verification to eliminate timing attack vectors.
  - Generic error responses: never leak internal stack traces, DB error strings, or SQL schema details.

## 3. Database Security & Pluggable ORM
- **Zero Raw Queries**: Never write raw SQL string formatting (`format!("SELECT ...")`) anywhere.
- **Pluggable ORM Architecture**:
  - Relational Metadata (Sites, Users, Tag Rules): Managed exclusively through **SeaORM**.
  - Event OLAP & NoSQL Storage: Abstracted behind type-safe traits (e.g. `EventStore`).
  - Guarantees 100% parameterization and prevents SQL/NoSQL injection vulnerabilities by design.

## 4. Privacy & Anti-Surveillance
- **Cryptographic IP Anonymization**: Client IP addresses are hashed with a daily rotating secret salt (`blake3::hash`). Raw IPs are discarded immediately in memory.
- **Zero PII Storage**: Markov never stores personal names, emails, credit card data, or sensitive user inputs.
