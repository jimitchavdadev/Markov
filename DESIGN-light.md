---
name: Markov Precision Engine
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#3d4a42'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#6d7a72'
  outline-variant: '#bccac0'
  surface-tint: '#006c4a'
  primary: '#006948'
  on-primary: '#ffffff'
  primary-container: '#00855d'
  on-primary-container: '#f5fff7'
  inverse-primary: '#68dba9'
  secondary: '#4b41e1'
  on-secondary: '#ffffff'
  secondary-container: '#645efb'
  on-secondary-container: '#fffbff'
  tertiary: '#6b38d4'
  on-tertiary: '#ffffff'
  tertiary-container: '#8455ef'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#85f8c4'
  primary-fixed-dim: '#68dba9'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#005137'
  secondary-fixed: '#e2dfff'
  secondary-fixed-dim: '#c3c0ff'
  on-secondary-fixed: '#0f0069'
  on-secondary-fixed-variant: '#3323cc'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-lg: { fontFamily: Geist, fontSize: 36px, fontWeight: '600', lineHeight: 44px, letterSpacing: -0.03em }
  display-lg-mobile: { fontFamily: Geist, fontSize: 28px, fontWeight: '600', lineHeight: 36px, letterSpacing: -0.02em }
  headline-lg: { fontFamily: Geist, fontSize: 24px, fontWeight: '600', lineHeight: 32px, letterSpacing: -0.02em }
  headline-md: { fontFamily: Geist, fontSize: 20px, fontWeight: '600', lineHeight: 28px, letterSpacing: -0.015em }
  headline-sm: { fontFamily: Geist, fontSize: 16px, fontWeight: '600', lineHeight: 24px, letterSpacing: -0.01em }
  body-lg: { fontFamily: Geist, fontSize: 15px, fontWeight: '400', lineHeight: 22px, letterSpacing: -0.005em }
  body-md: { fontFamily: Geist, fontSize: 13px, fontWeight: '400', lineHeight: 18px, letterSpacing: 0em }
  body-sm: { fontFamily: Geist, fontSize: 12px, fontWeight: '400', lineHeight: 16px, letterSpacing: 0em }
  mono-lg: { fontFamily: JetBrains Mono, fontSize: 13px, fontWeight: '500', lineHeight: 18px, letterSpacing: -0.01em }
  mono-md: { fontFamily: JetBrains Mono, fontSize: 12px, fontWeight: '400', lineHeight: 16px, letterSpacing: 0em }
  mono-sm: { fontFamily: JetBrains Mono, fontSize: 11px, fontWeight: '400', lineHeight: 14px, letterSpacing: 0.02em }
  label-caps: { fontFamily: JetBrains Mono, fontSize: 10px, fontWeight: '600', lineHeight: 14px, letterSpacing: 0.08em }
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-compact: 0.5rem
  margin: 1.5rem
  margin-mobile: 1rem
  space-2xs: 0.125rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
  space-2xl: 2rem
---

## Brand & Style

This design system is engineered for low-latency edge observability, real-time Markov-chain telemetry analysis, and enterprise tag orchestration. The visual demeanor balances surgical developer utility with modern high-contrast clarity.

### Aesthetics & Design Movement
- **Movement:** High-Density Technical Modernism. Crisp, structural lines, absolute typographical hierarchy, and tactile functional micro-states.
- **Tone:** Methodical, hyper-crisp, reliable, and mathematically precise.
- **Visual Weight:** Ultra-clean light mode canvas with intentional, high-contrast ink contrast and purposeful neon-precision semantic accents.
- **Experience:** Information-dense without clutter. Every pixel, border, and status indicator serves to minimize time-to-insight for systems engineers and edge-network architects.

## Colors

The palette leverages a pristine lab-grade surface layer paired with deep slate and midnight carbon for maximum optical legibility during high-velocity data analysis.

### Roles & Intent
- **Primary (`#059669` / `#10B981`):** Precision Emerald. Signifies live streaming health, real-time edge runtime confirmation, and stable Markov-state transitions.
- **Secondary (`#4F46E5` / `#3B82F6`):** Electric Indigo. Dedicated to developer contracts, API schema configurations, payload validations, and code-level anchors.
- **Tertiary (`#8B5CF6`):** Edge Violet. Highlights tag orchestration pipelines, trigger dispatches, distributed routing logic, and speculative thread markers.
- **Neutral (`#0F172A` / `#334155` / `#64748B`):** Deep Slate Ink scale. Engineered for maximum contrast against pale slate foundations without the harshness of pure black.
- **Surfaces (`#FFFFFF`, `#F8FAFC`, `#F1F5F9`, `#E2E8F0`):** High-cadence light structural tiers that cleanly frame data tables, metric matrices, and continuous log streams.

## Typography

Typography establishes systematic tabular discipline. Geist provides a neutral, sharp structural canvas for headlines and interfaces, while JetBrains Mono anchors all telemetry streams, state vectors, memory offsets, and edge rules.

- **Tabular Figures:** Numbers across all typographic levels must have tabular lining enabled (`font-variant-numeric: tabular-nums`) to prevent optical shifting during live metrics updates.
- **Micro Labels:** `label-caps` must strictly be set in uppercase for table headers, status indicators, and payload flags.
- **Hierarchy:** High weight contrasts (400 to 600) ensure instant scanning across complex edge runtime parameters without relying solely on color changes.

## Layout & Spacing

The layout is built upon an adjustable fluid-grid architecture calibrated for continuous operational views, multi-split panes, and deep telemetry traces.

### Structural Framework
- **Desktop (>= 1280px):** 12-column variable fluid grid with fixed collapsible side navigation (240px wide or 56px icon rail). Uses a 16px (`1rem`) gutter for clean separation of dense data cards.
- **Tablet (768px - 1279px):** 8-column layout with 16px gutter; side panels reflow to slide-over drawers or stacked tabs.
- **Mobile (< 768px):** 4-column layout with 8px (`0.5rem`) compact gutters and 16px canvas margins. Multi-metric tables automatically switch to horizontal scroll wrappers or stacked detail strips.

### Density Philosophy
- Base layout rhythm follows a strict 4px sub-grid.
- Component padding strictly prefers `space-xs` and `space-sm` for high-density tools, preserving critical screen real estate for concurrent telemetry streams.

## Elevation & Depth

This design system rejects deep blur drop shadows and faux skeuomorphic extrusions. It relies on architectural planar surfaces, razor-thin borders, and low-opacity atmospheric elevation.

### Structural Stratification
- **Canvas Base (`#F8FAFC`):** The primary operating canvas. All master work surfaces reside here.
- **Surface Level 1 (`#FFFFFF`):** Work panels, telemetry tables, code canvases, and primary cards. Defined with a single crisp border (`1px solid #E2E8F0`).
- **Surface Level 2 (`#F1F5F9`):** Sub-elements inside panels, table header strips, code block backdrops, and hover states.
- **Overlays & Modals (`#FFFFFF` with `#0F172A` scrim):** Modals and context menus feature an engineered micro-elevation: `0 4px 12px -2px rgba(15, 23, 42, 0.08), 0 1px 3px 0 rgba(15, 23, 42, 0.04)` surrounded by a structural border (`1px solid #CBD5E1`).
- **State Emittance:** Interactive active states and focused telemetry channels never use soft spread halos; they use a crisp, offset outline: `0 0 0 2px #FFFFFF, 0 0 0 4px #4F46E5`.

## Shapes

The shape vocabulary is precise, industrial, and compact. Curvature is kept low to retain an authentic developer terminal sensibility while feeling unmistakably modern.

- **Base Corner Radius (0.25rem / 4px):** Form fields, action buttons, table cell wrappers, search filters, and chips.
- **Large Corner Radius (0.5rem / 8px):** Metric container cards, log monitors, and code view panes.
- **Extra Large Corner Radius (0.75rem / 12px):** Dedicated only to standalone application modals, system popouts, and slide-in panels.
- **Pill Exceptions:** Live heartbeat pings and status notification pips utilize continuous 9999px pill geometry to contrast distinctly with rectangular structural containers.

## Components

### Buttons & Trigger Controls
- **Primary (Emerald Action):** Solid `#059669` fill with white text (`#FFFFFF`), 4px border radius, 32px height for standard density, 26px for micro-compact toolbars. Hover transitions to `#047857`. Focus ring: 2px offset in `#059669`.
- **Secondary (Code/Dev Anchor):** Solid `#4F46E5` fill with white text for compilation and push actions. Hover transitions to `#4338CA`.
- **Outline / Ghost:** Transparent background with `1px solid #E2E8F0`, `#0F172A` text. On hover, background shifts to `#F1F5F9` and border darkens to `#CBD5E1`.
- **Monospace Action:** For raw payloads and terminal clearing, rendered in `mono-md` with subtle square icon anchors.

### Chips & Telemetry Status Badges
- **Live Stream Pill:** Background `#ECFDF5`, text `#065F46`, border `1px solid #A7F3D0`. Includes a 6px pulsing emerald indicator dot (`#10B981`).
- **Contract / Schema Chip:** Background `#EEF2FF`, text `#3730A3`, border `1px solid #C7D2FE`, font `mono-sm`.
- **Tag Engine Trigger Badge:** Background `#F5F3FF`, text `#5B21B6`, border `1px solid #DDD6FE`.
- **Degraded / Stalled State:** Background `#FFFBEB`, text `#92400E`, border `1px solid #FDE68A`.

### Tables & Log Stream Grids
- **Header:** Background `#F8FAFC`, uppercase `label-caps` font, bottom border `1px solid #CBD5E1`. Vertical height strictly locked to 32px.
- **Rows:** Alternating subtle hover state (`#F8FAFC`), base background `#FFFFFF`, bottom border `1px solid #E2E8F0`. Row heights: 36px (dense mode) or 44px (default).
- **Log Stream Cell:** JetBrains Mono (`mono-md`), no text clipping, monospaced timestamp in `#64748B`, payload payload segment with keyword highlighting for JSON keys.

### Form Inputs & Query Fields
- **Base Style:** Background `#FFFFFF`, border `1px solid #CBD5E1`, text `#0F172A`, placeholder `#94A3B8`.
- **Dimensions:** 32px height, 8px horizontal padding, font `body-md` or `mono-md`.
- **Filter Syntax Input:** Includes leading syntax-type chip (e.g., `tag:`, `origin:`, `p99:`) embedded directly into the input container with a zero-radius join.

### Checkboxes & Radios
- **Geometry:** 14px x 14px square with 2px border radius for checkboxes; 14px circle for radios.
- **Unchecked:** Border `1px solid #94A3B8`, background `#FFFFFF`.
- **Checked:** Background `#059669` or `#4F46E5` based on context, border color matching the background, with a crisp 1.5px white checkmark icon.

### Cards & Container Panels
- **Framing:** Flat `#FFFFFF` surface with `1px solid #E2E8F0`. No ambient drop shadow on static views.
- **Card Header Strip:** Optional `#F8FAFC` top strip (36px high) with integrated status pill, metadata tag, and utility menu icon button.
- **Interactive State:** If clickable, hover transitions the border to `#94A3B8` with an immediate cursor shift; zero layout bounce.

### Edge-Specific Specialized Components
- **Markov State Graph Node:** Pill-like node with a `1px solid #CBD5E1` boundary, `#FFFFFF` interior, dynamic probability percentage printed in `mono-sm`, and vector stroke connection lines in `#64748B`.
- **Payload Inspector:** Split-pane JSON view with line numbers (`#94A3B8`), collapsible syntax brackets, copy-to-clipboard micro action anchored at top-right, and syntax highlights using `#059669` (strings), `#4F46E5` (keys), and `#8B5CF6` (values/booleans).