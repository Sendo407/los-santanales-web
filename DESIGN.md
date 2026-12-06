---
name: Los Santanales de Casado
description: A dark, quiet, gold-lit house site for a classic stone-house mesón in Guadarrama.
colors:
  ink: "#0b0b0b"
  ink-2: "#121110"
  ink-3: "#191714"
  line: "#2a2622"
  line-soft: "#1f1d1a"
  line-gold: "color-mix(in srgb, #c6a66b 28%, #0b0b0b)"
  ivory: "#f2eee6"
  ivory-2: "#d9d2c5"
  muted: "#a8a196"
  gold: "#c6a66b"
  gold-hi: "#e2c891"
  open-green: "#7fb77e"
typography:
  display:
    fontFamily: "Cormorant Garamond, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(3rem, 2.2rem + 4vw, 6rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Cormorant Garamond, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.8rem + 3vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Cormorant Garamond, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.5rem + 0.8vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Cormorant Garamond, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.6rem, 1.25rem + 1.4vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.35
  list-item:
    fontFamily: "Cormorant Garamond, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.4rem, 1.2rem + 0.6vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "Jost, Avenir Next, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  small:
    fontFamily: "Jost, Avenir Next, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Jost, Avenir Next, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.2em"
rounded:
  none: "0px"
  full: "50%"
spacing:
  gutter: "clamp(20px, 5vw, 48px)"
  section: "clamp(96px, 14vw, 180px)"
  max: "1320px"
  header-h: "76px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 30px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.gold-hi}"
    textColor: "{colors.ink}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 30px"
    height: "52px"
  button-header-call:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  link-arrow:
    textColor: "{colors.gold}"
    typography: "{typography.label}"
    padding: "10px 0"
  link-arrow-hover:
    textColor: "{colors.gold-hi}"
  nav-link:
    textColor: "{colors.ivory-2}"
    padding: "8px 0"
  nav-link-active:
    textColor: "{colors.ivory}"
  callbar-call:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "52px"
  photo-frame:
    backgroundColor: "{colors.ink-3}"
    rounded: "{rounded.none}"
---

# Design System: Los Santanales de Casado

## Overview

**Creative North Star: "The Lamplit Mesón"**

A stone house after dark: near-black ground, warm ivory type, and gold used the way a single lamp is used, sparingly, on the things you reach for. The photograph and the white script logo carry the welcome; the type is large, light Cormorant set with generous air, and everything else steps back. Density is low on purpose: few words per screen, long vertical breathing room between sections, one idea per band.

Structure comes from hairlines rather than boxes. Lists are separated by faint gold rules, bands are separated by a one-tone shift of the ground and a soft border, and photographs sit full-bleed or in tall frameless frames. There are no cards, no rounded corners, and no shadows doing structural work. Motion is slow and cinematic for arrivals (images wipe open, titles rise out of a blur, pages crossfade with native cross-document View Transitions, no client router) and quick and tactile for touch (buttons press to 0.97).

The base was pinned by the owner from the Claude Design file "Los Santanales — Web demo", dark version. Text-heavy section stacks with eyebrows, numbered sections and card grids were confirmed rejections.

**Key Characteristics:**
- Near-black warm ground with ivory text; gold is the only accent.
- Cormorant Garamond at weight 400 for every heading and every menu-like list; Jost for body and tracked control labels.
- Square corners everywhere; hairlines and tonal bands instead of cards and shadows.
- Photography full-bleed under dark veils, or in tall frames aligned on an even grid.
- A phone call is always one tap away: gold Llamar in the header, the hero, the visit band, and a fixed bottom bar on mobile.

## Colors

A warm-black and ivory palette lit by one muted antique gold.

### Primary
- **Antique Lamp Gold** (gold): the single accent. Primary call buttons, arrow links, the hairline under the active nav item, focus outlines, text selection, and the map pin.
- **Candle Gold** (gold-hi): hover state of gold elements only (primary button fill, arrow-link text, space titles on hover). Never a resting color.
- **Gold Hairline** (line-gold): gold mixed 28% into ink. The divider between items in menu lists (dishes on the home page, every carta section).

### Neutral
- **Night Ink** (ink): page ground, mobile menu sheet, text on gold.
- **Stone Shadow** (ink-2): alternate band ground for contained sections (kitchen, visit), always paired with soft borders top and bottom.
- **Hearth Black** (ink-3): photo and map placeholder fill, the colour a frame shows before its image loads.
- **Mortar Line** (line): stronger border, used on the mobile call bar's map button.
- **Soft Mortar** (line-soft): the default structural border. Header when scrolled, footer top and bottom rules, band edges, mobile menu dividers, map frame.
- **Warm Ivory** (ivory): headings, primary text, secondary button text and border base.
- **Linen** (ivory-2): secondary text. Nav links at rest, intro paragraphs, footer columns, open status.
- **Field Stone** (muted): tertiary text. Fact labels, footer column heads, carta notes and allergens, inactive carta index links.

### Functional
- **Open Green** (open-green): appears only as the 7px "open now" dot in the open status indicator. It is a state signal, not a palette colour.

### Named Rules
**The One Lamp Rule.** Gold is the only accent and it marks what you can act on or where you are: calls, links, focus, the active page. A gold element that does nothing is a mistake.

**The Gold-Hi Is Hover Rule.** Candle Gold exists only as the hover state of a gold element. Nothing rests in it.

## Typography

**Display Font:** Cormorant Garamond (with Iowan Old Style, Georgia)
**Body Font:** Jost (with Avenir Next, system-ui)

**Character:** A high-contrast old-style serif, always at regular weight and always large, against a clean geometric sans that stays small and quiet. The serif is the voice of the house; the sans is the signage.

### Hierarchy
- **Display** (400, clamp(3rem → 6rem), 1.04, -0.01em): page titles (one H1 per page, in the page intro).
- **Headline** (400, clamp(2.5rem → 4.5rem), 1.04): section headings. Carta section headings step down to clamp(2.25rem → 3.5rem).
- **Title** (400, clamp(1.75rem → 2.25rem), 1.1): space names and other third-level headings.
- **Lead** (400 serif, clamp(1.6rem → 2.5rem), 1.35, max 30ch): the one large serif paragraph that opens a section; the home intro sets it centred at up to 3.25rem, 24ch.
- **List item** (400 serif, clamp(1.4rem → 1.75rem), 1.2): carta dish names; the home dish list runs slightly larger (up to 2.125rem). Each item sits on a gold hairline.
- **Body** (400 Jost, 1.0625rem, 1.7): running text. Intro and supporting paragraphs use 1.125rem in Linen at 38–44ch.
- **Small** (400 Jost, 0.875rem): fact labels and footer column heads in Field Stone, sentence case, no tracking.
- **Label** (500 Jost, 0.8125rem, 0.2em, uppercase): buttons and arrow links. Nav links use the same size at weight 400 and 0.18em; the carta index 0.16em; footer legal links 0.14em.

### Named Rules
**The Labels Are For Controls Rule.** Tracked uppercase Jost appears on things you press (buttons, arrow links, nav, the carta index, the call bar). Headings, fact labels and column heads stay in sentence case without tracking. The single exception is the hero's locality line under the logo ("Restaurante en Guadarrama · Sierra de Madrid"): ivory, 0.75rem, 0.32em, uppercase, parts split by a bare "·" with a 0.9em gap, stacked into two lines without the separator below 560px.

**The Regular Serif Rule.** Cormorant is set at 400 everywhere; scale, not weight, makes hierarchy. Italic is reserved for the house tagline ("Trato y comida exquisitos") and small annotations such as carta notes.

**The Phone Number Is Type Rule.** The phone number, when shown as content rather than a button, is set in Cormorant at 1.75–2.25rem, ivory, no underline.

## Layout

A single centred container (max 1320px) with a fluid gutter (20px → 48px). Sections breathe with a fluid vertical rhythm (96px → 180px); bands that change ground (ink-2) use the same rhythm inside. The header is fixed at 76px, transparent over a hero photo and turning to a blurred 78% ink panel once scrolled or on pages without a hero; anchor scrolling offsets by the header height plus 16px.

Text-and-photo splits are asymmetric (1.4fr 1fr, 1fr 1.25fr); rows of photos are equal columns with tops aligned (the user rejected the staggered version as "descuadrado"). The carta uses a 220px sticky index beside a reading column of up to 1000px, with dish and wine lists in two columns from 1000px.

Viewport-fit rule: no section and no photo may be taller than one screen. Vertical rhythm is `--section: min(clamp(72px, 10vw, 140px), 14svh)` and every photo frame is capped at `--fit: calc(100svh - var(--header-h) - 48px)`.

Page intros sit below the header with clamp(72px → 160px) of top air, a left-aligned title and a 44ch paragraph. The home hero is full viewport height with centred content.

At 899px and below every grid collapses to one column (the home spaces row becomes a horizontal snap scroller instead), the nav becomes a full-screen menu sheet with large serif links, and a fixed 72px call bar sits at the bottom; footer and hero padding reserve that height.

## Elevation & Depth

Flat. Depth is made from three things only: tonal steps in the ground (ink → ink-2 → ink-3), dark gradient veils over photography, and backdrop blur on the fixed header and mobile call bar. There are no structural shadows.

### Shadow Vocabulary
- **Open halo** (`box-shadow: 0 0 0 4px color-mix(in srgb, #7fb77e 22%, transparent)`): a soft ring around the open-now dot. The only box-shadow in the system.
- **Legibility halo** (`text-shadow: 0 1px 18px rgba(11, 11, 11, 0.85)`): a diffuse ink glow behind the hero tagline and locality line, paired with a local radial darkening of the veil behind them. It is part of the veil, not a lift; only text set directly on a photograph gets it.

### Named Rules
**The Veil Not Shadow Rule.** When something must sit above a photograph, darken the photograph with a gradient veil in ink (rgba(11,11,11,…)) rather than lifting the content on a panel or shadow. Small text over a busy area gets a local radial darkening in the veil plus the legibility halo, never a box behind it.

## Shapes

Square. Buttons, photo frames, the map, the menu sheet and the call bar all have 0 radius; the only round shape is the 7px status dot. Borders are 1px hairlines in Soft Mortar or Gold Hairline. Photographs are clipped to their frame with object-fit cover and never get a border, radius or caption box.

## Components

### Buttons
Tall, square, quietly tracked; they feel engraved rather than inflated.
- **Shape:** square corners (0), 52px tall (44px in the header), 0 30px padding, 12px icon gap with a 16px line icon.
- **Primary (gold):** Antique Lamp Gold fill, Night Ink label, gold border. Hover goes to Candle Gold. Reserved for the call action.
- **Secondary (outline):** transparent fill, ivory label, 1px ivory border at 55%. Hover brings the border to full ivory and adds an 8% ivory wash.
- **Press:** every button scales to 0.97 on active (160ms, ease-out-quint). Hover only applies on fine pointers.
- **Focus:** 1px gold outline, 4px offset (global).

### Arrow Link
- **Style:** gold Label type with an 18px trailing arrow, 10px vertical padding for touch.
- **Hover:** text to Candle Gold, arrow slides 4px right (240ms ease-out).
- **Use:** "see more" moves from a section to its page. It is the system's secondary navigation inside content.

### Navigation
- **Desktop:** right-aligned Label links in Linen, 36px apart. A 1px gold hairline grows from the left under the hovered or current link (scaleX, 300ms); current page text is ivory. A compact gold call button closes the row.
- **Mobile (≤899px):** a 48px menu toggle opens a full-height ink sheet with serif links at 2.4rem separated by Soft Mortar rules; the sheet fades and drops 8px into place.

### Call Bar (mobile)
- **Style:** fixed bottom bar, 90% ink with 14px blur and a Soft Mortar top rule, safe-area padded. A full-width gold Llamar button and a 56px square map button outlined in Mortar Line.

### Photo Frame
- **Style:** frameless, square-cornered, Hearth Black fill under the image, aspect ratio set per use. Placeholder frames (until the photo shoot lands) show a warm dark gradient and a small caption naming the shot; they are temporary and not a pattern for new surfaces.
- **Reveal:** on entering the viewport the frame wipes open from top to bottom (clip-path, 1100ms ease-in-out-quart) while the image settles from 1.08 scale (1600ms ease-out).

### Menu List
- **Style:** unstyled list, each item a serif List item line with 16–18px vertical padding and a Gold Hairline beneath (and above the first). Optional notes in small italic Field Stone align to the right on the same baseline.

### Open Status
- **Style:** 7px dot plus Linen text at 0.875rem. Dot is Open Green with its halo when open, gold when opening later today, Field Stone when closed.

### Map
- **Style:** square frame, Soft Mortar border, Hearth Black with a faint warm radial glow, min 420px (520px tall variant, 380px on mobile). A gold pin, serif line and muted note cover it until the visitor loads it. The loaded map is greyscaled and inverted to sit in the dark ground.

## Do's and Don'ts

### Do:
- **Do** keep gold on actions, focus and current-location marks only (The One Lamp Rule).
- **Do** set every heading and menu-like list in Cormorant at 400, and let size carry hierarchy.
- **Do** separate list items with 1px Gold Hairlines and separate bands with a ground step plus a Soft Mortar border.
- **Do** put photographs full-bleed under an ink veil or in tall, square frames that wipe open on entry (the clip-path lives on the image, never on the observed frame).
- **Do** keep the call one tap away on every page: gold primary button in content, header call on desktop, bottom call bar on mobile.
- **Do** press buttons to 0.97 and limit hover effects to fine pointers; honour reduced motion by removing wipes, blurs and scale.

### Don't:
- **Don't** put content in cards, boxes or rounded containers; corners are square and surfaces are flat.
- **Don't** add eyebrows, kickers or numbered labels above headings, or text-heavy section stacks.
- **Don't** use tracked uppercase on headings or non-interactive labels; the hero locality line is the only exception.
- **Don't** add drop shadows to lift content; use the ground steps and veils.
- **Don't** introduce a second accent colour; Open Green is a status signal, not a palette colour.
