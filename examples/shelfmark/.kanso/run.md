# Kanso run: Shelfmark, the counter

Route: New product from a PRD   Token lock: off   Taste: title-block v3, from library
Started: 2026-12-17 21:26 GMT+5:30
**Dry run. The job is fictional and a script gave the gate answers. Harshit approved nothing here.**

## Signals

- **on** phone: the volunteer is in the racks with a phone in one hand
- **on** a11y: it must work without a mouse, with a scanner that types and presses Enter
- **on** states: a tool is on its shelf, out, late, or in repair, and each allows something else
- off undecided: not in the job
- off options: not in the job
- off how-built: not in the job
- off unnamed-motion: not in the job
- off moves: not in the job
- off finger: not in the job
- off together: not in the job
- off opens: not in the job
- off stutters: not in the job
- off gap: not in the job
- off scenarios: not in the job
- off faux-ui: not in the job
- off public-page: not in the job
- off sonner: read from the repo

## References

- None searched. G0 took title-block from the library.

## Plan

| # | Lane | Step | Status | Skill read |
|---|---|---|---|---|
| 1 | Gate | **G0 References** | passed | |
| 2 | Paper | Paper | done |  |
| 3 | Gate | **G2 System** | passed | |
| 4 | Codify | create-design-md | done | `~/.kanso/skills/ibelick/skills/create-design-md/SKILL.md` |
| 5 | Codify | library | done |  |
| 6 | Build | build-design | done | `~/.kanso/skills/jakub/skills/build-design/SKILL.md` |
| 7 | Break and states | break-ui | done | `~/.kanso/skills/emil/skills/break-ui/SKILL.md` |
| 8 | Break and states | state-machine | done | `~/.kanso/skills/jakub/skills/state-machine/SKILL.md` |
| 9 | Layout | fix-layout-shift | done | `~/.kanso/skills/emil/skills/fix-layout-shift/SKILL.md` |
| 10 | Layout | viewport-audit | done | `~/.kanso/skills/jakub/skills/viewport-audit/SKILL.md` |
| 11 | Layout | mobile-native | done | `~/.kanso/skills/emil/skills/mobile-native/SKILL.md` |
| 12 | Review | interface-review | done | `~/.kanso/skills/jakub/skills/interface-review/SKILL.md` |
| 13 | Review | better-accessibility | done | `~/.kanso/skills/jakub/skills/better-accessibility/SKILL.md` |
| 14 | Learn | learn-taste | done | `~/.kanso/skills/emil/skills/learn-taste/SKILL.md` |
| 15 | Gate | **G3 Rules** | passed | |
| 16 | Gate | **G4 Ship** | open | |

On call, read by section: none used yet

## Gates

- G0 References: stopped 2026-12-17 21:26 GMT+5:30, passed 2026-12-17 21:26 GMT+5:30. Pick: library taste title-block v3. Said: "Start from title-block. Same shelf, different shop." (script (dry run))
- G1 Taste and direction: not needed, the taste was picked at G0 from the library
- G2 System: stopped 2026-12-17 21:30 GMT+5:30, passed 2026-12-17 21:30 GMT+5:30. Pick: the system on v1. Said: "Yes. The shelf number is the page. Build it." (script (dry run))
- G3 Rules: stopped 2026-12-17 21:36 GMT+5:30, passed 2026-12-17 21:37 GMT+5:30. Pick: rules 1. Said: "Yes. Keep it with the taste." (script (dry run))
- G4 Ship: **stopped here** 2026-12-17 21:38 GMT+5:30, waiting for Harshit

## Versions

- Paper v1: https://app.paper.design/file/01MA2BH2VZHE55KBF5DKA1GB7V/Pa2
  - System frame: The approved values as they are. One new piece, the field: a button's black rule and offset, 16px text, the error as a red dot and a sentence
- Canvas taste/title-block/v3.html: check passes, 2026-12-17 21:38 GMT+5:30

## Decisions

- None yet

## Rules proposed

| # | Rule | Why | Source | Destination | State |
|---|---|---|---|---|---|
| 1 | On a phone, the keyboard never covers the answer. After Enter, the field lets go. | The keyboard hid the shelf number, the one thing a volunteer in the racks needs | Yes, one. On a phone the keyboard must never sit on top of the answer. | the taste, so it goes with it to the next project | approved |

## Skipped

- explain-interface: its signal is off: how-built (Harshit asks how a reference site, effect or animation was built)
- refero-design: its signal is off: mobbin-thin (Mobbin is down or returns thin results)
- animation-vocabulary: its signal is off: unnamed-motion (A motion is described but nobody, you included, can name it)
- prototype: its signal is off: undecided (The screen or flow direction is undecided)
- variant: its signal is off: options (One existing component needs options)
- stageshow: its signal is off: faux-ui (Faux product UI for marketing: hero, feature card, docs visual)
- pick-ui-library: its signal is off: gap (A need coss ui and Animate UI can't meet: charts, drag and drop, long lists)
- ask-sonner: its signal is off: sonner (The project uses Sonner)
- fixing-metadata: its signal is off: public-page (A new public page or route)
- animate: its signal is off: moves (Something on the surface moves or animates)
- choreograph: its signal is off: together (Several elements move together)
- gestures: its signal is off: finger (Something the finger drives: drag, swipe, sheet)
- break: its signal is off: scenarios (One component needs every scenario side by side)
- interrupt-ui: its signal is off: opens (Something opens and closes)
- animation-performance: its signal is off: stutters (An animation stutters or drops frames)
- review-animations: its signal is off: moves (Something on the surface moves or animates)
- agentation: its signal is off: annotates (Harshit annotates the running UI)
- Mobbin: Harshit picked a library taste at G0, so references, extract and refine are skipped
- ui-research: Harshit picked a library taste at G0, so references, extract and refine are skipped
- extract-taste: Harshit picked a library taste at G0, so references, extract and refine are skipped
- refine-taste: Harshit picked a library taste at G0, so references, extract and refine are skipped
- Taste Search: the References lane is not part of "New product from a PRD"
- apple-design: the Motion lane is not part of "New product from a PRD"
- better-motion: the Motion lane is not part of "New product from a PRD"
- better-interface: the Review lane is not part of "New product from a PRD"
- improve-ui: the Maintenance lane is not part of "New product from a PRD"
- remove-animations: the Maintenance lane is not part of "New product from a PRD"
- improve-animations: the Maintenance lane is not part of "New product from a PRD"
- find-animation-opportunities: the Maintenance lane is not part of "New product from a PRD"
- upskill: the Maintenance lane is not part of "New product from a PRD"
- afk: the Away lane is not part of "New product from a PRD"
- animate-expo: the Native lane is not part of "New product from a PRD"
- write-swift: the Native lane is not part of "New product from a PRD"
- better-ui: on call, and no step needed it
- better-typography: on call, and no step needed it
- better-colors: on call, and no step needed it
- better-layout: on call, and no step needed it
- better-writing: on call, and no step needed it
- emil-design-eng: on call, and no step needed it
- ask-emil: on call, and no step needed it
- agentation-self-driving: left out. Feedback comes from Harshit, not from an agent

## Evidence

- create-design-md: DESIGN.md: lint 0 errors, 1 warning (no color called primary, on purpose). The export carries every group. New against Slipway: the field style and the 32px control
- build-design: Built from the v1 frames at 1440 and 390, compared side by side by screenshot. The line is the ink bar: a colour that does not fit now leaves whole instead of as a sliver
- break-ui: Worst data at 320, 390, 900 and 1440: 93-character name, 31-letter word, no parts, no notes, no reason for a repair, 140 days late, 76 tools with one name, markup typed as a search, nothing due. Found and fixed: a stray 0 when a tool has no facts, the height label cut off on the bottom shelf, text wrapping under the red dot, rows lined up on the last line of a long name
- state-machine: states/index.html shows the real page in 15 states: 4 of search, 6 of a tool, 4 of lending, 1 empty day. Dropped loading and error, the page has no request. Stepped through all 15 by keyboard, each showed its own data. Typed a number and Enter, a wrong member and Enter, the right one and Enter: the wrong number stays in its field, and after a loan the cursor is back on the tool number
- fix-layout-shift: Slow 4G, cold cache. Today's list was painted empty and then pushed down by the search line: 0.0448 at 1440. It now appears once it is filled: 0.0022 at 390, 0.0000 at 1440
- viewport-audit: Jakub's sweep at 16 widths from 320 to 1920, on a normal slip, the longest slip and 76 matches: holds at every width
- mobile-native: Emulated phone, 390: field text 16px so no zoom, number keypad for the member number, rows and controls 44px or more, safe areas kept, hover only with a mouse. Found and fixed: after Enter the member field took focus and the keyboard covered the shelf number, so under a thumb the field now lets go. Not checked on a real phone
- interface-review: Read against DESIGN.md and the v1 frames. One amber per slip, none in repair. One 96px figure. Red only as the dot. drift finds no raw value outside DESIGN.md. The 15 states stepped through again after the last change
- better-accessibility: Accessibility tree read at 390: the table keeps rows and headings, the drawing has a name, a change is announced. Lowest contrast 5.47 to 1. Focus goes field, member, button, and stays in the wrong field with its error tied to it. Forced colours keep every state, as words. Wide text spacing does not scroll sideways. Not checked with a real screen reader
- learn-taste: No new rule. The one thing said, that the shelf number is the page, is already in DESIGN.md as what the figure is for. No comments, no hand edits, no correction. The field style came from me, so it is in DESIGN.md as part of the approved frame and not a rule of taste
- drift on index.html, counter.css, counter.js: nothing outside the system
