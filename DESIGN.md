---
name: Beck Christensen Portfolio
description: Minimalist Ice Steel portfolio pairing studio patchbay signal routing with soft Bricolage Grotesque and Barlow typography.
colors:
  midnight-slate: "#0a0c10"
  cold-glass: "#11151c"
  cold-glass-hover: "#171d27"
  snow-ink: "#eef2f8"
  steel-secondary: "#c0cad8"
  steel-muted: "#8e9bad"
  ice-blue: "#6cb6ff"
  ice-blue-bright: "#94cbff"
  ice-blue-dim: "#2f5a8a"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.5rem, 5.2vw, 3.9rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.65rem, 2.8vw, 2.15rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.25rem, 2.1vw, 1.65rem)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Barlow, system-ui, -apple-system, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.62
  label:
    fontFamily: "Barlow, system-ui, -apple-system, sans-serif"
    fontSize: "0.94rem"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  sm: "4px"
spacing:
  1: "0.25rem"
  2: "0.5rem"
  3: "0.75rem"
  4: "1rem"
  5: "1.5rem"
  6: "2rem"
  8: "3rem"
  10: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.ice-blue}"
    textColor: "{colors.midnight-slate}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1.25rem"
    height: "2.85rem"
  button-primary-hover:
    backgroundColor: "{colors.ice-blue-bright}"
    textColor: "{colors.midnight-slate}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.snow-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1.25rem"
    height: "2.85rem"
  media-card:
    backgroundColor: "{colors.cold-glass}"
    textColor: "{colors.steel-secondary}"
    rounded: "{rounded.sm}"
  patch-panel:
    backgroundColor: "{colors.cold-glass}"
    textColor: "{colors.snow-ink}"
    rounded: "{rounded.sm}"
    padding: "1rem"
---

# Design System: Beck Christensen Portfolio

## Overview
**Creative North Star: "Ice Steel Studio Patchbay"**

This portfolio pairs Beck Christensen's software engineering track record with his live audio and broadcast work through a calm midnight-slate ground (`#0a0c10`), glacier ice-blue signal hairlines (`#6cb6ff`), and soft mixed-case typography (`Bricolage Grotesque` + `Barlow`). Every section is tuned for a fast recruiter scan on desktop or phone while preserving Beck's personal touches (the upside-down smiley mark and Monday Night Live studio framing).

Confirmed rejections: orange/yellow palettes, harsh all-caps condensed headings, generic teal-on-slate mono templates, circular cropped avatars, kickers above headings, multi-screenshot third-party UI walls, and nested cards.

**Key Characteristics:**
- Midnight-slate ground (`#0a0c10`) + single glacier ice-blue accent (`#6cb6ff`) + crisp snow-white body ink (`#eef2f8`).
- Soft mixed-case `Bricolage Grotesque` display headings paired with calm upright `Barlow` body copy, both self-hosted as WOFF2.
- Structural state encoded in line geometry (unbroken rails for live roles, cross-ticked rails for completed milestones, doubled underline for selected Experience tab).
- Shopify Polaris interaction and accessibility standards throughout (44px+ touch targets, keyboard tab navigation, WCAG AAA/AA contrast, native `<dialog>` and Popover API).

## Colors
Cool dark minimalist palette grounded in midnight slate with one glacier-blue accent.

### Primary
- **Ice Blue** (`#6cb6ff`): Hairline borders (at 20% and 44% alpha), active routing rails, section accents, tab indicators, upside-down smiley brand icon, and the single primary action button (9.5:1 contrast against `#0a0c10`).
- **Ice Blue Bright** (`#94cbff`): Hover state for primary buttons and `:focus-visible` outlines.
- **Ice Blue Dim** (`#2f5a8a`): Scrollbar thumb.

### Neutral
- **Midnight Slate** (`#0a0c10`): Page ground and inverted text ink on primary buttons.
- **Cold Glass** (`#11151c`): Recessed panel surface for the routing schedule, media cards, technical stack grid, contact bar, mobile popover, and lightbox.
- **Snow Ink** (`#eef2f8`): Primary headings and upright experience/project copy (17.5:1 contrast on `#0a0c10`).
- **Steel Secondary** (`#c0cad8`): Subtitles, stack lists, and captions.
- **Steel Muted** (`#8e9bad`): Dates, locations, and footer text (6.5:1+ on `#11151c`).

### Named Rules
**The One-Plate Rule.** Reserve solid Ice Blue fills (`#6cb6ff` with `#0a0c10` ink) for one dominant action per viewport (`Resume (PDF)` in the hero, `Close` in the lightbox).

**The Geometry-Before-Color Rule.** Pair color with line geometry and explicit labels (unbroken line + `Live` vs. cross-ticked line + year; doubled underline on active tab) so status never depends on hue alone.

## Typography
**Display & Headings:** `Bricolage Grotesque` (self-hosted variable WOFF2, weights 500–700). Soft, subtly expressive mixed-case letterforms replace harsh all-caps condensed display type.

**Body & UI:** `Barlow` (self-hosted WOFF2, weights 400, 500, and 600). Clean, calm upright proportions built for fast scanning across desktop and mobile.

### Hierarchy
- **Display** (`700`, `clamp(2.5rem, 5.2vw, 3.9rem)`, line-height `1.04`, tracking `-0.03em`): Hero name (`<h1>`), mixed case.
- **Headline** (`600`, `clamp(1.65rem, 2.8vw, 2.15rem)`, line-height `1.12`, tracking `-0.02em`): Section headings (`<h2>`), mixed case, never preceded by kickers.
- **Title** (`600`, `clamp(1.25rem, 2.1vw, 1.65rem)`, line-height `1.18`, tracking `-0.015em`): Role and project titles (`<h3>`).
- **Body** (`400`, `16.5px` desktop / `16px` mobile, line-height `1.62`, max measure `64ch`): Bio, role bullets, and project descriptions.
- **Label** (`500–600`, `0.86rem–0.96rem`, `tabular-nums`): Nav links, buttons, tabs, dates, and captions.

## Layout
- Centered `1140px` max container with `clamp(1rem, 4vw, 2.5rem)` horizontal gutters (`>=16px` on phones).
- Two-column desktop grids (`hero-grid`, `lane-entry`, `project-row`, `edu-grid`) collapse cleanly below `960px`; four-column utility grids (`skills-grid`, `contact-grid`, `photo-strip`) step down `4 -> 2 -> 1` (`photo-strip` stays `2x2` on mobile).

## Elevation & Depth
Flat tonal separation via `1px` glacier-blue hairlines (`rgba(108, 182, 255, 0.2)` / `0.44`), plus translucent sticky header glass (`rgba(10, 12, 16, 0.92)` + `blur(12px)`), popover shadow (`0 20px 44px rgba(0, 0, 0, 0.7)`), and lightbox backdrop (`rgba(5, 7, 10, 0.88)`).

## Shapes
Soft modern `4px` corners (`--radius`) across buttons, panels, media frames, and badges; `8px` circular open rings on routing terminals; upside-down smiley SVG brand mark in the sticky header.

## Components
- **Brand Mark:** Beck's signature upside-down smiley SVG in `#6cb6ff` beside `Beck Christensen` in `Bricolage Grotesque` (rotates 180° on hover).
- **Primary & Secondary Buttons:** `2.85rem` min-height, `4px` radius, mixed-case `Barlow` 600. Primary fills `#6cb6ff` with `#0a0c10` ink; secondary uses `1px` strong hairline border with `#eef2f8` ink.
- **Signal Routing Panel:** Cold Glass panel with 4 numbered career lanes (`01–04`), unstretched CSS hairline rails with `/` cross-ticks on past milestones and `8px` open rings, visible on both desktop and mobile, routing directly to Experience/Audio/Education sections and tabs.
- **Experience Bus Tabs:** Polaris-compliant ARIA `tablist` (`Software Engineering` / `Audio & Live`) with full arrow/Home/End keyboard support and doubled Ice Blue underline on the active tab.
- **Media Card & Lightbox:** `16:10` (`4:3` for personal strip) framed image with bottom caption bar and `Zoom` hint, opening a native `<dialog>` with a `Full image` mobile zoom link and `Close` button.

## Do's and Don'ts
### Do:
- **Do** keep headings, buttons, and captions in soft mixed case using `Bricolage Grotesque` + `Barlow`.
- **Do** preserve `>= 44px` touch targets, unique link `aria-label`s, and `>= 16px` mobile side gutters.
- **Do** keep the site zero-build static HTML/CSS with self-hosted WOFF2 fonts in `assets/fonts/`.

### Don't:
- **Don't** add kickers/eyebrows above headings or nest bordered cards inside other bordered cards.
- **Don't** reintroduce harsh uppercase condensed display type or orange/yellow accent tokens.
- **Don't** add frameworks, analytics, phone numbers, or unverified claims.
