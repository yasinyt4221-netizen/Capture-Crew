---
name: Capture Crew
description: An edit deck the visitor plays. Matte black chassis, bone keycaps, red only where the deck is live.
colors:
  page: "#0b0a0a"
  chassis-hi: "#1f1d1c"
  chassis: "#171514"
  chassis-lo: "#100f0e"
  well: "#0a0909"
  ink: "#f1ebe6"
  muted: "#aaa198"
  silk: "rgba(241, 235, 230, 0.5)"
  hairline: "rgba(241, 235, 230, 0.09)"
  hairline-strong: "rgba(241, 235, 230, 0.16)"
  bone-hi: "#e8e2d8"
  bone: "#d6cec3"
  bone-lo: "#bdb4a8"
  bone-skirt: "#8b8379"
  legend: "#1c1917"
  legend-soft: "#48423c"
  dark-hi: "#302c2a"
  dark: "#252220"
  dark-skirt: "#0e0d0c"
  rec-red-hi: "#ff3a2b"
  rec-red: "#ff2418"
  rec-red-lo: "#d9170c"
  red-skirt: "#6e0904"
  key-red-hi: "#e31b0f"
  key-red: "#cc1409"
  key-red-lo: "#b8110a"
  lcd-bg: "#0c0b0a"
  lcd-ink: "#f4e8d8"
typography:
  display:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "clamp(2.3rem, 4.6vw, 4.6rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112.5"
  headline:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "clamp(1.75rem, 3.2vw, 3.1rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112.5"
  title:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "clamp(17px, 1.6vw, 22px)"
    fontWeight: 500
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 112.5"
  body:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
    fontVariation: "'wdth' 87.5"
  label:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 100"
  silk:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.16em"
    fontVariation: "'wdth' 112.5"
  readout:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "26px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.02em"
    fontFeature: "'tnum'"
rounded:
  plate: "4px"
  lcd: "8px"
  key: "10px"
  monitor: "16px"
  tape: "20px"
  screen: "26px"
  chassis: "28px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  gutter: "clamp(16px, 4vw, 48px)"
  section: "clamp(80px, 10vw, 140px)"
  wrap: "1240px"
components:
  key-red:
    backgroundColor: "{colors.key-red}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.key}"
    padding: "0 22px"
    height: "56px"
  key-red-hover:
    backgroundColor: "{colors.key-red-hi}"
  key-bone:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.legend}"
    typography: "{typography.label}"
    rounded: "{rounded.key}"
    padding: "0 18px"
    height: "44px"
  key-bone-hover:
    backgroundColor: "{colors.bone-hi}"
  key-dark:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.key}"
    padding: "0 18px"
    height: "44px"
  key-dark-square:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    size: "44px"
  key-dark-hover:
    backgroundColor: "{colors.dark-hi}"
  service-key:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.legend}"
    rounded: "{rounded.key}"
    padding: "14px 14px 16px"
    height: "112px"
  service-key-lit:
    backgroundColor: "{colors.bone-hi}"
    textColor: "{colors.legend}"
  lcd:
    backgroundColor: "{colors.lcd-bg}"
    textColor: "{colors.lcd-ink}"
    rounded: "{rounded.lcd}"
    padding: "14px 16px"
  chassis:
    backgroundColor: "{colors.chassis}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chassis}"
    padding: "clamp(40px, 5vw, 72px)"
  operator-monitor:
    backgroundColor: "{colors.chassis-lo}"
    textColor: "{colors.ink}"
    rounded: "{rounded.monitor}"
    padding: "18px 16px 16px"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.silk}"
    padding: "12px 14px"
  nav-link-hover:
    textColor: "{colors.ink}"
---

# Design System: Capture Crew

## Overview

**Creative North Star: "The Edit Deck"**

The site is a piece of creator hardware the visitor plays. Every surface is a physical part of one machine: an anodised matte-black chassis held by four screws, bone and charcoal keycaps with real travel, a vertical screen set behind black glass, warm-white LCD readouts recessed into the panel, a knurled knob, and hairline silkscreen printed on the metal. Nothing floats as an abstract web card; if a thing exists on the page, it is a key, a screen, a readout, a monitor or a label on the chassis.

Density is that of a well-laid-out control surface: generous chassis padding, controls grouped tightly by function, one machine per section. A single monospace family (Martian Mono) carries every word, stretched wide for engraved headings and silkscreen, narrowed for running copy. Black and red are the brand's pinned colours; red is the deck's live signal and appears only where something is on, lit, recording or booking.

The world refuses the full-bleed showreel with a centred headline and the dark agency card grid. Its hardware vocabulary (skirted keycaps, LED glows, recessed LCDs, the knob raster) is native, not decoration to be trimmed.

**Key Characteristics:**
- One matte-black chassis material, graded top to bottom with a faint fractal grain.
- Keycaps with a coloured skirt and 3-5px of travel that press down on `:active`.
- Red only for BOOK, lit keys, active tape and REC.
- Warm-white LCD ink on near-black glass for every readout and message preview.
- Martian Mono everywhere, its width axis doing the work a second family would.

## Colors

A near-black, warm-tinted hardware palette with bone keycaps and one signal red split into a light (LED) and a key-face (legible under white legends) family.

### Primary
- **REC Red** (rec-red, with rec-red-hi and rec-red-lo): the lit LED, the REC dot, the selection highlight, the focus ring and the active-tape ring. It is light, not paint: it appears as emitted glow on dark glass.
- **Key-Face Red** (key-red-hi to key-red-lo, skirt red-skirt): the face of the BOOK key only. Darker than REC Red so white legends hold 4.5:1 or better (about 4.7:1 at the brightest stop).

### Neutral
- **Anodised Black** (page, chassis-hi, chassis, chassis-lo, well): page ground and the three-stop chassis gradient; well is the recess ring around the knob.
- **Bone Keycap** (bone-hi, bone, bone-lo, skirt bone-skirt): primary keycap plastic for navigation, channel and service keys.
- **Charcoal Keycap** (dark-hi, dark, skirt dark-skirt): transport, menu, rail and secondary action keys.
- **Charcoal Legend** (legend, legend-soft): legends printed on bone keys; legend-soft for small legends (CH1, CH2) and service icons.
- **Warm Ink** (ink, muted): headings and body copy on the chassis; muted for lead lines, nav and supporting copy.
- **Silkscreen** (silk, hairline, hairline-strong): printed labels and the hairline rules engraved into the panel.
- **LCD Glass** (lcd-bg, lcd-ink): recessed readouts, the DM preview, and the operator nameplates.

### Named Rules
**The Live Signal Rule.** Red means the deck is live: BOOK, a lit key's LED or outline, a playing tape, REC, and the focus ring. Nothing else is red. If a red element cannot be read as "on", it is wrong.

**The Two Reds Rule.** Emitted red (#ff2418 family) is for light: LEDs, REC, glows, rings. Key-face red (#e31b0f to #b8110a) is for surfaces that carry white text. Never put white text on REC Red.

## Typography

**Display Font:** Martian Mono (with ui-monospace, SFMono-Regular, Menlo, Consolas)
**Body Font:** Martian Mono at 87.5% width
**Label/Mono Font:** Martian Mono at 100-112.5% width

**Character:** One technical monospace across the whole machine. Wide, uppercase and tightly tracked it reads as engraving; narrow and lowercase it reads as a calm manual. Loaded with its width (75-112.5) and weight (300-700) axes.

### Hierarchy
- **Display** (500, clamp(2.3rem, 4.6vw, 4.6rem), 0.98, wide, uppercase, -0.03em, balanced): the engraved hero line on the chassis.
- **Headline** (500, clamp(1.75rem, 3.2vw, 3.1rem), 1.02, wide, uppercase, -0.03em, max 16ch): section headings.
- **Title** (500, clamp(17px, 1.6vw, 22px); up to clamp(20px, 2.2vw, 30px) on founder plates, wide, uppercase): names on operator nameplates.
- **Body** (400, 15px / 14px under 640px, 1.65, narrow): lead lines capped at 46-48ch, set in muted.
- **Label** (600, 13px, 0.02em, uppercase; 12px on small keys): keycap legends.
- **Silk** (500, 11-12px, 0.1-0.16em, wide, uppercase): silkscreen labels, nav links, counts, tape labels.
- **Readout** (500, 26px timecode over 12px uppercase lines, tabular numerals): LCD content.

### Named Rules
**The One Family Rule.** Martian Mono is the only typeface. Hierarchy comes from width, weight, case and tracking, never from a second family.

**The Tabular Rule.** Every number that changes (timecode, counts, tape time) uses tabular numerals so the readout never jitters.

## Layout

Content sits in a 1240px wrap with a fluid gutter (clamp(16px, 4vw, 48px)); the hero chassis is allowed wider (1320px) and fills the first viewport (100svh minus the 72px header, capped at 860px). Sections breathe with clamp(80px, 10vw, 140px) vertical padding and open with a two-column head: headline left (1.15fr), supporting copy and controls right (0.85fr), bottom-aligned.

Inside the hero deck the copy and the playable unit split into two columns; the unit itself is screen plus a 232px control column (LCD, channel keys, transport row of 44px keys plus knob). A silkscreen strip with the counts runs across the deck foot on a hairline. Reels run as a horizontal snap rail of tapes that bleeds to the viewport edge while keeping the wrap's inset. The services board pairs a 3-column key grid (rows at least 112px, stretched to match) with the LCD booking column.

Responsive: at 1080px the deck and board stack to one column; at 860px the nav collapses to a full-screen sheet and the service grid drops to two columns; at 640px the screen moves above the copy, chassis radius drops to 22px, crew stacks to one column, and BOOK becomes a fixed bottom key that hides while the hero's own BOOK is visible. Internal gaps step through 8, 12, 14, 16, 20, 24 and 28px.

## Elevation & Depth

Depth is physical, built from layered inset highlights, hard bottom lips and long soft drop shadows, as if each part were machined and lit from above. There are three depths: the chassis and monitors sit proud of the page; keycaps sit proud of the chassis on a coloured skirt; LCDs, screens and the knob well are recessed into the chassis.

### Shadow Vocabulary
- **Chassis** (`inset 0 1px 0 rgba(255,255,255,.07), inset 0 -1px 0 rgba(0,0,0,.7), inset 0 0 0 1px rgba(255,255,255,.025), 0 2px 0 #050404, 0 40px 90px -20px rgba(0,0,0,.85)`): the deck and services board.
- **Keycap skirt** (`inset 0 1px 0 rgba(255,255,255,.55), inset 0 -2px 0 rgba(0,0,0,.12), 0 var(--travel) 0 var(--skirt), 0 calc(var(--travel) + 4px) 12px rgba(0,0,0,.55)`): every key; the hard offset is the keycap's own coloured skirt, collapsing to 1px on press.
- **Recessed LCD** (`inset 0 2px 6px rgba(0,0,0,.9), inset 0 0 0 1px rgba(0,0,0,.8), 0 1px 0 rgba(255,255,255,.06)`): readouts, the DM preview, operator nameplates.
- **Monitor bezel** (`inset 0 1px 0 rgba(255,255,255,.08), inset 0 -2px 0 rgba(0,0,0,.6), 0 0 0 1px #000, 0 3px 0 #050404, 0 28px 52px -16px rgba(0,0,0,.9)`): crew operator monitors.
- **LED glow** (`0 0 4px 1px rgba(255,36,24,.55), 0 0 12px 2px rgba(255,36,24,.35)`): lit LEDs and the REC dot.

### Named Rules
**The Lit From Above Rule.** Every raised part carries a 1px light inset on its top edge and a dark lip at its base; every recessed part carries an inner shadow from the top. Don't add a shadow that contradicts the single overhead light.

**The Emitted Glow Rule.** Glows belong only to things that emit light: LEDs, REC, LCD ink and the BOOK key's red halo. Panels and copy never glow.

## Shapes

Machined, softly radiused rectangles nested by size: chassis 28px, hero screen bezel 26px, tape bezel 20px, glass and monitors 16px, keys 10px, LCDs 8px, nameplates 6px, camera labels and monitor glass 4px. Larger parts get larger corners so nested parts read as set into their parent. Round forms are reserved for working parts: the knob, screws (cross-slotted, 11px) and LEDs (6px). Hairlines are 1px solid on the chassis; dividers inside an LCD are 1px dashed.

## Components

### Keys
Tactile and literal: every action is a keycap that travels.
- **Shape:** gently radiused (10px), min 44px tall; sm 40px, md/lg 56px, square 44-48px.
- **BOOK (red):** key-face red gradient with white legend, a white LED and a faint red halo. Used for booking only, including the header and phone bottom bar.
- **Bone:** bone gradient with charcoal legend; channel keys and secondary navigation ("Watch the reels").
- **Dark:** charcoal gradient with ink legend; transport, rail arrows, tape play/sound, menu, clear.
- **Hover / Press:** hover lightens the gradient (fine pointers only); press moves the key down by its travel minus 1px and collapses the skirt, 110ms ease-out. Focus is the shared 2px red outline at 3px offset.
- **LED:** a 6px dot, dark oxblood (#4a1512) at rest, REC Red with glow when `aria-pressed="true"`.

### Service keys
Large bone keys (112px tall) holding an icon, an LED and an uppercase name. Lit state stays 2px down, gains a 1.5px red inner outline, turns its icon red-lo and lights its LED; the lit keys write themselves into the DM preview.

### LCD readouts
Recessed near-black glass with warm-white ink and a soft text glow, tabular numerals, uppercase 12px lines with a 26px timecode. Also the services DM preview (dashed internal dividers, the count line turns red-hi when keys are lit) and the operator nameplates.

### Screens and tapes
The hero screen is a 9:16 glass inside a 12px black bezel with a glare overlay and a REC tag; the tape bezel is 8px. A playing tape gains a red 1px ring and its track label turns red.

### Operator monitors
Crew portraits set as field monitors: moulded bezel, recessed 4px glass with CAM labels, a tally light that lights bone on hover, and an LCD nameplate in place of a card foot. Hover lifts 2px and gently zooms the portrait.

### Navigation
Sticky 72px (64px under 860px) translucent black bar with a 14px blur that gains a hairline once scrolled. Links are silkscreen-styled in muted, turning ink with a 1px underline that draws from the left on hover. Under 860px the links become a full-screen sheet of 20px rows on hairlines, toggled by a dark square key.

### Knob
An 84px raster knob (procedural render) in a 5px recessed well, rotated by detent per clip; draggable, keyboard-operable as a slider, 220ms ease-out turn.

### Motion
The authored moment is the power-on: the hero glass opens from a horizontal line with a bright desaturated flash (900ms), then channel and BOOK LEDs wake in sequence (420-620ms delays). REC blinks on a 1.6s stepped cycle and stops when the deck is paused. Reduced motion collapses all animation and transition.

## Do's and Don'ts

### Do:
- **Do** build every new element as a part of the machine: a key, a screen, an LCD, a monitor or a silkscreen label on the chassis.
- **Do** keep red to the live signal: BOOK, lit LEDs and outlines, the playing tape, REC and the focus ring.
- **Do** use key-face red (#e31b0f to #b8110a) under any white legend, and REC Red (#ff2418) only for emitted light.
- **Do** give every key a skirt and travel (3px small, 4px default, 5px service) that collapses on press.
- **Do** set LCDs, screens and wells into the chassis with inner shadows; set keys and monitors proud of it.
- **Do** keep every looping light stoppable: REC stops blinking when the deck is paused.
- **Do** use tabular numerals for anything that counts.

### Don't:
- **Don't** introduce a second typeface; vary Martian Mono's width and weight instead.
- **Don't** use red for decoration, headings, borders at rest or panel fills.
- **Don't** put white text on REC Red (#ff2418); it fails contrast.
- **Don't** fall back to a full-bleed showreel with a centred headline or a dark agency card grid.
- **Don't** add glows to panels or copy; only emitters glow.
- **Don't** strip the keycap skirts, LED glows, recessed LCDs or the knob raster as "decoration"; they are the world's native parts.
