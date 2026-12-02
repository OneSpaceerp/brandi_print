---
title: Brandi Print Design Bible & Token Documentation
description: Complete OKLCH Three-Tier Token Reference, Usage Guidelines, Accessibility Contrast Matrix, and Component Specifications
---

# Brandi Print — Design Bible & Developer Token Reference

Built using `design-system-creator` (Three-Tier OKLCH Token Architecture) and `design-system-documenter` (Usage, Do/Don't, and WCAG Verification).

## 1. Three-Tier OKLCH Architecture

All visual styling flows strictly through three semantic layers so light/dark studio appearances and print-finish simulations stay consistent across the entire application and capabilities slide deck:

```css
:root {
  /* Tier 1: Primitive (Perceptually Uniform OKLCH extracted from logo.png) */
  --oklch-cobalt-500: oklch(38.8% 0.198 261.5); /* #0138A6 Brandi Royal Cobalt */
  --oklch-cobalt-800: oklch(20.6% 0.098 263.8); /* #021545 B-01 Visor Midnight */
  --oklch-solar-500:  oklch(85.2% 0.176 89.2);  /* #FDC803 Print Solar Gold */
  --oklch-solar-700:  oklch(53.0% 0.125 84.0);  /* #8F6800 Accessible Ink Amber */
  --oklch-paper-100:  oklch(98.5% 0.007 256.0); /* #F8FAFE Uncoated Cotton Canvas */

  /* Tier 2: Semantic (Purpose-Driven Roles) */
  --color-primary: var(--oklch-cobalt-500);
  --color-secondary: var(--oklch-cobalt-800);
  --color-accent: var(--oklch-solar-500);
  --color-accent-text: var(--oklch-solar-700);
  --color-canvas: var(--oklch-paper-100);

  /* Tier 3: Component (Specific Surface & Control Contracts) */
  --btn-primary-bg: var(--color-primary);
  --visor-pill-bg: var(--color-secondary);
  --foil-shimmer-stop: var(--color-accent);
}
```

## 2. Token Reference Table ("When Do I Use This?")

| Token | Hex / OKLCH | When to Use | Do NOT Use For | WCAG Verification |
|-------|-------------|-------------|----------------|-------------------|
| `--color-primary` | `#0138A6` / `oklch(38.8% 0.198 261.5)` | Primary CTAs, active configurator selection, registration crosshairs | Full-screen backgrounds or error alerts | **9.82:1** on `#FFFFFF` (AAA) |
| `--color-secondary` | `#021545` / `oklch(20.6% 0.098 263.8)` | Display headlines, B-01 OLED visor, dark showcase sections | Subtle dividers (too stark) | **16.92:1** on `#FFFFFF` (AAA) |
| `--color-accent` | `#FDC803` / `oklch(85.2% 0.176 89.2)` | Gold foil finish simulation, orbital arcs, high-emphasis badges with `#021545` text | Body text or white-label text on yellow | **11.95:1** paired with `#021545` (AAA) |
| `--color-accent-text` | `#8F6800` / `oklch(53.0% 0.125 84.0)` | Eyebrow labels & gold status text on light cotton surfaces | Large button fills | **5.12:1** on `#FFFFFF` (AA) |
| `--color-success` | `#1F7A6E` / `oklch(52.4% 0.088 182.0)` | 300 DPI preflight pass, local-first auto-save badge | Generic decorative icons | **5.18:1** on `#FFFFFF` (AA) |
| `--color-error` | `#B8523B` / `oklch(52.8% 0.138 32.0)` | Calm, non-shaming inline validation messages | Flashing banners or punitive alerts | **4.85:1** on `#FFFFFF` (AA) |

## 3. Liquid Glass & Material Rules (`apple-design` Compliance)

- **Functional Layer Only**: `backdrop-filter: blur(24px) saturate(1.4)` is applied **exclusively** to the floating top navigation bar and floating B-01 Concierge Drawer—never to content cards, pricing tables, or print proof canvases.
- **Accessibility Fallbacks**: Automatically switches to opaque surfaces under `@media (prefers-reduced-transparency: reduce)` and `@media (prefers-contrast: more)`, and disables parallax/shimmer sweeps under `@media (prefers-reduced-motion: reduce)`.

## 4. Do / Don't Examples

- **DO**: Pair `--color-accent` (`#FDC803`) backgrounds with `--color-secondary` (`#021545`) ink for an unmistakable Brandi Print signature badge at 11.95:1 contrast.
- **DON'T**: Render white `#FFFFFF` text on `#FDC803` yellow (1.55:1 — fails WCAG).
- **DO**: Keep all interactive controls at `min-height: 44px; min-width: 44px` with visible `2px solid var(--color-primary)` `:focus-visible` outlines.
- **DON'T**: Use emojis as UI icons; use crisp 1.75px-stroke vector icons (`lucide-react` + bespoke SVG registration/visor glyphs) with `aria-hidden="true"` when adjacent to visible labels.
