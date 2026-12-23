---
name: Los Santanales de Casado
description: A night-and-day house site for a stone-house restaurant in Guadarrama, black and white with a rose hand and one burgundy call.
colors:
  ink: "#0b0b0b"
  ink-2: "#121212"
  ink-3: "#171717"
  line: "#2a2a2a"
  line-soft: "#1e1e1e"
  line-accent: "color-mix(in srgb, #c9616f 34%, #0b0b0b)"
  fg: "#f5f5f5"
  fg-2: "#d6d6d6"
  muted: "#a6a6a6"
  accent: "#c9616f"
  accent-hi: "#e08a96"
  cta: "#7b1e2b"
  cta-hi: "#5a1520"
  tint: "rgba(201, 97, 111, 0.14)"
  day-ink: "#ffffff"
  day-ink-2: "#f6f4f2"
  day-ink-3: "#ece9e6"
  day-line: "#dcd8d4"
  day-fg: "#151515"
  day-fg-2: "#3a3a3a"
  day-muted: "#5c5c5c"
  day-accent-hi: "#4f111b"
  day-tint: "rgba(123, 30, 43, 0.07)"
  open-green: "#7fb77e"
typography:
  display:
    fontFamily: "Allura Titulos, Snell Roundhand, cursive"
    fontSize: "clamp(2.5rem, 1.9rem + 2.6vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0"
  headline:
    fontFamily: "Allura Titulos, Snell Roundhand, cursive"
    fontSize: "clamp(2rem, 1.55rem + 1.9vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0"
  title:
    fontFamily: "Allura Titulos, Snell Roundhand, cursive"
    fontSize: "clamp(1.8rem, 1.6rem + 0.8vw, 2.3rem)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0"
  lead:
    fontFamily: "Montserrat, Avenir Next, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.6rem)"
    fontWeight: 300
    lineHeight: 1.55
  list-row:
    fontFamily: "Montserrat, Avenir Next, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.4vw, 1.375rem)"
    fontWeight: 300
    lineHeight: 1.3
  body:
    fontFamily: "Montserrat, Avenir Next, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 300
    lineHeight: 1.75
  statement:
    fontFamily: "Montserrat, Avenir Next, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 2.2
    letterSpacing: "0.42em"
  label:
    fontFamily: "Montserrat, Avenir Next, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.22em"
  nav-label:
    fontFamily: "Montserrat, Avenir Next, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.16em"
  field-label:
    fontFamily: "Montserrat, Avenir Next, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0.3em"
rounded:
  none: "0px"
  full: "50%"
spacing:
  gutter: "clamp(20px, 5vw, 40px)"
  section: "min(clamp(72px, 10vw, 130px), 14svh)"
  max: "1320px"
  header-h: "80px"
  fit: "calc(100svh - 80px - 48px)"
components:
  button-primary:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.fg}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 32px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.cta-hi}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 32px"
    height: "52px"
  header-reserva:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.fg}"
    typography: "{typography.nav-label}"
    rounded: "{rounded.none}"
    padding: "13px 24px"
  header-reserva-hover:
    backgroundColor: "{colors.cta-hi}"
  hero-box:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    rounded: "{rounded.none}"
    padding: "0 40px"
    height: "52px"
  link-arrow:
    textColor: "{colors.accent}"
    typography: "{typography.nav-label}"
    height: "44px"
  link-arrow-hover:
    textColor: "{colors.accent-hi}"
  nav-link:
    textColor: "{colors.fg}"
    typography: "{typography.nav-label}"
    padding: "12px 16px"
  callbar-call:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.fg}"
    typography: "{typography.nav-label}"
    rounded: "{rounded.none}"
    height: "52px"
  menu-row:
    textColor: "{colors.fg}"
    typography: "{typography.list-row}"
    padding: "18px 4px 18px 0"
  menu-row-hover:
    backgroundColor: "{colors.tint}"
    padding: "18px 4px 18px 14px"
  zigzag-text:
    backgroundColor: "{colors.ink-2}"
    padding: "clamp(32px, 5vw, 64px)"
  photo-frame:
    backgroundColor: "{colors.ink-3}"
    rounded: "{rounded.none}"
---

# Design System: Los Santanales de Casado

## Overview

**Creative North Star: "Night and Linen"**

The house in two lights. By night (the default) it is a near-black room with white type and a single rose hand that points at what you can touch; by day it turns to white linen with the same hand in burgundy. Between the two, the photographs do the talking: real rooms, real wood, real plates, each one sized to fit the screen and revealed as you reach it. Headings are set in Allura, a script that echoes the logo; everything else is Montserrat, light (300) for text, small and widely tracked for the few controls. Density is low: few words per screen, one idea per section, and no section taller than the viewport.

Structure comes from alignment, tone and hairlines, never boxes. Sections are equal two-column grids: a text panel one tone off the ground beside a photograph, alternating sides down the home page, broken once by a full-bleed photo scene. Lists are rows on 1px rules with a rose arrow. Corners are square; the only circles are small controls floating over photos and the status dot. Photographs carry black gradient veils where text sits on them instead of panels or shadows.

The base is pinned by the owner from the Claude Design file "Los Santanales — Web demo" (dark), with its "Blanco" variant as day mode. Eyebrows, kickers, numbered sections, cards and text-heavy stacks are confirmed rejections. Reservations are by phone only; there are no forms.

**Key Characteristics:**
- Two themes from one token set: night (ink #0b0b0b, white type, rose accent) by default, day (white, near-black type, burgundy accent) via the sun/moon toggle.
- Allura for page and section headings. Montserrat for everything else: 300 for body, 400 for tracked controls and labels, 500 for button labels.
- Burgundy belongs to the phone call alone; rose marks links, labels, focus and the current page.
- Square corners, flat surfaces, hairlines and tonal steps; veils over photos instead of panels.
- Every section and every photo fits one screen; grids are equal and aligned.

## Colors

Monochrome night and day grounds with two reds: a soft rose that points and a deep burgundy that calls.

### Primary
- **Old Rose** (accent): night-mode accent. Arrow links and their arrows, the drawn underline under the current nav link, small field labels (fact terms, footer heads), focus outlines, the current page in the mobile drawer, the map pin, the "opening later" status dot. In day mode the accent becomes Burgundy.
- **Blush** (accent-hi): hover state of rose elements only. Nothing rests in it.
- **Rose Hairline** (line-accent): rose mixed 34% into ink. The rule between carta dishes and the border of the dish photo dialog.
- **Rose Wash** (tint): rose at 14%. Hover and press background on nav links, menu rows and drawer links. Day mode uses Day Wash.

### Secondary
- **Burgundy** (cta): the call to reserve by phone. Header "Reserva" button, mobile call bar, primary button, skip link and text selection. In day mode it is also the accent.
- **Deep Burgundy** (cta-hi): hover of the burgundy call at night. Day mode hovers to Oxblood (day-accent-hi) for both accent and call.

### Neutral
- **Night Ink** (ink): page ground at night; the header's fading background and drawer.
- **Charcoal** (ink-2): zigzag text panels and the dish dialog. Day: **Linen** (day-ink-2).
- **Coal** (ink-3): photo, map and carousel fill before an image paints. Day: **Stone Linen** (day-ink-3).
- **Graphite Line** (line): menu-row and drawer rules, the call bar's map button border. Day: **Day Line**.
- **Soft Line** (line-soft): structural borders: footer rules, call bar top, map frame.
- **White** (fg): headings and primary text at night; also the label on every burgundy surface in both themes. Day text is **Night Type** (day-fg).
- **Pale Grey** (fg-2): intro paragraphs, footer columns, open status. Day: **Day Grey** (day-fg-2).
- **Ash** (muted): zigzag paragraphs, carta index at rest, notes. Day: **Day Ash** (day-muted).
- **Paper** (day-ink): page ground in day mode.

### Functional
- **Open Green** (open-green): only the 7px "open now" dot and its halo. A status signal, not a palette colour.

### Named Rules
**The One Call Rule.** Burgundy fills exactly one kind of thing: the phone call to reserve (header Reserva, mobile call bar, primary button). The hero box is the exception that proves it: over the photograph it stays a white outline.

**The Rose Points Rule.** Rose marks what you can follow or where you are: links, arrows, focus, current page, small field labels. Rose never fills a surface larger than a hover wash.

**The Forced Night Rule.** Anything set on a photograph (hero, welcome, the header while transparent over the hero) keeps night tokens in day mode too, so white type always sits on a dark veil.

## Typography

**Display Font:** Allura 400 (with Snell Roundhand, cursive), self-hosted via @fontsource and enlarged with `size-adjust: 145%` in `global.css`. Never uppercase, never tracked.
**Body Font:** Montserrat (with Avenir Next, system-ui), self-hosted via @fontsource at 300, 400 and 500. Also used for tracked uppercase labels, wine regions, the legal page and the PDF menus.

**Character:** A script for headings, in the hand of the logo, over one geometric sans in two voices: light and quiet for reading text; small, upper case and widely tracked for the few things you press and the house's statement lines.

### Hierarchy
- **Display** (Allura 400, clamp(2.5rem → 4.25rem), 1.25, 0): page titles, one H1 per page in the page intro. Sentence case.
- **Headline** (Allura 400, clamp(2rem → 3.25rem), 1.25, 0): section headings. Carta sections step up to clamp(2.25rem → 3.5rem); the groups row steps down to 2.5rem.
- **Title** (Allura 400, clamp(1.8rem → 2.3rem), 1.25, 0): third-level headings.
- **Lead** (300, clamp(1.25rem → 1.6rem), 1.55, max 30ch): the one large paragraph that opens a scene (kitchen).
- **List row** (300, clamp(1.125rem → 1.375rem)): menu-index rows and drawer links (1.375rem); carta dish names slightly smaller.
- **Body** (300, 1.0625rem, 1.75): running text, 42–46ch. Intro text 1.125rem in Pale Grey at 44ch. Bold is 500.
- **Statement** (400, 0.8125–0.9375rem, 0.42em, uppercase, 2.2): the hero's "Restaurante en Guadarrama" line (0.875rem, 0.45em) and the welcome heading. Large, centred, alone on a photograph.
- **Label** (500, 0.8125rem, 0.22em, uppercase): button labels. The hero box label is 500 at 0.3em.
- **Nav label** (400, 0.8125rem, 0.16–0.22em, uppercase): nav links, header Reserva, call bar, carta index, arrow links.
- **Field label** (400, 0.75rem, 0.3em, uppercase, rose): fact terms (dt) and footer column heads. They name a field directly above its value; they never introduce a heading.

### Named Rules
**The Light Weight Rule.** Headings are Allura 400, untracked and in sentence case; size, not weight, makes hierarchy.

**The Tracking Is For Controls Rule.** Tracked uppercase (0.16–0.45em) appears only on controls (nav, buttons, arrow links, call bar, carta index), on small rose field labels, and on the hero and welcome statement lines. Never as an eyebrow or kicker above a heading.

## Layout

One centred container (max 1320px) with a fluid gutter (20px → 40px). Vertical rhythm is `--section`, which also scales with screen height so that no section exceeds one screen; every photo frame is capped at `--fit` (the viewport under the header, less 48px). The header is fixed at 80px (66px once scrolled); anchors offset by header height plus 16px.

The home page is a sequence of equal two-column rows. Zigzag rows put a Charcoal text panel (content centred vertically, clamp(32px → 64px) padding) beside a photograph, alternating sides; row height is min(clamp(340px → 460px), screen). The carta band and the contact band use the same equal split. One full-bleed photo scene (Gastronomía) with text bottom-left breaks the rhythm; the welcome is a centred statement over a veiled photo. The hero is exactly one screen tall.

The carta page is a 220px sticky index beside a reading column (max 1000px), dishes in two columns on desktop so each section fits a screen. Page intros sit under the header with clamp(72px → 160px) of air, a left-aligned title and a 44ch paragraph.

At 899px and below grids collapse to one column, the nav moves into a right-side drawer, and a fixed 72px call bar appears at the bottom (footer reserves its height). The header Reserva shows the phone number from 1180px up.

## Elevation & Depth

Flat. Depth comes from tonal steps (ink → ink-2 → ink-3), black gradient veils over photographs, and the header's own background, which fades out through a 36px gradient mask instead of ending on a hard edge. The only overlays are the mobile drawer and the dish photo dialog, both over a dimmed (and, for the dialog, 6px-blurred) backdrop.

### Shadow Vocabulary
- **Open halo** (`box-shadow: 0 0 0 4px color-mix(in srgb, #7fb77e 22%, transparent)`): ring around the open-now dot. The only box-shadow.
- **Legibility halo** (`text-shadow: 0 1px 12–14px rgba(0,0,0,0.7–0.8)`): behind the hero statement line and the hero open status only; part of the veil, not a lift.

### Named Rules
**The Veil Not Panel Rule.** Text on a photograph gets a black gradient veil (radial where the text sits, linear top and bottom or from the side), never a box, card or drop shadow behind it.

## Shapes

Square. Buttons, panels, photo frames, the map, the dialog, the drawer and the call bar have 0 radius. The only circles are small controls floating over photographs (carousel arrows at 44px and dots at 8px, the dialog's close button) and the 7px status dot. Borders are 1px hairlines. Photos are cropped to their frame with object-fit cover and never get a border or caption box.

## Components

### Buttons
Square and engraved: a thin outline or a solid burgundy block, tracked small caps.
- **Shape:** square, 52px tall, 0 32px padding, 12px gap to a 16px line icon.
- **Primary (call):** Burgundy fill and border, white label; hover to Deep Burgundy.
- **Outline:** transparent, fg label, 1px border at 60% fg; hover brings the border to full fg and adds an 8% fg wash.
- **Press:** scale(0.97), 160ms ease-out. Hover applies only on fine pointers. Focus: 1px accent outline, 4px offset.

### Arrow Link
- Rose nav-label text with an 18px trailing arrow, 44px touch height. Hover: text to Blush, arrow slides 4px right (240ms). Moves from a section to its page.

### Navigation (header)
- Fixed header over a fading masked ground (90% ink, 72% with backdrop support), transparent with a top black gradient over the hero. Logo 148px (118px scrolled).
- Desktop links: fg nav-labels, 12px 16px padding; the current page gets a 1px rose underline drawn from the left (scaleX, 300ms); hover adds the Rose Wash.
- Then the sun/moon theme toggle (44px, shows the mode you switch to) and the burgundy Reserva button, which adds the phone number from 1180px.
- Mobile: a right-side drawer (min(86vw, 380px), ink, slides in 520ms) over a 55% black scrim; links are 1.375rem light rows on Graphite rules that slide in from 24px with a 60ms stagger; current page in rose; a call button and the phone and socials below.

### Hero (signature)
- One screen of photograph under a veil; the "Restaurante en Guadarrama" statement line under the header; the white script logo centred (min(600px, 78vw)); at the foot a 1px white-outlined box split by a half-opacity rule into "Reserva" (500, 0.3em) and the phone number with a handset icon, with the open-now status beneath. Hover washes each half at 10% white.
- Items fade in from a 10px blur (1200ms, staggered); the photo settles from 1.06 scale (2400ms).

### Zigzag Row (signature)
- Equal two columns: Charcoal text panel (title, Ash paragraph at 42ch, arrow link) beside a full-height photo; `.rev` swaps sides. The salon row holds a two-photo carousel with round arrows and dots over the image.

### Menu Row (signature)
- Index rows to carta sections: list-row type, 1px Graphite rules above the first and below each, rose 18px arrow at the right. Hover: Rose Wash and the row indents to 14px while the arrow slides 4px.

### Mobile Call Bar
- Fixed bottom bar under 900px: 90% ink with 14px blur, Soft Line top rule, safe-area padding; a full-width burgundy call and a 56px square map button outlined in Graphite. It slides away while the hero box is visible.

### Photo Frame
- Square, Coal fill, capped at `--fit`. On entering view the image wipes open top to bottom (clip-path, 1100ms ease-in-out) while settling from 1.08 scale (1600ms). The clip lives on the image inside a still frame so the observer can see it.

### Open Status
- 7px dot plus Pale Grey text at 0.875rem: Open Green with halo when open, rose when opening later today, Ash when closed.

### Map
- Square Coal frame with a Soft Line border and faint radial glow, 420px (520px tall variant, 260px on mobile). A rose pin and short text cover it until loaded; the loaded map is greyscaled (and inverted at night).

### Footer
- Soft Line rules top and bottom; logo beside three columns in Pale Grey with rose field-label heads; the phone as plain 1.375rem type.

### Motion
- Page changes use native cross-document View Transitions (320ms fade); header and call bar stay still. Page intro title and text rise 12px from a 6px blur (1000ms, 120ms stagger). All of it, including wipes and blurs, is removed under prefers-reduced-motion.

## Do's and Don'ts

### Do:
- **Do** keep burgundy on the phone call only (The One Call Rule) and rose on links, arrows, focus, current page and small field labels.
- **Do** set headings in Allura 400, sentence case, with no tracking.
- **Do** build sections as equal, aligned two-column grids; break the rhythm with at most one full-bleed photo scene.
- **Do** keep every section and photo within one screen (`--section`, `--fit`).
- **Do** put text on photos over black gradient veils and keep those areas on night tokens in day mode.
- **Do** use real client photographs, revealed with the clip-path wipe on a still frame.
- **Do** press buttons to 0.97, limit hover to fine pointers, and remove all motion under reduced motion.

### Don't:
- **Don't** put a tracked uppercase eyebrow, kicker or section number above a heading.
- **Don't** use cards, rounded containers or drop shadows; corners are square and surfaces flat.
- **Don't** round anything except small controls floating over photos and the status dot.
- **Don't** add reservation forms; the reservation is a phone call.
- **Don't** fill the hero box with burgundy; over the photo it is a white outline.
- **Don't** introduce a third font, or treat Open Green as a palette colour.
- **Don't** stagger or offset grid columns; tops and edges align.
