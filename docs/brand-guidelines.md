# Brandi Print — Brand Guidelines v1.0

> Last updated: 2026-11-30
> Status: Approved Production Identity
> Source Asset: `logo.png` (2000×2000 RGBA Master Lockup)

## Quick Reference

| Element | Value |
|---------|-------|
| Primary Color | #0138A6 |
| Secondary Color | #021545 |
| Accent Color | #FDC803 |
| Primary Font | Space Grotesk |
| Body Font | Plus Jakarta Sans |
| Technical Mono | JetBrains Mono |
| Mascot / Emblem | B-01 Press Unit ("Brandi Bot") |
| Voice | Precision-Crafted, Warmly Expert, Transparent, Tactile |

---

## 1. Color Palette (Extracted from `logo.png`)

### Primary Colors

| Name | Hex | RGB | OKLCH | Usage |
|------|-----|-----|-------|-------|
| Primary Royal Cobalt | #0138A6 | rgb(1,56,166) | `oklch(38.8% 0.198 261.5)` | Primary CTAs, brand highlights, registration marks |
| Primary Dark Cobalt | #00277A | rgb(0,39,122) | `oklch(31.2% 0.168 262.0)` | Button hover/active states, deep press ink |
| Primary Light Ice | #DAE7FB | rgb(218,231,251) | `oklch(92.4% 0.032 256.4)` | Porcelain shell surfaces, subtle badges, selected tints |

### Secondary Colors

| Name | Hex | RGB | OKLCH | Usage |
|------|-----|-----|-------|-------|
| Secondary Visor Midnight | #021545 | rgb(2,21,69) | `oklch(20.6% 0.098 263.8)` | Headings, dark studio sections, B-01 OLED visor |
| Secondary Dark Obsidian | #010B26 | rgb(1,11,38) | `oklch(14.5% 0.072 264.2)` | Dark mode canvas, footer, OLED contrast surfaces |
| Secondary Light Slate | #EBF2FC | rgb(235,242,252) | `oklch(95.8% 0.018 256.0)` | Secondary cards, paper swatch backgrounds |

### Accent Colors

| Name | Hex | RGB | OKLCH | Usage |
|------|-----|-----|-------|-------|
| Accent Solar Gold | #FDC803 | rgb(253,200,3) | `oklch(85.2% 0.176 89.2)` | Foil-stamp highlights, orbital arcs, high-contrast badges (always paired with `#021545` ink) |
| Accent Dark Amber | #8F6800 | rgb(143,104,0) | `oklch(53.0% 0.125 84.0)` | Accessible gold text/labels on light paper surfaces (5.12:1 on white) |
| Accent Light Champagne | #FFF6CC | rgb(255,246,204) | `oklch(96.8% 0.052 95.0)` | Foil preview tint, warm notice banners |

### Neutral & Design-Justice Calm Semantic Palette

| Name | Hex | RGB | OKLCH | Usage |
|------|-----|-----|-------|-------|
| Cotton Paper White | #FFFFFF | rgb(255,255,255) | `oklch(100% 0 0)` | Pure print stock cards, proof canvas |
| Uncoated Studio Paper | #F8FAFE | rgb(248,250,254) | `oklch(98.5% 0.007 256.0)` | Primary light page canvas |
| Ink Charcoal | #0F1D3A | rgb(15,29,58) | `oklch(23.5% 0.065 262.0)` | Body copy on light backgrounds (16.4:1 AAA) |
| Muted Press Slate | #475569 | rgb(71,85,105) | `oklch(44.6% 0.030 256.8)` | Captions, metadata, helper labels (7.5:1 AAA) |
| Hairline Rule | #D8E2F0 | rgb(216,226,240) | `oklch(90.8% 0.020 256.0)` | Architectural registration lines & card borders |
| Calm Success Teal | #1F7A6E | rgb(31,122,110) | `oklch(52.4% 0.088 182.0)` | Preflight 300 DPI pass, saved-locally indicator (5.18:1 AA) |
| Calm Warning Ochre | #B47800 | rgb(180,120,0) | `oklch(58.2% 0.132 78.0)` | Bleed/resolution advisory without alarm |
| Calm Terracotta | #B8523B | rgb(184,82,59) | `oklch(52.8% 0.138 32.0)` | Non-shaming inline form validation (4.85:1 AA) |

### Verified WCAG 2.1 Contrast Matrix

| Foreground | Background | Calculated Ratio | WCAG Level |
|------------|------------|------------------|------------|
| Visor Midnight (`#021545`) | Cotton White (`#FFFFFF`) | **16.92 : 1** | AAA |
| Royal Cobalt (`#0138A6`) | Cotton White (`#FFFFFF`) | **9.82 : 1** | AAA |
| Cotton White (`#FFFFFF`) | Royal Cobalt (`#0138A6`) | **9.82 : 1** | AAA |
| Visor Midnight (`#021545`) | Solar Gold (`#FDC803`) | **11.95 : 1** | AAA |
| Solar Gold (`#FDC803`) | Visor Midnight (`#021545`) | **11.95 : 1** | AAA |
| Dark Amber (`#8F6800`) | Cotton White (`#FFFFFF`) | **5.12 : 1** | AA |
| Muted Slate (`#475569`) | Uncoated Paper (`#F8FAFE`) | **7.21 : 1** | AAA |

---

## 2. Typography

### Three-Tier Studio Font Stack

```css
--font-heading: 'Space Grotesk', system-ui, -apple-system, sans-serif;
--font-body: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, monospace;
```

- **Space Grotesk** mirrors the geometric precision of Swiss print architecture and robotic industrial design.
- **Plus Jakarta Sans** ensures effortless human warmth and 16px+ legibility across forms, configurators, and mobile views.
- **JetBrains Mono** encodes technical print truth: `300 DPI`, `3mm BLEED`, `350 GSM`, `CMYK`, and live unit pricing.

---

## 3. Elegant Integration of the Robot Character ("B-01 Press Concierge")

Per Apple Human Interface Guidelines (`branding.md`) and Studio Craft principles, the robot mascot from `logo.png` is treated as **precision industrial hardware & editorial craft**, never noisy clip-art:

1. **Hero Press Showcase (Signature Moment)**: B-01 appears once as a centerpiece studio figure framed by Swiss registration crosshairs and subtle dual-tone orbital vector arcs (`#FDC803` + `#0138A6`), inspecting a live interactive print sheet that tilts and reflects selected finishes (Gold Foil, Cobalt Edge-Paint, Matte Cotton, Spot UV).
2. **Minimalist OLED Visor Status Pill**: Across functional tools (Live Preflight & Quote Studio, Concierge Drawer), B-01 is distilled into a refined **28px Midnight Visor Capsule (`#021545`)** with geometric vector arc-eyes (`◠ ◠`) that subtly shift expression based on real-time preflight status (Ready, Inspecting Bleed, Approved).
3. **Watermark Architectural Blueprint**: Subtle 3% opacity vector line-art of B-01's orbital ring geometry appears only in deep navy showcase bands—never competing with typography or user artwork.
4. **Logo Restraint**: The full `Brandi Print` lockup anchors the primary header and footer/print certificate, without repetitive stamping on every card.

---

## 4. Voice, Tone & Design Justice Principles

- **Plain-Language Print Mastery**: Every technical term (*Bleed*, *GSM*, *Spot UV*, *CMYK vs Pantone*, *Vector Dieline*) includes an immediate, friendly one-sentence explanation inline—zero gatekeeping for first-time small-business founders.
- **No-Account Gatekeeping**: Visitors can configure specs, inspect finishes, run artwork preflight checks, and generate itemized quotes without creating an account.
- **Local-First Resilience & Shared-Device Privacy**: Quotes auto-save locally with a calm sync badge, paired with a one-click **"Shared / Kiosk Computer Mode"** toggle that clears local state on exit.

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-11-30 | Initial production guidelines extracted from `logo.png` |
