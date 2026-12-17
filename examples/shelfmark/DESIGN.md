---
version: alpha
name: Shelfmark
description: The counter of a fictional tool library. Type or scan a tool, and the shelf is the first thing you read.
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
  field:
    fontFamily: Archivo
    fontSize: 16px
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
  control: 32px
  control-touch: 44px
---

## Overview

The counter of a tool library, run by people who do this once a month. It answers one question first: which shelf. The look is the approved taste in `taste/title-block`, unchanged.

## Colors

- `accent` fills the one action on a slip: lend it, or take it back. In repair there is no action, so there is no amber.
- `go` is the ON SHELF tag only.
- `stop` is the 10px dot: a late tool, or a number that doesn't exist. Never a tag, never a border.
- In repair is a hold, so its tag is `ink`.

## Typography

- `figure` is the shelf number and nothing else. Set it and `name` at 78% width.
- `field` is 16px, so a phone doesn't zoom in on it. Everything else is 14px.
- `tag` is for states, in capitals. `label` is for text inside the rack drawing.

## Layout

- The field, the slip, today's list, in that order at every width.
- A shelf filled with `ink` holds the tool. A dashed one is where it goes back.

## Elevation & Depth

- Depth is a hard 2px offset: `offset` under what you press or type in, `line-faint` under what you read. No blur.

## Shapes

- Corners are square. The dot is the one round thing.

## Components

- **Field:** a 1px `ink` rule and a button's offset, with a bold label above it. An error is a dot and a sentence below it, and it never clears what was typed.
- **Button and field height:** `control` with a mouse, `control-touch` under a thumb.
- **Motion:** none. A press moves a button 2px onto its offset, at once.
