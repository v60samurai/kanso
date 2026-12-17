---
version: alpha
name: Northgate Baths
description: The board at the door of a fictional public pool. The layout is the one approved in Paper v1. Colors, typeface and corners are the ones it always had.
colors:
  water: "#e6f1f4"
  card: "#ffffff"
  ink: "#0c2d3a"
  ink-soft: "#4b6570"
  edge: "#c3d9df"
  deep: "#0b6278"
  float: "#ffcf33"
typography:
  title:
    fontFamily: Instrument Sans
    fontSize: 32px
    lineHeight: 40px
    fontWeight: 600
  heading:
    fontFamily: Instrument Sans
    fontSize: 18px
    lineHeight: 24px
    fontWeight: 600
  body:
    fontFamily: Instrument Sans
    fontSize: 16px
    lineHeight: 24px
    fontWeight: 400
  label:
    fontFamily: Instrument Sans
    fontSize: 14px
    lineHeight: 20px
    fontWeight: 600
rounded:
  card: 12px
  pill: 999px
spacing:
  gap: 12px
  inset: 20px
  section: 32px
---

## Overview

The page on the screen by the entrance, and on people's phones. It tells swimmers which lanes are open.

## Colors

- `water` is the page. `card` is anything that sits on it, with a 1px `edge`.
- `deep` marks a lane swim, the session most people come for.
- `float` means now, and nothing else.

## Typography

- One family, Instrument Sans, at 400 and 600. `ink-soft` carries the second line.

## Layout

- The answer first, as a sentence: which lanes you can swim in now, and until when.
- Then the pool. Lanes are rows and hours run across. Under 1290px it turns, as if you stand at the shallow end: lanes are columns and hours run down.

## Elevation & Depth

- No shadows. An `edge` separates a card from the water.

## Shapes

- Cards take `card`. The now label is a `pill`.

## Components

- **Session:** a block over the lanes and hours it takes. A lane swim is filled with `deep`. Anything else is `water` with an `edge`. A closing is `card` with a dashed `ink-soft` edge. What is over is `card`, in `ink-soft`.
- **Now:** one `float` line across every lane, with the time in a `pill` at its end. It never crosses a word: the text of a session sits on the side of the line that has more room. A one-hour session has no free side, so there the line passes behind.
