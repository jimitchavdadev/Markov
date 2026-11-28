---
name: cybersecurity-auditor
description: >-
  Audits the Markov codebase for security threats, injection vectors, data exfiltration risks,
  leaked credentials, unsafe memory operations, and frontend direct DB leakage.
  Use when reviewing code changes, validating endpoints, or performing security audits.
---

# Cybersecurity Auditor Skill

Automated threat modeling and security posture verification for the Markov codebase.

## Core Audit Phases

### Phase 1: Automated Static Threat Scan
Run the Markov security scanner:
```bash
python3 scripts/security_audit.py
```
Verifies:
- Zero hardcoded API keys, bearer tokens, or private certificates.
- Zero raw SQL format string interpolations (`format!("SELECT ...")`).
- Zero direct database driver imports in `apps/frontend` or `packages/tracker`.
- Zero un-documented `unsafe` blocks in Rust backend code.
- Zero `dangerouslySetInnerHTML` injections in the UI.

### Phase 2: Threat Modeling (OWASP Top 10)
1. **Broken Access Control & Multi-Tenancy**:
   - Verify every query and mutation is strictly filtered by the authenticated user's `site_id`.
   - Ensure tenant boundaries cannot be bypassed via forged query params.
2. **Cryptographic Failures & PII Leakage**:
   - Verify IP addresses are salted and hashed using `blake3` / `sha256` with daily rotating salts.
   - Confirm raw IPs and PII (passwords, emails, card numbers) are never written to disk or logs.
3. **Injection Prevention**:
   - Confirm all relational queries utilize **SeaORM** entities and active models.
   - Confirm all NoSQL/OLAP operations utilize typed repository traits (`EventStore`).
4. **Security Misconfiguration & DoS Protection**:
   - Verify rate limiting is active on the `/api/v1/collect` ingestion endpoint.
   - Verify maximum payload size limits (64 KB) are enforced.
