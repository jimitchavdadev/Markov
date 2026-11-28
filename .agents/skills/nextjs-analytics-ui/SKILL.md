---
name: nextjs-analytics-ui
description: >-
  Guides development of the hyperfast Next.js analytics dashboard and visual tag manager.
  Enforces React Server Components, Tailwind CSS, TanStack Table, and strict < 200 LOC per file.
  Use when creating or modifying frontend pages, components, and data visualizations.
---

# Next.js Analytics UI Skill

Procedures for building Markov's lightning-fast, intuitive analytics dashboard and tag manager.

## Core Directives
1. **RSC First**:
   - Layouts, pages, and data containers must remain Server Components.
   - Use `"use client"` exclusively for interactive leaf elements (filters, pickers, tag editors).
2. **Hyperfast Performance**:
   - Minimal client JavaScript footprint.
   - Streaming analytics cards with React `Suspense` and skeletons.
   - Fast TanStack Table integration for event exploration.
3. **Component Decomposition (< 200 LOC)**:
   - Split complex dashboard screens into dedicated components under `components/<domain>/`.
   - Extract state management hooks to `hooks/use-<domain>.ts` (< 120 lines).
   - Place TypeScript interfaces in `types/` (< 100 lines).

## Verification Command
```bash
pnpm lint && pnpm typecheck
python3 scripts/check_loc.py
```
