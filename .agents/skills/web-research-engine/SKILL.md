---
name: web-research-engine
description: >-
  Executes comprehensive technical research, package verification, and official documentation
  extraction using built-in web search and the Markov empirical research tool.
  Use when investigating libraries, validating compatibility, or reviewing system design.
---

# Web Research Engine Skill

A native, zero-dependency skill for systematic technical research and empirical verification.

## 1. Research Protocol

### Phase 1: Landscape & Architectural Search
- Use the agent's built-in `search_web` tool to locate official documentation, RFCs, and discussions:
  - Rust ecosystem: `site:docs.rs <crate_name> <API>`
  - Next.js ecosystem: `site:nextjs.org/docs <feature>`
  - Database & OLAP: `clickhouse docs <table_engine>`

### Phase 2: Empirical Package & Version Inspection
Never guess whether a crate, flag, or npm package exists. Use the local research tool:
```bash
# Check latest Rust crate version & docs
python3 scripts/research_tool.py --crate sea-orm

# Check latest Next.js / npm package version
python3 scripts/research_tool.py --npm @tanstack/react-table

# Extract documentation page content
python3 scripts/research_tool.py --fetch https://docs.rs/axum/latest/axum/
```

### Phase 3: Scratchpad Verification
- Before committing code or making architectural assertions, test hypotheses in an isolated scratch file under:
  `<appDataDir>/brain/<conversation-id>/scratch/`

### Phase 4: Structured Reporting
- Present findings with radical transparency:
  - Exact package names and pinned versions.
  - Source links and API signatures verified from official docs.
  - Performance and security trade-offs.
