---
name: ivkin.dev
description: Alexander Ivkin's blog and consulting site in 80s Memphis pop, with loud geometry, hard ink outlines and a night club dark theme.
colors:
  pink-cream: "#fff1f6"
  paper: "#ffffff"
  ink: "#141414"
  muted-ink: "#4a4548"
  memphis-blue: "#2d5bff"
  memphis-pink: "#ff5c8a"
  memphis-teal: "#00a396"
  memphis-yellow: "#ffd000"
  memphis-purple: "#8b5cf6"
  band-muted: "#d8cfd3"
  code-ink: "#f4f1e6"
  code-blush: "#ffe2ec"
  night-surface: "#222022"
  night-muted: "#cfc5ca"
  night-band: "#000000"
  night-code-blush: "#3a2630"
typography:
  display:
    fontFamily: "Rubik Mono One, Rubik, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  display-xl:
    fontFamily: "Rubik Mono One, Rubik, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 10vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Rubik Mono One, Rubik, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  title-caps:
    fontFamily: "Rubik Mono One, Rubik, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Rubik, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.6vw, 1.875rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Rubik, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  prose:
    fontFamily: "Rubik, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.72
  button:
    fontFamily: "Rubik, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 900
    lineHeight: 1.2
  label:
    fontFamily: "Rubik, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "0.06em"
rounded:
  square: "0px"
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  page: "1280px"
  read: "680px"
  list: "1000px"
  section: "clamp(64px, 8vw, 112px)"
  grid-gap: "26px"
  actions-gap: "16px"
  chip-gap: "10px"
components:
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.square}"
    padding: "14px 24px"
    height: "52px"
  button-primary:
    backgroundColor: "{colors.memphis-blue}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.square}"
    padding: "14px 24px"
    height: "52px"
  button-sun:
    backgroundColor: "{colors.memphis-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.square}"
    padding: "14px 24px"
    height: "52px"
  pill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
    height: "44px"
  pill-active:
    backgroundColor: "{colors.memphis-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
    height: "44px"
  chip:
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "4px 12px"
    height: "34px"
  chip-linked:
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "4px 12px"
    height: "40px"
  post-tile:
    typography: "{typography.title-caps}"
    rounded: "{rounded.square}"
    padding: "26px 24px 22px"
    height: "290px"
  lede-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "18px 22px"
  book-panel:
    backgroundColor: "{colors.memphis-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "clamp(28px, 4vw, 48px)"
  sticker-badge:
    backgroundColor: "{colors.memphis-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "8px 14px"
---

# Design System: ivkin.dev

## Overview

**Creative North Star: "Memphis Pop"**

An 80s Memphis pop room built for one person: loud flat colour, hard ink outlines, offset shadows with no blur, and geometric confetti (squiggle, zigzag, circle, triangle, cross, stripes) that pops in on load. The loudness carries a real photo of Alex and real numbers, so the builder reads as a confident, playful person who ships. Everything is drawn like a sticker sheet: square-cornered slabs, tilted badges, colour blocks that sit on a pink-cream ground with an ink dot grid.

The dark theme is the night club: the same sticker sheet switched onto an ink floor, with cream outlines and hot pink shadows. Nothing is redrawn for dark; the theme only swaps the custom properties that outlines, shadows and grounds read from.

The world rejects the dark dev-portfolio, the austere résumé, and agency gloss (slick gradients, soft shadows, stock imagery).

**Key Characteristics:**
- Pink-cream ground with an ink dot grid behind hero areas; ink bands for featured content and the footer.
- Every filled shape carries an ink outline (3px, 4px on large slabs) and, when it lifts, a zero-blur offset shadow.
- Four tone colours (blue, pink, teal, yellow) fill topics, tiles, roles and stickers; purple is reserved for shadows and shapes.
- Rubik Mono One in uppercase for display; Rubik at heavy weights for everything a person reads.
- Springy motion: things pop, tilt and lift; reduced motion turns all of it off.

## Colors

Flat Memphis primaries on a pink-cream ground, held together by one ink.

### Primary
- **Memphis Blue** (#2d5bff, `--blue`): the primary action (`.button-primary`), the AI topic, the focus ring in light mode. The only tone that takes white text.
- **Memphis Pink** (#ff5c8a, `--pink`): the Startups topic, the logo mark, outlined display words (`.pop`), link underlines and list markers in prose, the portrait frame shadow, and every hard shadow in the night club.

### Secondary
- **Memphis Teal** (#00a396, `--teal`): the Hackathons topic, the hero highlight box (`.hl`), blockquote shadows.
- **Memphis Yellow** (#ffd000, `--yellow`): the Ace Trace topic, the active nav pill, `.button-sun`, the booking panel, the round arrow buttons, selection, table headers, the night club focus ring.

### Tertiary
- **Memphis Purple** (#8b5cf6, `--purple`): shadow colour for the hero lede card and code blocks, and a shape colour. It never fills a surface that carries text.

### Neutral
- **Pink-cream** (#fff1f6, `--bg`): the light ground and the text colour inside ink bands (`--band-ink`).
- **Paper** (#ffffff, `--surface`): cards, pills, lede cards and the default button.
- **Ink** (#141414, `--ink`, `--line`, `--hard`, `--band`): text, outlines, hard shadows and the band ground in light mode.
- **Muted ink** (#4a4548, `--muted`): secondary paragraphs (About body, role achievements).
- **Band muted** (#d8cfd3, `--band-muted`): legal and meta text inside the light-mode footer band.
- **Code ink** (#f4f1e6, `--code-ink`) on ink (`--code-bg`) for code blocks; **Code blush** (#ffe2ec, `--code-inline`) behind inline code.
- **Night club** overrides on `:root.dark`: ground becomes ink (#141414), surface **Night surface** (#222022), text and outlines pink-cream, muted **Night muted** (#cfc5ca), hard shadows Memphis Pink, band **Night band** (#000000), inline code **Night code blush** (#3a2630), focus Memphis Yellow.

### Named Rules
**The Tone Pair Rule.** Colour fills come only from the `.tone-*` classes, which set `--tone` and its paired `--on-tone`: blue takes white (#ffffff), pink, teal and yellow take ink (#141414), and `tone-plain` falls back to surface and ink. Never set text on a Memphis colour without its pair.

**The Topic Owns Its Colour Rule.** Topics map to tones in `src/lib/topics.ts`: AI is blue, Startups pink, Hackathons teal, Ace Trace yellow. A post takes the tone of its first topic (pink when it has none), and that tone colours its tile, list row hover, post header, h2 bars and prev/next cards. Sequences without a topic (years, career stops, roles, skills) cycle blue, pink, teal, yellow via `toneAt`.

**The Fixed Ink Rule.** Outlines on tone fills, stickers and the photo frames stay ink (#141414) in both themes; only outlines on the ground (`var(--line)`) flip to cream in the night club.

## Typography

**Display Font:** Rubik Mono One (fallback Rubik, system sans), always uppercase at weight 400 with slight negative tracking: blocky, wide, loud.
**Body Font:** Rubik at 400 to 900; heavy weights (800 and 900) do the work of labels, titles and buttons.
**Mono:** ui-monospace, SF Mono, Menlo, Consolas, for code only.

### Hierarchy
- **Display XL** (Rubik Mono One, clamp(3rem, 10vw, 7rem), line-height 0.9, -0.04em): page names on Writing; Work with me runs clamp(2.75rem, 9vw, 6.5rem) at 0.92 and tag pages clamp(2.5rem, 8vw, 5.5rem) at 0.95.
- **Display** (Rubik Mono One, clamp(2rem, 5vw, 4.25rem), line-height 1.04, -0.03em): the home h1; post titles use clamp(2rem, 4.6vw, 3.5rem) at 1.06.
- **Headline** (`.section-title`, Rubik Mono One, clamp(2rem, 5vw, 3.5rem), line-height 1, -0.02em): every section heading.
- **Title caps** (Rubik Mono One, clamp(1.25rem, 2vw, 1.5rem), 1.12): post tile titles, service titles, the footer sign and sticker badges at 0.875rem.
- **Title** (Rubik 800, clamp(1.375rem, 2.6vw, 1.875rem), 1.12, -0.02em): post list rows and role titles (900), where long titles must stay readable.
- **Body** (Rubik 400, 1.125rem, line-height 1.6); **Prose** (1.1875rem, 1.72, measure 680px) for post bodies, with h2 at 1.75rem/900 and h3 at 1.375rem/800.
- **Button** (Rubik 900, 1.0625rem, 1.2).
- **Label** (Rubik 800 or 900, 0.8125rem, 0.06em, uppercase): chips, tile meta, career years, prev/next labels.

### Named Rules
**The Caps For Shouting Rule.** Rubik Mono One is for headings, stickers and short titles only. Anything longer than a tile title, and every paragraph, is set in Rubik.

## Layout

A 1280px page (`--page`) with a fluid gutter of clamp(16px, 4vw, 56px). Reading surfaces narrow down: post bodies, comments and prev/next run at 680px (`--read`), post lists at 1000px, post headers at 860px. Sections are separated by clamp(64px, 8vw, 112px) of top padding (`.block`).

Hero areas are full-bleed bands with the dot grid (`.dots`, 1.6px ink dots on a 26px grid) and a radial ground-colour mask behind the copy so text never sits on dots. The home hero is a 1.6fr / 1fr split (copy, portrait); New drops is a three-column tile grid with 26px gaps; the career track is five columns. Breakpoints observed: 960px (heroes, tiles, about and book collapse to one column), 860px (career to two columns), 800px (footer stacks), 640px (header nav goes full width, list arrows hide, some shapes hide), 560px and 480px (skills and career to one column).

Full-width ink bands (`--band`) hold New drops and the footer, bounded by 4px rules.

### Named Rules
**The Band Re-scope Rule.** Inside an ink band, re-scope `--line` to `--band-ink` and `--hard` to `--pink` on the band element (as `.drops` does) so components inside flip their outlines and shadows without variants.

## Elevation & Depth

No blur anywhere. Depth is a hard offset shadow, flat colour, zero blur, cast down and right, plus tilt. The default shadow colour is `--hard` (ink in light, pink in the night club); cream cards often cast a coloured shadow instead.

**Shadow Vocabulary**
- `--shadow` (6px 6px 0 var(--hard)): buttons, service cards, prev/next cards.
- `--shadow-lg` (10px 10px 0 var(--hard)): booking panels, experience roles.
- Hover lift: 8px 8px 0 var(--hard) on buttons; press drops to 2px 2px.
- Small stickers: 3px 3px 0 #141414 (logo mark, post-header chips), 4px 4px 0 var(--hard) (year stickers, arrow buttons), 5px 5px 0 var(--hard) (career stops).
- Coloured casts: 8px 8px 0 var(--purple) on the hero lede card and 6px 6px 0 var(--purple) on code blocks; 8px 8px 0 var(--teal) on the Work with me lede; 6px 6px 0 var(--teal) on blockquotes; 14px 14px 0 var(--pink) on the hero portrait.
- Post tiles have no resting shadow and lift to 10px 10px 0 var(--band-ink) on hover.

### Named Rules
**The Hard Shadow Rule.** Every shadow is an offset with 0 blur and a flat colour. Elements lift by moving up-left as their shadow grows, and press by moving down-right as it shrinks.

## Shapes

Rectangles are square-cornered. The only rounding is total: pills (999px) for navigation, footer links, the back link and hobby tags, and circles (50%) for arrow buttons, the about blob and the circle shape. There is no intermediate radius.

Outlines are 3px (`--border`) on controls, chips, cards and stickers and 4px (`--border-bold`) on tiles, big panels, photos and band edges; 2px is used for inline code, table cells, prose h2 bars and company tags. Dashed 2px lines divide skill lists; a 3px dashed outline offset 6px marks the current career stop.

Tilt is part of the shape language: stickers and badges rotate 6 to 8 degrees, highlight boxes and year stickers -2 to -3, cards and career stops ±0.4 to 2. Paragraph text never rotates.

The geometric confetti (`Shape.astro`: squiggle, zigzag, circle, triangle, cross, stripes) is absolutely positioned, `aria-hidden`, coloured from the Memphis palette or ink, with circles, triangles and stripes outlined in `--line`. Post list bullets cycle circle, diamond and triangle.

### Named Rules
**The Ink Outline Rule.** Every filled shape, card, photo and control carries an ink outline. A colour block without an outline is unfinished.

## Components

### Buttons
Chunky sticker slabs that lift on hover. Square corners, 3px outline in `--line`, 52px minimum height, 14px 24px padding, Rubik 900 at 1.0625rem, `--shadow` at rest. Hover translates -2px -2px with an 8px shadow; active translates 4px 4px with a 2px shadow, both on `--spring` over 220ms. Variants: default (surface, ink), `.button-primary` (blue, white, fixed ink outline), `.button-sun` (yellow, ink, fixed ink outline). Inside the yellow booking panel the default button turns white with ink. Arrows inside links nudge 3px on hover.

### Pills
Rounded navigation. 44px tall, 8px 18px, 3px outline, surface fill, Rubik 800 at 0.9375rem. Hover tilts -3deg. Active page: yellow fill with ink outline. Footer links are the same pill in band colours and fill pink on hover; the back link is a surface pill with an ink outline.

### Chips
Square topic stickers in the topic's tone: 34px tall (40px when linked), 4px 12px, 3px fixed ink outline, Label type. Linked chips tilt -3deg and scale 1.05 on hover. Free tags use `tone-plain` with a `#` prefix.

### Post Tile
The New drops card, used inside the ink band. A tone-filled slab with a 4px outline, no resting shadow, 290px minimum height, Rubik Mono One title, 600-weight description and uppercase meta pinned to the bottom. Hover lifts -4px and tilts -1deg with a 10px cream shadow. The newest tile wears a tilted yellow "New!" sticker (pink on a yellow tile).

### Post List Row
The archive row. A grid of a 40px geometric bullet, the body (meta, Rubik 800 title, description, chips) and a yellow circular arrow button. Rows are divided by 3px rules. On hover or focus-within the tone floods in from the left (background-size 0 to 100% over 380ms `--ease-out`), the bullet spins 90deg and the arrow nudges right. Year groups open with a tilted tone sticker.

### Lede Card
The hero intro paragraph on a paper card: 3px outline, 18px 22px padding, 1.1875rem, with a coloured 8px hard shadow (purple on home, teal on Work with me).

### Booking Panel
The closing call to action: a yellow slab with a 4px ink outline and `--shadow-lg`, a Shape breaking its top edge, a section title and the primary and white buttons. On Work with me it splits into copy and an ink Calendly slot.

### Career Track
Five tone cards, alternately tilted ±2deg, joined by 4px ink connectors, 5px hard shadows; the current stop wears a dashed outline.

### Experience Role
A paper card with a 4px outline and 10px hard shadow, split into a 300px tone rail (title, company tag, period, a corner circle, diamond or triangle) and a body with diamond-bulleted achievements.

### Post Header and Prose
The post opens on a full-width band in the post's tone with a back pill, display title, dek, an ink date chip and topic chips. Prose h2s carry a 64px by 10px tone bar; links underline 4px pink and turn yellow with a wavy line on hover; images and video get an outline and 8px hard shadow; `hr` is a row of pink dots; code blocks are ink with a purple shadow; table headers are yellow.

### Sticker Badge
Small Rubik Mono One labels in a tone fill with a 3px ink outline, rotated 6 to 8 degrees, pinned over a corner of a photo or tile ("15+ yrs", "Est. BCN", "New!").

## Do's and Don'ts

### Do:
- **Do** pull every colour fill from a `.tone-*` class so `--tone` and `--on-tone` stay paired.
- **Do** give every filled element an ink outline: 3px (`--border`) on controls and stickers, 4px (`--border-bold`) on tiles, panels and photos.
- **Do** cast shadows as zero-blur offsets: `--shadow` (6px 6px 0) or `--shadow-lg` (10px 10px 0), or a flat Memphis colour on paper cards.
- **Do** re-scope `--line` and `--hard` on any new ink band instead of writing dark variants of components.
- **Do** colour post surfaces by topic through `src/lib/topics.ts`, never by hand.
- **Do** use `--spring` (cubic-bezier(0.34, 1.56, 0.64, 1)) for pops, tilts and lifts, `--ease-out` for fills and colour, and remove transforms and transitions under `prefers-reduced-motion`.
- **Do** keep a radial ground-colour mask between the dot grid and any copy.

### Don't:
- **Don't** use blurred shadows, glows, glassmorphism or gradient fills; that is the agency gloss this world rejects.
- **Don't** use corner radii other than 0, 999px pills and 50% circles.
- **Don't** set white text on pink, teal or yellow, or any text on a purple fill.
- **Don't** set paragraphs or long list titles in Rubik Mono One.
- **Don't** rotate body text; tilt belongs to stickers, cards and highlight boxes.
- **Don't** drift toward a dark dev-portfolio or a plain-text résumé; the night club keeps every colour block, outline and shape.
