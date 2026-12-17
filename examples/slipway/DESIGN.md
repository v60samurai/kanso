---
version: alpha
name: Slipway
description: The public board of a fictional boatyard. Which bay holds which boat, and can it go out on the next tide.
colors:
  ground: "#ffffff"
  desk: "#eeeeee"
  ink: "#000000"
  ink-soft: "#666666"
  line: "#aaaaaa"
  line-row: "#bfbfbf"
  line-faint: "#dddddd"
  offset: "#bbbbbb"
  dots: "#777777"
  accent: "#ffb700"
  go: "#00794c"
  stop: "#ff4136"
  focus: "#002dce"
typography:
  figure:
    fontFamily: Archivo
    fontSize: 96px
    lineHeight: 80px
    fontWeight: 700
    letterSpacing: -0.02em
  name:
    fontFamily: Archivo
    fontSize: 16px
    lineHeight: 19px
    fontWeight: 700
  title:
    fontFamily: Archivo
    fontSize: 14px
    lineHeight: 17px
    fontWeight: 700
  body:
    fontFamily: Archivo
    fontSize: 14px
    lineHeight: 21px
    fontWeight: 400
    letterSpacing: 0.035em
  tag:
    fontFamily: JetBrains Mono
    fontSize: 14px
    lineHeight: 17px
    fontWeight: 500
    letterSpacing: 0.1em
  label:
    fontFamily: JetBrains Mono
    fontSize: 12px
    lineHeight: 16px
    fontWeight: 500
    letterSpacing: 0.06em
rounded:
  none: 0px
spacing:
  row: 6px
  gap: 8px
  section: 28px
  control-touch: 44px
---

## Overview

A public board that answers two questions without a click: which bay holds which boat, and can it go out on the next tide. It reads like a printed title block. The canvas is in `taste/title-block`.

## Colors

- `accent` fills the one action on a screen. Nothing else is amber.
- `go` is the READY tag only.
- `stop` is the 10px dot, and only for the tide: where it is now, or a boat that will miss it.
- A held bay gets an `ink` tag, not a red one.
- The ink bar in the title block is the only other color. It carries no meaning.

## Typography

- `figure` appears once per page, on the number people come for. Set it and `name` at 78% width.
- Everything else is 14px. Show rank with weight and place, not size.
- `tag` is for states, in capitals. `label` is for text inside a drawing.

## Layout

- One sheet, up to 1120px, on the desk. On a phone the sheet is the screen.
- Say a number once. If the drawing shows it, the table doesn't.

## Elevation & Depth

- Depth is a hard 2px offset: `offset` under what you press, `line-faint` under what you read. No blur.

## Shapes

- Corners are square. The dot is the one round thing.

## Components

- **Table:** 4px `line` edge on the left, dotted top, 1px `line-row` between rows.
- **Button:** 1px `ink` rule. Hover inverts it. A press moves it 2px onto its own offset. On a phone it is `control-touch` high.
- **Section:** a bold title, then a dashed `ink` rule. The first section of the page gets the dotted band.

## Rules

<!-- kanso:rules -->

### Color

- **Grey text is never lighter than #666666**
  Why: Owners read it on a phone, outside
  <!-- 2026-12-17: "The grey disappears on a phone outside." -->
- **Red is for the tide: where it is now, or a boat that will miss it**
  Why: If a held bay is red too, red stops meaning hurry
  <!-- 2026-12-17: "Held is not an emergency. Keep red for the tide, so I only see it when a boat is going to miss one." -->

### Type

- **One figure per page may shout**
  Why: The page is read from across the office, and two big numbers cancel each other
  <!-- 2026-12-17: "I can't read the tide from across the office. One number on this page should shout." -->
<!-- /kanso:rules -->
