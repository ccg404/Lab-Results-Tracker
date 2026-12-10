---
name: RenalCare Tracker
description: Crisp medical chart clarity with high-contrast neo-brutalist urgency for Pre-HD tracking.
colors:
  signal-yellow: "#ffe600"
  clinical-emerald: "#00a35a"
  mint-tint: "#c8f7dc"
  warm-newsprint: "#f4f1e8"
  crisp-chalk: "#ffffff"
  ink-black: "#000000"
  graphite-muted: "#444444"
  vermilion-high: "#ff3b00"
  cobalt-low: "#0037ff"
  crimson-critical: "#7a0000"
  amber-warning: "#ffb700"
typography:
  display:
    fontFamily: "\"Archivo Black\", Impact, \"Arial Black\", sans-serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.01em"
  headline:
    fontFamily: "\"Archivo Black\", Impact, \"Arial Black\", sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.01em"
  title:
    fontFamily: "\"Archivo Black\", Impact, \"Arial Black\", sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.01em"
  body:
    fontFamily: "\"Space Mono\", ui-monospace, Menlo, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "\"Space Mono\", ui-monospace, Menlo, Consolas, monospace"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "18px"
components:
  button-primary:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.none}"
    padding: "10px 22px"
  button-secondary:
    backgroundColor: "{colors.crisp-chalk}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.none}"
    padding: "7px 10px"
  button-compact:
    backgroundColor: "{colors.crisp-chalk}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  card-container:
    backgroundColor: "{colors.crisp-chalk}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.none}"
    padding: "16px"
  input-field:
    backgroundColor: "{colors.crisp-chalk}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.none}"
    padding: "7px 10px"
  nav-tab-active:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.signal-yellow}"
    rounded: "{rounded.none}"
    padding: "12px"
---

# Design System: RenalCare Tracker

## Overview

**Creative North Star: "The Clinical Broadsheet"**

RenalCare Tracker pairs the unhurried clarity of printed hospital lab sheets with the unmistakable urgency of a high-contrast neo-brutalist broadsheet. Every surface behaves like inked cardstock laid onto warm newsprint: crisp black rules, zero rounded corners, and tabular monospace typography make abnormal values jump off the page without ornamental clutter.

This system is built for rapid scanning under real caregiving pressure. Color never decorates empty space; instead, signal hues are reserved strictly for action anchors and clinical status—emerald for in-range stability, vermilion for high values, cobalt for low values, and deep crimson for critical alerts.

**Key Characteristics:**
- Ink-framed chalk cards set over warm newsprint paper with zero corner radius (0px)
- Bold uppercase condensed headings paired with tabular monospace data rows
- Semantic clinical color coding where hue always encodes status or primary action
- Hard-offset solid drop shadows (no blur) with mechanical press-down feedback

## Colors

The palette anchors neutral ink and newsprint surfaces against high-contrast clinical status signals so abnormal readings read instantly.

### Primary
- **Signal Yellow** (`#ffe600`): Reserved for primary save buttons, section title ribbons, active navigation text, and keyboard focus highlights.
- **Clinical Emerald** (`#00a35a`): Marks in-range lab badges, normal reference bands on charts, the hero accent shadow, and success confirmations.

### Secondary
- **Vermilion High** (`#ff3b00`): Flags elevated (`H`) values in tables, badges, charts, and toast errors.
- **Cobalt Low** (`#0037ff`): Flags depressed (`L`) values in tables, badges, and chart points.
- **Crimson Critical** (`#7a0000`): Reserved exclusively for critical-value alert banners, field validation errors, and critical toast notifications.
- **Amber Warning** (`#ffb700`): Surfaces non-blocking clinical or import warnings in toast notifications.

### Neutral
- **Warm Newsprint** (`#f4f1e8`): Full-viewport page canvas and hero card backdrop.
- **Crisp Chalk** (`#ffffff`): Card surfaces, inputs, table cells, sparkline cards, and sticky action bar.
- **Ink Black** (`#000000`): All primary copy, 3px structural borders, hard-offset shadows, and the active tab fill.
- **Graphite Muted** (`#444444`): Secondary reference ranges, units, helper hints, and dashed row dividers.
- **Mint Tint** (`#c8f7dc`): Light emerald accent token reserved for subtle positive surface tinting.

### Named Rules
**The Clinical Signal Rule.** Never apply vermilion, cobalt, crimson, or emerald as decorative branding; every colored badge, bar, or dot must denote a real clinical threshold, state, or primary action.

**The Paper & Ink Rule.** Keep body text pure ink black (`#000000`) on crisp chalk (`#ffffff`) or warm newsprint (`#f4f1e8`) so contrast stays maximal under any lighting.

## Typography

**Display Font:** Archivo Black (with Impact, Arial Black, sans-serif fallback)
**Body Font:** Space Mono (with ui-monospace, Menlo, Consolas, monospace fallback)
**Label/Mono Font:** Space Mono (bold uppercase)

**Character:** Heavy uppercase geometric block headers establish immediate section landmarks, while fixed-width monospace numerals keep laboratory panels, reference ranges, and blood pressure logs vertically aligned.

### Hierarchy
- **Display** (400 weight, 2rem / 1.5rem under 420px, line-height 1, letter-spacing 0.01em, uppercase): Page masthead (`h1`).
- **Headline** (400 weight, 1.1rem, uppercase): Section headers rendered as yellow-backed ink-bordered ribbons (`h2`).
- **Title** (400 weight, 0.95rem, uppercase): Form group titles (`.fgt`) inside multi-column entry cards.
- **Body** (400 weight, 14px, line-height 1.5): Form controls, log rows, table cells, and footer guidance.
- **Label** (700 weight, 0.72rem, letter-spacing 0.04em, uppercase): Field labels, status chips, and uppercase button captions.

### Named Rules
**The Tabular Ledger Rule.** Numeric lab inputs are right-aligned in monospace so decimals, units, and H/L/OK badges form clean scannable columns.

## Layout

Content sits inside a centered single-column container (`max-width: 1000px`, `padding: 12px 16px 40px`) with safe-area inset padding on top and bottom. Navigation uses a sticky full-width tab bar across the top, while form entry views anchor a sticky bottom action bar (`bottom: calc(env(safe-area-inset-bottom, 0px) + 10px)`).

Multi-card grids adapt automatically using CSS Grid (`repeat(auto-fit, minmax(330px, 1fr))` for lab entry groups; `repeat(auto-fill, minmax(190px, 1fr))` for snapshot bars; `repeat(auto-fill, minmax(150px, 1fr))` for sparkline cards). Each lab entry row uses a 4-track grid (`1fr 104px 58px 50px`, tightening to `1fr 92px 48px 44px` below `420px`).

## Elevation & Depth

Surfaces do not use soft ambient blur shadows or translucent glass. Depth is constructed strictly through thick `3px` ink borders and hard-offset solid drop shadows (`0` blur radius), making every card and button feel physically stamped onto the newsprint canvas.

### Shadow Vocabulary
- **Hero Offset** (`box-shadow: 8px 8px 0 #00a35a`): Highlights the top masthead in clinical emerald.
- **Card & Sticky Bar** (`box-shadow: 6px 6px 0 #000000`): Grounds content cards, form groups, critical banners, and the sticky action bar.
- **Nav & Toast** (`box-shadow: 5px 5px 0 #000000`): Separates floating toast feedback and the sticky tab bar.
- **Standard Interactive** (`box-shadow: 3px 3px 0 #000000`): Lifts buttons and clickable sparkline cards at rest.
- **Compact Interactive** (`box-shadow: 2px 2px 0 #000000`): Lifts inline row edit/delete buttons (`button.s`).

### Named Rules
**The Hard-Offset Rule.** Never use blurred `box-shadow` values; all elevation uses crisp `0`-blur offset blocks that collapse to `none` with `translate(3px, 3px)` on active press.

## Shapes

Every element in the system enforces strict `0px` corner radius (`* { border-radius: 0; }`) and heavy `3px solid #000000` outer strokes. Internal list dividers drop down to `2px solid #000000` (table rows and BP log rows) or `2px dashed #444444` (lab entry rows) to distinguish structural containers from repeatable ledger lines.

## Components

Controls feel mechanical, deliberate, and tactile—with bold borders, unambiguous focus highlights, and physical press displacement.

### Buttons
- **Shape:** Sharp rectangular corners (0px radius), `3px solid #000000` border, uppercase bold monospace text, `3px 3px 0 #000000` offset shadow.
- **Primary:** Signal yellow fill (`#ffe600`) with ink black text and `10px 22px` padding.
- **Hover / Focus:** Focus-visible swaps primary or standard buttons into high-contrast `3px solid #000000` outline (`outline-offset: 2px`) plus `0 0 0 3px #ffe600` outer ring; active state translates `3px, 3px` and drops shadow to `none`.
- **Secondary / Compact:** Crisp chalk fill (`#ffffff`) with `7px 10px` padding (standard) or `2px 8px` padding and `2px 2px 0 #000000` shadow (compact `.s` row actions).

### Chips
- **Style:** Crisp chalk background, `2px solid #000000` border, `2px 9px` padding, `0.75rem` bold uppercase text.
- **State:** Status flags inside `.fl` use solid fills with `2px solid #000000` borders—emerald with black text for `OK`, vermilion with black text for `H`, and cobalt with white text for `L`.

### Cards / Containers
- **Corner Style:** Sharp rectangular (0px radius).
- **Background:** Crisp chalk (`#ffffff`).
- **Shadow Strategy:** `6px 6px 0 #000000` hard-offset shadow.
- **Border:** `3px solid #000000`.
- **Internal Padding:** `16px` (`18px` bottom margin between cards).

### Inputs / Fields
- **Style:** `3px solid #000000` border, crisp chalk fill, `7px 10px` padding (`5px 8px` inside dense `.tr` rows).
- **Focus:** Shifts fill directly to signal yellow (`#ffe600`) with pure black ink (`#000000`) and suppressed default outline.
- **Error / Disabled:** Inline `.field-error` messages appear below the input in `0.75rem` crimson (`#7a0000`) paired with `aria-invalid="true"`.

### Navigation
- **Style:** Sticky top flex bar (`3px solid #000000` border, `5px 5px 0 #000000` shadow), divided by `1px solid #000000` vertical seams; inactive tabs are transparent with `12px` bold uppercase text, while the active tab (`.on`) inverts to ink black fill with signal yellow text and no press displacement.

### Range Snapshot & Sparkline Cards
- **Description:** Compact diagnostic cards combine a horizontal shaded emerald reference band (`--band`), an ink-bordered indicator bar or SVG polyline, and clickable `3px`-bordered sparkline buttons (`min-width: 0`) that jump directly to the full SVG trend chart.

## Do's and Don'ts

### Do:
- **Do** keep `border-radius: 0` across every card, input, button, badge, and chart container.
- **Do** preserve `3px solid #000000` borders and `0`-blur hard-offset shadows for structural hierarchy.
- **Do** pair every color-coded clinical flag (`H`, `L`, `OK`) with explicit text labels and accessible live regions.
- **Do** validate layout at `375px`–`420px` widths using `min-width: 0` on flex/grid children and horizontal scroll containers (`.sc`) for wide comparison tables.

### Don't:
- **Don't** introduce rounded corners, soft blurred drop shadows, or low-contrast pastel grays on body copy.
- **Don't** use status colors (vermilion, cobalt, crimson, emerald) for generic decoration outside clinical thresholds and primary actions.
- **Don't** remove `:focus-visible` yellow/black focus framing without an equally high-contrast replacement.
