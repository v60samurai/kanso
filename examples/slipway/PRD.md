# PRD: Slipway, the yard board

Everything here is made up: the product, the yard, the boats, the people and the numbers.

## 1. Problem

Corran Boatyard hauls boats out of the water, works on them in six bays, and puts them back on a high tide. The plan lives on a whiteboard. Last month Ines Varga, who runs the yard, missed 3 of 14 launch tides because a bay was not cleared in time, and owners phone about 20 times a day to ask where their boat is.

## 2. Who it is for

- **Ines**, in the office, on a wide screen that stays open all day.
- **Boat owners**, on a phone, through a public link. They look once or twice a day.

## 3. What we are building

One public web page, the **Board**. It answers two questions without a click: which bay holds which boat, and can it go out on the next tide.

- The next launch tide, with its height and the time left to clear a bay.
- Six bays. Each has a boat, its length and draft, the work, who does it, and a state: free, washing, in work, ready, or held.
- Choosing a bay opens a panel with the job list and the launch tide it is booked on. The panel slides in and can be closed.

## 4. Decided

- The layout: tide on top, bays as a table under it, the panel at the side. On a phone the panel covers the screen.
- A static page: HTML, CSS and a little JavaScript. No framework, no build step, no component library.

## 5. Constraints

- Boat names can be long, a bay can be empty, and a job list can have 0 or 30 lines.
- The page has no look yet. It should feel like a drawing office, not a dashboard.

## 6. Out of scope

Accounts, payments, editing, a native app.
