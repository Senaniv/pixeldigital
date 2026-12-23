# Design System — Pixel Digital Service

Daylight architectural modular studio system built around the official `Pixel.` wordmark (`public/logo.png`). Replaces the previous dark glassmorphism theme.

## Color Palette

| Token | Value | Role |
|---|---|---|
| `--canvas` | `#F4F5F8` | Primary cool gallery-white page background |
| `--paper` | `#FFFFFF` | Framed cards, form surfaces, simulator panel |
| `--surface` | `#E9ECF2` | Secondary tonal sections and subtle bands |
| `--surface-warm` | `#DFE3EC` | Pressed/elevated subtle tint |
| `--ink` | `#14203B` | Primary display ink, borders, dark feature bands, footer |
| `--ink-soft` | `#2A3958` | Body copy |
| `--ink-muted` | `#4A5873` | Captions, placeholders, metadata |
| `--navy` | `#1B2D52` | Official wordmark navy |
| `--magenta` | `#E51C6D` | Decorative brand pixel accent |
| `--magenta-deep` | `#C4125A` | Accessible magenta text/button surface (`>5.7:1` with white) |
| `--cyan` | `#0086B3` | Decorative brand pixel accent |
| `--cyan-deep` | `#005A78` | Accessible cyan field (`>6.8:1` with white) |
| `--yellow` | `#F7C618` | Brand pixel accent & high-contrast field (`>10:1` with `--ink`) |

## Typography

- **Display:** `Bricolage Grotesque` (weights 500–800, `latin` + `latin-ext` for Azerbaijani glyphs)
- **Body / UI:** `Golos Text` (weights 400–700, `latin` + `latin-ext`)
- **Data / SKU / Code:** `JetBrains Mono` (weights 400–600)

## Layout & Components

- **Structural frames:** `1.5px solid var(--ink)` with crisp `6px` border radius (`.px-frame`), defined inside `@layer components` so Tailwind utilities override cleanly.
- **Buttons:** `.btn-studio` variants (`ink`, `magenta`, `outline`, `light`) inside `@layer components`.
- **Signature interaction:** `HeroSection.tsx` interactive Before/After workflow simulator (`Anbar` / `Sifariş` / `CRM`, toggling `Əl ilə` ↔ `Pixel ilə`) animated via `framer-motion`.
- **Service hierarchy:** Full-bleed `--ink` band with asymmetric `--cyan-deep` and `--yellow` primary panes plus 3 crisp `--canvas` secondary panes.
- **Motion:** Respects `@media (prefers-reduced-motion: reduce)`.
