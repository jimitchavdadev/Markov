# Next.js Frontend Engineering Standards

These standards apply to the Markov dashboard web application (`apps/frontend/`).

## 1. Modern Architecture Principles
- **Next.js App Router**: Use the `app/` directory structure.
- **Server Components by Default**: All components must be React Server Components (RSC) unless interactive hooks (`useState`, `useEffect`, `useCallback`) or browser APIs are strictly needed.
- **Boundary Isolation**: Push `"use client"` as far down the component tree as possible (leaf nodes). Never place `"use client"` on top-level pages or layouts unless absolutely required.

## 2. TypeScript & Styling Guidelines
- Strict TypeScript configuration (`strict: true`, `noImplicitAny: true`).
- Styling: Tailwind CSS utility classes.
- UI Components: Accessible primitives (Radix UI / shadcn/ui pattern).
- Icons: Use `lucide-react`.
- Tables & Charts: TanStack Table for dense analytics tables; lightweight SVG/Canvas charts for event timelines.

## 3. Security & Core Web Vitals
- Implement strict Content Security Policy (CSP).
- Optimize for Core Web Vitals: Largest Contentful Paint (LCP) < 1.2s, Interaction to Next Paint (INP) < 100ms.
- Avoid bulky third-party client dependencies.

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
- Automated validation: `python3 scripts/check_loc.py`.
