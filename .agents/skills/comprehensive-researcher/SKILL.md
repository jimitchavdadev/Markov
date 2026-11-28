---
name: comprehensive-researcher
description: >-
  Executes systematic web search and deep empirical technical research.
  Cross-references official docs (docs.rs, Next.js, ClickHouse), verifies APIs
  empirically, and eliminates hallucinations. Use when researching architectures,
  benchmarks, library integrations, or troubleshooting complex technical problems.
---

# Comprehensive Researcher Skill

Protocol for systematic, zero-hallucination technical research and web investigation.

## 1. Multi-Source Search Protocol
- **Targeted Querying**: Formulate concise, high-entropy search terms:
  - Rust crates: `site:docs.rs <crate> <type-or-method>`
  - Next.js / React: `next.js app router <topic> official docs`
  - ClickHouse / Databases: `clickhouse docs <engine-or-function>`
- **Source Hierarchy**:
  1. Official documentation & published RFCs / specs.
  2. Source code repositories and verified type definitions.
  3. Official vendor release notes and changelogs.
  4. Secondary tutorials (used only for context, never as ground truth).

## 2. Empirical Verification Gate
- **Zero Guessing**: Never infer API signatures, configuration keys, or library features from intuition.
- **Compiler / Runtime Proof**: Test APIs locally against actual type systems or isolated scratch tests in the `<appDataDir>/brain/<conversation-id>/scratch/` directory before asserting viability.
- **Version Pinning**: Always verify the exact library version in use (`Cargo.toml` or `package.json`) to prevent version mismatch errors.

## 3. Reporting & Synthesis Standard
- State findings with radical transparency: include benchmarks, trade-offs, and security implications.
- If information is ambiguous or undocumented, state the uncertainty bluntly rather than fabricating answers.
- Provide direct markdown links to authoritative sources.
