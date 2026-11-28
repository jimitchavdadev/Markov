---
name: Obsidian Telemetry
colors:
  surface: '#101319'
  surface-dim: '#101319'
  surface-bright: '#363940'
  surface-container-lowest: '#0b0e14'
  surface-container-low: '#191c22'
  surface-container: '#1d2026'
  surface-container-high: '#272a31'
  surface-container-highest: '#32353c'
  on-surface: '#e1e2eb'
  on-surface-variant: '#bbcabf'
  inverse-surface: '#e1e2eb'
  inverse-on-surface: '#2e3037'
  outline: '#86948a'
  outline-variant: '#3c4a42'
  surface-tint: '#4edea3'
  primary: '#4edea3'
  on-primary: '#003824'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#006c49'
  secondary: '#c0c1ff'
  on-secondary: '#1000a9'
  secondary-container: '#3131c0'
  on-secondary-container: '#b0b2ff'
  tertiary: '#4cd7f6'
  on-tertiary: '#003640'
  tertiary-container: '#00b2d0'
  on-tertiary-container: '#003f4b'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#07006c'
  on-secondary-fixed-variant: '#2f2ebe'
  tertiary-fixed: '#acedff'
  tertiary-fixed-dim: '#4cd7f6'
  on-tertiary-fixed: '#001f26'
  on-tertiary-fixed-variant: '#004e5c'
  background: '#101319'
  on-background: '#e1e2eb'
  surface-variant: '#32353c'
typography:
  display-lg: { fontFamily: Geist, fontSize: 32px, fontWeight: '600', lineHeight: 40px, letterSpacing: -0.03em }
  headline-md: { fontFamily: Geist, fontSize: 20px, fontWeight: '600', lineHeight: 28px, letterSpacing: -0.02em }
  headline-sm: { fontFamily: Geist, fontSize: 15px, fontWeight: '600', lineHeight: 22px, letterSpacing: -0.01em }
  body-default: { fontFamily: Inter, fontSize: 13px, fontWeight: '400', lineHeight: 20px, letterSpacing: -0.005em }
  body-emphasis: { fontFamily: Inter, fontSize: 13px, fontWeight: '500', lineHeight: 20px, letterSpacing: -0.005em }
  body-muted: { fontFamily: Inter, fontSize: 12px, fontWeight: '400', lineHeight: 18px, letterSpacing: 0em }
  code-default: { fontFamily: JetBrains Mono, fontSize: 12px, fontWeight: '400', lineHeight: 18px, letterSpacing: -0.01em }
  code-compact: { fontFamily: JetBrains Mono, fontSize: 11px, fontWeight: '400', lineHeight: 16px, letterSpacing: 0em }
  label-caps: { fontFamily: JetBrains Mono, fontSize: 10px, fontWeight: '600', lineHeight: 14px, letterSpacing: 0.06em }
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 0.75rem
  gutter-desktop: 1rem
  margin: 1rem
  margin-desktop: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
---

## Brand & Style
The brand voice is hyper-engineered, surgical, and unapologetically technical. It targets data engineers, privacy officers, and technical growth teams who demand absolute sovereignty over their telemetry stream without sacrificing analytical fidelity. The UI balances technical density with effortless scanability, invoking the precision of a low-latency monitoring terminal alongside the polish of modern developer platforms like Linear and Supabase.

The design movement is **Technical Minimalist Dark Density**: a high-craft dark mode constructed on deep obsidian-zinc canvas tiers, hairline boundary strokes (1px), subtle structural grid geometry, and laser-accurate chromatic accents. Glowing telemetry dots, live sparklines, and monospace data matrices communicate instantaneous edge processing and complete data ownership.

## Colors
The palette leverages a deep obsidian and zinc spectrum to minimize ocular fatigue while providing maximum contrast for telemetry visualization:

- **Canvas & Surface Tier:**
  - `canvas-base`: `#090A0F` (ultra-deep pitch for structural backdrops)
  - `surface-subtle`: `#0E1117` (primary panels and table backdrops)
  - `surface-elevated`: `#161B22` (popovers, flyouts, code payload blocks)
  - `surface-hover`: `#1F242C` (state hover highlights)
- **Hairline Strokes & Borders:**
  - `border-subtle`: `#21262D` (panel containment and divider lines)
  - `border-strong`: `#30363D` (active targets, interactive field boundaries, focused rows)
  - `border-accent`: `rgba(16, 185, 129, 0.4)` (live pulse highlight)
- **Chromatics & Functional Semantics:**
  - **Electric Emerald (`#10B981`) & Cyan (`#06B6D4`):** Live streaming ingestion, healthy pipeline contracts, validated SSL endpoints, and real-time active user nodes.
  - **Indigo & Electric Violet (`#6366F1`, `#8B5CF6`):** Server-side transformation pipelines, webhook orchestration, tag routing logic, and identity resolution rules.
  - **Amber (`#F59E0B`):** Dry-run simulations, client-side payload drops, rate-limit warnings, and ad-blocker fallback fallbacks.
  - **Crimson (`#EF4444`):** Dropped payloads, schema validation mismatches, and dead ingestion workers.

## Typography
The system enforces strict structural roles across its three font families:
- **Geist:** Reserved for high-level dashboard metrics, container titles, panel headers, and modal alerts. High tracking compression (`-0.02em` to `-0.03em`) produces a modern product aesthetic.
- **Inter:** The functional workhorse for body descriptions, contextual instructions, form labels, and general dashboard navigation. Set intentionally compact at `12px` and `13px` to honor high density without sacrificing legibility.
- **JetBrains Mono:** Dedicated to computational truth: JSON schema previewers, cURL ingestion tokens, event payload properties, latency metrics (`12ms`), timestamp logs, breadcrumb paths, and micro status chips. All numerical table data is rendered with tabular numbers (`tnum`).

## Layout & Spacing
A fluid 12-column terminal grid governed by compact 4px baseline increments. Content efficiency is paramount:
- **Canvas Division:** Layout relies on persistent collapsible icon/tree sidebars (`240px` expanded, `56px` rail), an interactive secondary inspector drawer (`360px` or `480px` split pane for raw payload debugging), and a fluid content frame.
- **Data Densities:** Table rows enforce strict heights: `32px` in compact mode (live ingestion feed), `40px` in standard mode (event schema catalog).
- **Responsive Adaptations:**
  - **Mobile (<768px):** Collapses telemetry matrices into stacked vertical stream cards, converts sidebars to drawer overlays, and hides micro-sparkline charts in favor of single aggregate metrics.
  - **Desktop (>=1280px):** Unlocks side-by-side terminal comparison (client request vs. server-side dispatched tag) with fixed-width gutter separation.

## Elevation & Depth
Depth is created through strict structural contrast rather than heavy drop shadows:
- **Flat Border Geometry:** Elevation is communicated first by background shifts (`#090A0F` base to `#0E1117` panel to `#161B22` popover) separated by 1px solid borders (`#21262D`).
- **Precision Laser Glow:** Critical active components (such as live ingestion indicators or pipeline nodes) emit tight, low-spread ambient glows: `box-shadow: 0 0 12px rgba(16, 185, 129, 0.25)`.
- **Flyouts & Command Palettes:** High-index elements (`z-index: 50`) utilize a hard dark backdrop `#161B22`, reinforced with a razor-thin top highlight `inset 0 1px 0 rgba(255, 255, 255, 0.08)`, a `#30363D` border, and an ambient falloff of `0 16px 32px -8px rgba(0, 0, 0, 0.6)`.

## Shapes
Geometry is disciplined and compact, maintaining a modern software aesthetic without rounded bubble visual tropes:
- Base components (buttons, input fields, badges, code blocks) adhere to `roundedness: 1` (`0.25rem` / `4px`).
- Larger modal surfaces, telemetry charts, and master card panels scale strictly to `rounded-lg` (`0.5rem` / `8px`).
- Pill shapes are reserved exclusively for live connection indicator dots and persona switch knobs.

## Components
### Dual-Persona Switch (Developer Mode vs. Marketer UI)
A segmented, 28px tall pill toggle located in the global header:
- Inactive states blend into the header with muted labels (`#8B949E`).
- Active Developer Mode activates an Indigo backplate with a Monospace label (`<DEV/>`), revealing event schema types, memory/CPU overhead, and cURL snippets.
- Active Marketer Mode slides to an Emerald backplate (`TRACK`), simplifying raw JSON into human-readable triggers, conversion goals, and source attribution paths.

### Buttons & Interactive Controls
- **Primary:** High-density emerald background (`#10B981`), black text (`#000000`) at 600 weight, 28px height, 4px border radius. Hover adds subtle brightness.
- **Secondary / Ghost:** `#161B22` container with `1px solid #21262D` border, text in `#C9D1D9`. Hover transitions border to `#30363D` and text to `#FFFFFF`.
- **Destructive:** Deep transparent red with crimson border (`#EF4444` at 30%) and `#FCA5A5` text.

### Telemetry Status Chips
Monospace badges measuring 20px in height with an internal 6px status orb:
- **Live/Verified:** Emerald background (`rgba(16, 185, 129, 0.1)`), Emerald border (`rgba(16, 185, 129, 0.3)`), with an emerald pulsing center ring.
- **Simulated/Testing:** Amber background (`rgba(245, 158, 11, 0.1)`), Amber border (`rgba(245, 158, 11, 0.3)`).
- **Transformation Pipeline:** Indigo background (`rgba(99, 102, 241, 0.1)`), Indigo border (`rgba(99, 102, 241, 0.3)`).

### High-Density Data Tables
- Headers set in `label-caps` typography (`JetBrains Mono`, 10px, uppercase, `#8B949E`), with 32px height and bottom border `#21262D`.
- Cells padded at `4px 8px`. Alternating rows preserve `#0E1117` with hover highlighting to `#161B22`.
- Numeric columns right-aligned, rendering sparkline micro-charts directly inside throughput columns (24px height SVG polyline, no axes).

### Collapsible Code & JSON Inspection Panels
- Container: `#090A0F` embedded in an `#0E1117` card with a top header carrying property keys, payload size (`1.4 KB`), and a one-click copy button.
- Syntax highlighting uses the brand palette: keys in `#06B6D4`, strings in `#10B981`, booleans and numbers in `#F59E0B`, null values in `#6366F1`.

### Input Fields & Tag Rules Editor
- Standard input height: 30px, background `#090A0F`, border `1px solid #21262D`.
- Focus state removes default outline and introduces `1px solid #10B981` with an interior glow of `0 0 0 1px #10B981`.
- Rule logic blocks connect via 1px dashed Indigo vertical guide rails with inset badge labels ("AND" / "OR").