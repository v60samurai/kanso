# PRD: Saltmarsh, a tide and foraging planner

Everything in this file is made up: the product, the people, the places and the numbers.

## 1. Problem

Wren Okafor forages for samphire and cockles on the (fictional) Dunmere coast. Wren checks three sites before each trip: one for tides, one for daylight, one for the closed harvesting beds. On 4 of the last 10 trips Wren arrived after the safe window had closed.

## 2. Who it is for

Solo foragers who plan on a phone, outdoors, one-handed, often with a weak signal.

## 3. What we are building

A new web app, opened in a phone browser. Three screens:

1. **Today.** The next safe window, as a countdown and a 24-hour tide chart. The chart is a line chart with a shaded safe band, and the user can scrub along it with a thumb.
2. **Trips.** A list of planned trips. The user drags a trip by its handle to reorder the day, and swipes a trip left to cancel it. When the list loads, the rows come in one after another.
3. **Bed detail.** A bottom sheet that slides up over the map and can be dragged down to close.

A bed has seven states: open, closing soon, closed for the tide, closed for the season, closed by order, unknown, and stale because the phone is offline. The bed badge has to make all seven clear.

## 4. Not decided yet

We have not chosen a direction for Today. It could lead with the countdown, with the chart, or with a plain sentence such as "Leave by 14:10". We want to see versions before we pick.

## 5. Constraints

- Next.js, coss ui and Animate UI. No Sonner.
- Colors, fonts and icons come from `DESIGN.md`.
- Trip names can be long, and a user can have 0 or 200 trips.

## 6. Out of scope

Accounts, payments, native apps, a marketing site.
