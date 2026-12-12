---
name: Beck Christensen Portfolio
description: Minimalist black-glass and signal-amber portfolio inspired by a studio jackfield patchbay schedule.
colors:
  black-glass: "#0b0b0a"
  obsidian-surface: "#12110f"
  obsidian-hover: "#191712"
  warm-ivory: "#f2efe9"
  warm-stone: "#c9c2b5"
  muted-stone: "#9e9687"
  signal-amber: "#f0a500"
  signal-amber-bright: "#ffb81c"
  amber-dim: "#7a5508"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3.15rem, 6.6vw, 5.4rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.03em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.4rem, 2.4vw, 1.95rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.01em"
  body:
    fontFamily: "Barlow, system-ui, -apple-system, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  xs: "2px"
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
    backgroundColor: "{colors.signal-amber}"
    textColor: "{colors.black-glass}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0.65rem 1.25rem"
    height: "2.85rem"
  button-primary-hover:
    backgroundColor: "{colors.signal-amber-bright}"
    textColor: "{colors.black-glass}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.warm-ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0.65rem 1.25rem"
    height: "2.85rem"
  media-card:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.warm-stone}"
    rounded: "{rounded.xs}"
  patch-panel:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.warm-ivory}"
    rounded: "{rounded.xs}"
    padding: "1rem"
---

# Design System: Beck Christensen Portfolio

## Overview
**Creative North Star: "The Backlit Studio Patchbay"**

This portfolio bridges Charles "Beck" Christensen's two craft disciplines — backend/AI-agent software engineering and live broadcast/audio engineering — through the minimalist graphic grammar of a normalled jackfield routing schedule. Unlit black glass holds the page quiet while warm signal amber traces structure, state, and active links. Rather than burying engineering proof under template ornament or personal photo walls, every region is tuned for a 10-second recruiter scan on desktop or phone.

Confirmed rejections: generic dark-slate/teal monospace developer templates, circular cropped avatars floating in empty margins, kickers/eyebrows above section headings, multi-screenshot project walls with third-party UI captures, and nested card containers.

**Key Characteristics:**
- Black-glass ground (`#0b0b0a`) with single-accent signal amber (`#f0a500`) hairlines and warm ivory (`#f2efe9`) readable body prose.
- Self-hosted `Barlow Condensed` + `Barlow` superfamily — zero external font CDN calls, zero framework bloat.
- Structural state encoded in line geometry (unbroken amber rails for active lanes, cross-ticked rails for completed milestones, doubled underline for selected experience tab) rather than color alone.
- Shopify Polaris interaction and accessibility standards throughout (44px+ touch targets, keyboard tab navigation, WCAG AAA/AA contrast, native `<dialog>` and Popover API).

## Colors
Restrained dark-surface palette anchored in matte black glass and one signal-amber accent, paired with warm neutral ivory ink so long-form engineering bullets remain effortless to read.

### Primary
- **Signal Amber** (`#f0a500`): Structural hairlines (at 24% and 52% alpha), active routing rails, section metadata, tab indicators, and the single solid inverted primary action button.
- **Signal Amber Bright** (`#ffb81c`): Hover fill for solid amber plates and `:focus-visible` outlines.
- **Amber Dim** (`#7a5508`): Scrollbar thumb and subdued structural cues.

### Neutral
- **Black Glass** (`#0b0b0a`): Primary viewport ground and inverted text ink on solid amber plates (9.5:1 contrast).
- **Obsidian Surface** (`#12110f`): Recessed panel fill for the hero routing schedule, media cards, technical stack grid, contact bar, mobile popover, and lightbox.
- **Warm Ivory** (`#f2efe9`): Primary headings and upright experience/project prose (15.8:1 contrast on `#0b0b0a`).
- **Warm Stone** (`#c9c2b5`): Secondary metadata, stack lists, and captions.
- **Muted Stone** (`#9e9687`): Tertiary locations, dates, and footer colophon (6.4:1+ on `#12110f`).

### Named Rules
**The One-Plate Rule.** Reserve solid inverted Signal Amber fills (`#f0a500` with `#0b0b0a` ink) for one dominant call to action per viewport (`Resume (PDF)` in the hero, `Close` in the lightbox, and the primary studio photo caption strip). Never scatter filled amber pills across lists or tags.

**The Geometry-Before-Color Rule.** Communicate active vs. completed state with line geometry and clear labels (unbroken line + `LIVE` vs. cross-ticked line + year; doubled underline on selected tab) so status remains legible without relying on hue alone.

## Typography
**Display & Labels:** `Barlow Condensed` (self-hosted WOFF2, weights 600 and 700, fallback `"Arial Narrow", sans-serif`). Condensed hardware-faceplate proportions deliver high density and unmistakable personality in uppercase titles, routing lanes, and navigation.

**Body:** `Barlow` (self-hosted WOFF2, weights 400, 500, and 600, fallback `system-ui, -apple-system, sans-serif`). Shares x-height and stroke geometry with `Barlow Condensed` while maintaining relaxed proportions for fast recruiter reading on phones and laptops.

### Hierarchy
- **Display** (`700`, `clamp(3.15rem, 6.6vw, 5.4rem)`, line-height `0.92`, tracking `-0.01em`): Hero name (`<h1>`).
- **Headline** (`700`, `clamp(1.85rem, 3.2vw, 2.5rem)`, line-height `1.05`, tracking `0.03em`): Uppercase section headings (`<h2>`), never preceded by an eyebrow/kicker.
- **Title** (`700`, `clamp(1.4rem, 2.4vw, 1.95rem)`, line-height `1.15`, tracking `0.01em`): Role and project headings (`<h3>`).
- **Body** (`400`, `16.5px` desktop / `16px` mobile, line-height `1.6`, max measure `64ch`): Experience bullets, bio, and project descriptions.
- **Label** (`600–700`, `0.86rem–1rem`, tracking `0.05em–0.08em`, `tabular-nums`): Navigation, tabs, dates, routing states, buttons, and captions.

## Layout
- Single centered container capped at `1140px` (`--max`) with fluid horizontal gutters `clamp(1rem, 4vw, 2.5rem)` (`16px` minimum on mobile so copy never touches viewport edges).
- Two-column desktop structures (`hero-grid`, `lane-entry` with `13.5rem` date rail, `project-row`, `edu-grid`) collapse cleanly to single-column stacks below `960px`; four-column utility grids (`skills-grid`, `contact-grid`, `photo-strip`) step down `4 -> 2 -> 1` (with `photo-strip` holding a compact `2x2` on phones).
- Consistent section padding `clamp(3rem, 6vw, 4.75rem)` desktop (`2.5rem` mobile), separated by `1px` amber hairlines (`rgba(240, 165, 0, 0.24)`).

## Elevation & Depth
Flat tonal layering with crisp 1px amber hairlines instead of decorative drop shadows.
- **Header Glass:** `rgba(11, 11, 10, 0.94)` with `backdrop-filter: blur(12px)` and bottom hairline.
- **Overlay Shadow (Mobile Popover only):** `0 20px 44px rgba(0, 0, 0, 0.7)` to anchor the floating menu over scrolled sections.
- **Lightbox Backdrop:** `rgba(5, 5, 4, 0.88)` with `backdrop-filter: blur(4px)`.

## Shapes
Crisp architectural corners (`2px` radius across every button, frame, badge, and panel) reinforced by `1px` borders (`rgba(240, 165, 0, 0.24)` structural, `rgba(240, 165, 0, 0.52)` interactive/framed). Circular geometry is reserved solely for the `8px` open jack-terminal rings on routing lines.

## Components
- **Primary Button (`Resume (PDF)`):** Inverted solid Signal Amber plate (`#f0a500` fill, `#0b0b0a` uppercase `Barlow Condensed` 700, `2px` radius, `2.85rem` min-height). Hover shifts to `#ffb81c`; active depresses `1px`; focus shows `2px` `#ffb81c` ring offset `3px`.
- **Secondary Button (`Selected projects`):** Transparent ground, `1px` `rgba(240, 165, 0, 0.52)` border, `#f2efe9` ink, `2.85rem` min-height. Hover tints with `rgba(240, 165, 0, 0.1)` and solid `#f0a500` border/text.
- **Signal Routing Panel (Signature Component):** Obsidian container (`#12110f`, `1px` strong amber border) listing numbered career lanes (`01–04`), flexible hairline rails with unstretched SVG `/` cross-ticks for past milestones, true `8px` circular terminal rings, and right-aligned status badges (`LIVE` tinted amber vs. year neutral). Clicking lanes routes directly to the target section and activates the matching Experience tab.
- **Experience Bus Tabs:** Polaris-compliant ARIA `tablist` with Left/Right/Home/End keyboard navigation, `2.75rem` touch height, horizontal overflow safety on narrow phones, and a doubled bottom amber bar on `[aria-selected="true"]`.
- **Media Card & Lightbox:** `16:10` (`4:3` for personal strip) full-color image framed in a `1px` amber border with a bottom caption bar and `Zoom` affordance. Clicking opens a native `<dialog>` with `1rem` interior padding, an external `Full image` link for native mobile pinch-zoom, and an inverted amber `Close` button.
- **Disclosure Summary (`Project context`):** Native `<details>/<summary>` styled as a `2.75rem`-tall amber-bordered control with an SVG chevron that rotates `90deg` when expanded.

## Do's and Don'ts
### Do:
- **Do** keep engineering credentials (`Cluster Software`, `refine.`, core stack, and Resume PDF) visible above the fold on both `1440px` and `390px` viewports.
- **Do** place dates and technology stacks directly **below** `<h3>` headings rather than above them.
- **Do** preserve `>= 44px` (`2.75rem`) interactive targets, unique link `aria-label`s, and `>= 16px` mobile side gutters.
- **Do** keep the site zero-build static HTML/CSS with self-hosted WOFF2 fonts in `assets/fonts/`.

### Don't:
- **Don't** add tracked uppercase kickers or eyebrows above headings (`<h1>`, `<h2>`, `<h3>`).
- **Don't** nest bordered cards inside other bordered cards (use top hairline dividers for secondary callouts).
- **Don't** use `preserveAspectRatio="none"` on SVGs containing circles or icons, or hide core routing affordances on mobile.
- **Don't** add third-party frameworks, analytics, phone numbers, or unverified metrics/claims.
