# ANE Design System

Single source of truth for the ANE (Anything N Everything) website visual design, extracted from the Figma Make export (`C:\Users\Subham Pathak\Documents\ANE-new`).

## 1. Visual Identity & Color Tokens

All new and redesigned UI draws from CSS custom properties declared on `:root` in `src/styles/global.css`. Components must reference tokens rather than hardcoding hex colors, sizes, or spacing.

### Surfaces
| Token | Value | Usage |
|---|---|---|
| `--fg-paper` | `#faf8fc` | Global page background |
| `--fg-white` | `#ffffff` | Cards, nav pills, process section, FAQ list |
| `--fg-surface-soft` | `#fafafa` | Why Choose ANE band |
| `--fg-surface-warm` | `#f7f7f4` | FAQ band |
| `--fg-surface-stage` | `#eae8e5` | Image preview backing |
| `--fg-hero-start` / `--fg-hero-end` | `#efefef` / `#e5e5e5` | Silver editorial hero gradient base |
| `--fg-dark` | `#141516` | Business Areas band & Footer background |
| `--fg-dark-card` | `#181818` | Active Why card & Process outcome panel |
| `--fg-dark-divider` | `#494d46` | Rules inside dark bands |

### Ink & Text
| Token | Value | Usage |
|---|---|---|
| `--fg-ink` | `#18131e` | Primary body ink |
| `--fg-ink-strong` | `#000000` | Display headings, primary pill buttons |
| `--fg-muted` | `#5b5364` | Secondary body copy, muted heading phrases |
| `--fg-heading-slate` | `#1e2a36` | Mission & Vision feature headings |
| `--fg-dark-muted` | `#d6d8d3` | Secondary text on dark surfaces |
| `--fg-neutral-700` | `#404040` | Neutral UI labels & body copy |
| `--fg-neutral-600` | `#525252` | Subtle labels & indexes |
| `--fg-neutral-300` | `#d4d4d4` | Control & secondary button borders |
| `--fg-neutral-200` | `#e5e5e5` | Hairline borders & dividers |

### Accents
| Token | Value | Usage |
|---|---|---|
| `--fg-lime` | `#d8fb85` | Primary visual accent (CTA card, dark-section eyebrows & row 2 marquee, About badge, FAQ icon box) |
| `--fg-lime-light` | `#e6ffa9` | Isometric CTA illustration top plane |
| `--fg-lime-mid` | `#c2e373` | Isometric CTA illustration base plane |
| `--fg-olive-ink` | `#242b19` | Body copy inside lime CTA banner |
| `--fg-olive-rule` | `#414c30` | Underline decoration inside lime CTA banner |
| `--fg-olive-line` | `#61743c` | Left accent rule on About Message blockquote |
| `--fg-purple` | `#6232b3` | Brand SVG mark (`ane-mark.svg`) & theme accent |
| `--fg-lilac` | `#c6acff` | Dark-mode `ANE.` wordmark period |
| `--fg-sheen` | `linear-gradient(90deg, #a5abc2, #f9fbff 48%, #b5a8c6)` | Highlight top edge on card 04 caption |

## 2. Typography

- **Primary font:** `Manrope` variable (`400..800`), self-hosted at `/fonts/manrope-latin.woff2` (preloaded in `index.html`) and `/fonts/manrope-latin-ext.woff2` with `font-display: swap`.
- **Fallback stack:** `Manrope, Arial, system-ui, sans-serif`.
- **No monospace font** is used in redesigned sections.

### Type Scale
| Role | Size | Weight | Line Height | Tracking |
|---|---|---|---|---|
| Hero display (`Anything & Everything.`) | `clamp(36px, 8.9vw, 124px)` | `500` | `0.98` | `-0.087em` |
| About hero `h1` | `clamp(38px, 5.6vw, 74px)` | `600` | `1.02` | `-0.072em` |
| CTA banner `h2` | `clamp(38px, 5.5vw, 72px)` | `600` | `0.99` | `-0.075em` |
| Section `h2` (Why / Process / FAQ) | `clamp(36px, 5.2vw, 66px)` | `600` | `1.04` | `-0.07em` |
| Business Areas `h2` | `clamp(34px, 5.3vw, 66px)` | `600` | `1.05` | `-0.065em` |
| Mission & Vision `h2` | `clamp(34px, 5vw, 60px)` | `600` | `1.0` | `-0.07em` |
| Blockquote headline | `clamp(26px, 3.5vw, 46px)` | `600` | `1.12` | `-0.055em` |
| Marquee items | `clamp(18px, 2.5vw, 34px)` | `600` | `1.25` | `-0.04em` |
| Brand wordmark (`ANE.`) | `28px` | `700` | `1.0` | `-0.085em` |
| Lead / body | `16px → 18px` | `400–600` | `1.625` | `0` |
| Eyebrow / pill / UI | `14px` | `600–700` | `1.25` | `0.10–0.13em` (uppercase eyebrows) |

## 3. Spacing, Layout & Breakpoints

- Base rhythm: `4px` increments (`--s-1: 4px` through `--s-24: 96px`).
- Max container widths:
  - Header: `1440px`
  - Standard sections: `1300px`
  - Hero inner: `1240px`
  - Lime CTA banner: `1204px`
- Horizontal gutters: `20px` mobile, `40px` (`>=640px`), `48px` (`>=1024px`).
- Breakpoints: `640px` (`sm`), `768px` (`md`), `1024px` (`lg`), `1280px` (`xl`).
- Tested viewports: `360px`, `768px`, `1440px`, `1920px` — zero horizontal overflow.

## 4. Radii, Borders & Shadows

- **Full pill (`9999px`):** Buttons, brand badge, eyebrow pills, motion toggle, carousel arrows, nav items, process step circles, FAQ toggle buttons.
- **Containers:** `28px` (CTA card), `24px` (About hero photo on mobile; SVG notched clip-path on `>=640px`), `22px` (FAQ list & Quote dialog), `20px` (Why preview & FAQ aside), `18px` (Why cards & Process outcome), `16px` (Mission/Vision photo frame).
- **Controls & icons:** `13px` (Mission/Vision icon box), `12px` (inputs, Contact icon shortcuts), `8px` (inner image crop), `3px` (rotated diamond badge).
- **Hero art tiles:** `clamp(12px, 2.2vw, 29px)` with `2px` `#171717` border and `±5deg` tilt.
- **Shadows:**
  - Floating pill: `0 2px 12px rgba(0, 0, 0, 0.035)`
  - Preview card: `0 12px 34px rgba(0, 0, 0, 0.05)`
  - Hero primary CTA: `0 0 0 5px rgba(255, 255, 255, 0.53), 0 8px 20px rgba(0, 0, 0, 0.2)`
  - Hero art tile: `3px 10px 16px rgba(0, 0, 0, 0.25), 1px 3px 4px rgba(0, 0, 0, 0.35)`

## 5. Components & Brand Mark

- **Brand:** `/brand/ane-logo.{avif,webp}` (`36×36`, inverted on dark) + bold `ANE.` wordmark. SVG brand mark & favicon: `/brand/ane-mark.svg`.
- **Icons:** Inline SVGs (zero icon library dependency).
- **Buttons:** Solid black primary pills (`min-height: 44–54px`), white bordered secondary pills, circular icon controls (`>=44×44px` touch targets).
- **Quote Dialog (`ContactPanel`):** Native `<dialog>` with Email / Phone / WhatsApp rows, primary link to `/contact` (full Google Sheets form), and toggleable inline WhatsApp quick-form.

## 6. Motion & Performance Rules

- Animate **only `transform` and `opacity`** (e.g., Process progress bar uses `scaleX`/`scaleY` instead of `width`/`height`; CTA isometric visual uses `opacity`/`transform`).
- Provide a global Pause/Resume motion toggle in the Home header.
- Respect `prefers-reduced-motion: reduce`: pause WebGL rotunda, marquees, and auto-advance; swap static lists cleanly.
- Lazy-load below-the-fold images (`loading="lazy" decoding="async"`) with fixed `width`/`height` attributes and AVIF + WebP `<picture>` sources.

## 7. Protected Legacy Sections (Exception)

The **Services** (`#services` on `/`, `/services`, `/services/:slug`) and **Solutions** (`/solutions`) sections remain **exact in markup, styles, content, and behavior**.
- Files left untouched: `ServicesPage.tsx`, `ServiceDetailPage.tsx`, `SolutionsPage.tsx`, `serviceData.ts`, and `src/components/robot/*`.
- Legacy variables (`#ffffff`, `#171717`, `Schibsted Grotesk Variable`, `IBM Plex Mono`, `16px` radius, `1320px` max width) and primitive rules are scoped to `:is(#services, .legacy-scope)` in `src/styles/global.css`.
- In `src/App.tsx`, `/services`, `/services/:slug`, and `/solutions` render inside `<div className="legacy-scope">`.
