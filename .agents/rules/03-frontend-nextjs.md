# Next.js Frontend & Shared UI Engineering Standards

These standards apply to all presentation interfaces in Markov (`apps/frontend/` and shared UI).

## 1. Architectural Role: Presentation Layer Only
- **Zero Direct Database Access**: Never install or import database drivers (`@clickhouse/client`, `pg`, `mysql`, `sqlx`, `sea-orm`).
- **All Compute on Backend**: Frontend only consumes processed, aggregated data from the authenticated Rust backend API.
- **RSC First**: Layouts and pages are React Server Components by default. Push `"use client"` down to interactive leaf components only.

## 2. Reusable Component & UI Library Standards
- **Component-Driven Architecture**: Build modular, presentation-only components with typed props.
- **Cross-Platform Reusability**: Design all components with a shared UI library pattern (Radix UI / shadcn/ui primitives + Tailwind CSS) so components can be directly shared between Next.js web and the upcoming cross-platform Electron desktop application.
- **State Decoupling**: Keep component UI strictly separated from network transport and data fetching logic.
- **Icons**: Use `lucide-react`.

## 3. Security & Header Standards
- Enforce strict Content Security Policy (CSP), HSTS, and frame protections.
- Zero client-side secrets: Never expose private API keys or tokens in environment variables (`NEXT_PUBLIC_` only for safe, public client identifiers).
- Never use `dangerouslySetInnerHTML`.

## 4. File Length Limit (< 200 Lines)
- Every `.tsx`, `.ts`, or CSS file must remain strictly under 200 lines.
- Deconstruct large views into dedicated subcomponents:
  ```text
  components/analytics/
  ├── metrics-card.tsx       # (<100 lines)
  ├── event-table.tsx        # (<180 lines)
  ├── chart-timeline.tsx     # (<150 lines)
  └── types.ts               # (<80 lines)
  ```
- Automated validation: `python3 scripts/check_loc.py` and `python3 scripts/security_audit.py`.
