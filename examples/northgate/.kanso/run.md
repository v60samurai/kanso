# Kanso run: Northgate Baths, the board at the door

Route: Redesign   Token lock: on   Taste: northgate v1, from the product itself
Started: 2026-12-17 21:39 GMT+5:30
**Dry run. The job is fictional and a script gave the gate answers. Harshit approved nothing here.**

## Signals

- **on** phone: the board is on people's phones too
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
- off states: not in the job
- off scenarios: not in the job
- off a11y: not in the job
- off faux-ui: not in the job
- off public-page: not in the job
- off sonner: read from the repo

## References

- r1 [Fresha, scheduled shifts](https://mobbin.com/screens/8e09d54c-693e-4aeb-b7e7-15a9aaa29a08): One row per person, and a holiday is one block across every row. The noon closing can be that block **Picked at G0.**
- r2 [Square, scheduling](https://mobbin.com/screens/66ea4b9b-7284-4f6a-bc5f-cb0860a34724): Name and hours inside each block, so the grid needs no legend
- r3 [FullCalendar, now indicator](https://v7.fullcalendar.io/now-indicator.md): Now is a line across the rows with a mark in the header, not a label on each block **Picked at G0.**

## Plan

| # | Lane | Step | Status | Skill read |
|---|---|---|---|---|
| 1 | Codify | create-design-md (record what ships today) | done | `~/.kanso/skills/ibelick/skills/create-design-md/SKILL.md` |
| 2 | Taste | extract-taste (record what ships today) | done | `~/.kanso/skills/ibelick/skills/extract-taste/SKILL.md` |
| 3 | Codify | lock | done |  |
| 4 | References | Mobbin | done |  |
| 5 | References | ui-research | done | `~/.kanso/skills/emil/skills/ui-research/SKILL.md` |
| 6 | Gate | **G0 References** | passed | |
| 7 | Paper | Paper | done |  |
| 8 | Gate | **G2 System** | passed | |
| 9 | Codify | create-design-md | done | `~/.kanso/skills/ibelick/skills/create-design-md/SKILL.md` |
| 10 | Codify | library | done |  |
| 11 | Build | build-design | done | `~/.kanso/skills/jakub/skills/build-design/SKILL.md` |
| 12 | Break and states | break-ui | done | `~/.kanso/skills/emil/skills/break-ui/SKILL.md` |
| 13 | Layout | fix-layout-shift | done | `~/.kanso/skills/emil/skills/fix-layout-shift/SKILL.md` |
| 14 | Layout | viewport-audit | done | `~/.kanso/skills/jakub/skills/viewport-audit/SKILL.md` |
| 15 | Layout | mobile-native | done | `~/.kanso/skills/emil/skills/mobile-native/SKILL.md` |
| 16 | Review | interface-review | done | `~/.kanso/skills/jakub/skills/interface-review/SKILL.md` |
| 17 | Learn | learn-taste | done | `~/.kanso/skills/emil/skills/learn-taste/SKILL.md` |
| 18 | Gate | **G3 Rules** | passed | |
| 19 | Gate | **G4 Ship** | open | |

On call, read by section: none used yet

## Gates

- G0 References: stopped 2026-12-17 21:40 GMT+5:30, passed 2026-12-17 21:41 GMT+5:30. Pick: r1, r3. Said: "One and three. Lanes as rows, and one line for now." (script (dry run))
- G1 Taste and direction: not on this route
- G2 System: stopped 2026-12-17 21:44 GMT+5:30, passed 2026-12-17 21:44 GMT+5:30. Pick: the system on v1. Said: "Yes. That is our pool. Build it." (script (dry run))
- G3 Rules: stopped 2026-12-17 21:45 GMT+5:30, passed 2026-12-17 21:45 GMT+5:30. Pick: no rules. Said: "Nothing to add." (script (dry run))
- G4 Ship: **stopped here** 2026-12-17 21:45 GMT+5:30, waiting for Harshit
- Auto stop 2026-12-17 21:40 GMT+5:30: token lock: color #000000ff in try.css; color #ffb700ff in try.css; font archivo in try.css. Went on: "Take it out. Our colours and our typeface stay." (script (dry run))

## Versions

- Paper v1: https://app.paper.design/file/01MA2CCXW2EPNRWZVBZY2YAP85/Pa2
  - System frame: Same 7 colours, same face, same 4 text styles, same corners. New pieces made of them: the pool, the now line, three looks for a session
- Canvas taste/northgate/index.html: check passes, 2026-12-17 21:40 GMT+5:30

## Decisions

- Token lock is on. Why: The route is Redesign: references may change layout, density, hierarchy and motion only. Undo: Harshit can allow a value with `resume --allow`
- Went on after a stop: token lock: color #000000ff in try.css; color #ffb700ff in try.css; font archivo in try.css. Why: script (dry run): "Take it out. Our colours and our typeface stay.". Undo: Stop again with `stop`

## Rules proposed

- None yet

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
- state-machine: its signal is off: states (A component with many states)
- interrupt-ui: its signal is off: opens (Something opens and closes)
- animation-performance: its signal is off: stutters (An animation stutters or drops frames)
- review-animations: its signal is off: moves (Something on the surface moves or animates)
- better-accessibility: its signal is off: a11y (An accessibility ask, or keyboard, focus, ARIA or forms need a deeper check)
- agentation: its signal is off: annotates (Harshit annotates the running UI)
- Taste Search: the References lane is not part of "Redesign"
- refine-taste: the Taste lane is not part of "Redesign"
- apple-design: the Motion lane is not part of "Redesign"
- better-motion: the Motion lane is not part of "Redesign"
- better-interface: the Review lane is not part of "Redesign"
- improve-ui: the Maintenance lane is not part of "Redesign"
- remove-animations: the Maintenance lane is not part of "Redesign"
- improve-animations: the Maintenance lane is not part of "Redesign"
- find-animation-opportunities: the Maintenance lane is not part of "Redesign"
- upskill: the Maintenance lane is not part of "Redesign"
- afk: the Away lane is not part of "Redesign"
- animate-expo: the Native lane is not part of "Redesign"
- write-swift: the Native lane is not part of "Redesign"
- better-ui: on call, and no step needed it
- better-typography: on call, and no step needed it
- better-colors: on call, and no step needed it
- better-layout: on call, and no step needed it
- better-writing: on call, and no step needed it
- emil-design-eng: on call, and no step needed it
- ask-emil: on call, and no step needed it
- agentation-self-driving: left out. Feedback comes from Harshit, not from an agent

## Evidence

- create-design-md: Recorded what ships today, read from baths.css: 7 colours, one family, 4 text styles, 2 radii. Lint 0 errors. Nothing changed
- extract-taste: The product is its own source. Values read from baths.css, 6 pieces, check passes
- Mobbin: One search, 5 screens seen, 2 kept. Layout only, the lock is on
- ui-research: Recommendation: lanes as rows, hours across, one line for now, and the answer in words above it. Documented: FullCalendar draws now as a line with its own header mark. WAI's tables tutorial gives a table with two headers a scope on each, so the same data stays a real table for a screen reader. Seen: Fresha and Square put the name and hours in the block
- create-design-md: Layout and Components rewritten from v1. Frontmatter untouched, so all tokens are the ones that were locked. Lint 0 errors
- build-design: Built from v1 at 1440 and 390, compared side by side by screenshot. The old page is kept in before/
- break-ui: Eight times of day on the demo data: 06:10, 07:40, 08:40, 11:30, 12:30, 20:40, 22:10 and a time that is not a time. Found and fixed: the now line ran through the words of a one-hour session, an hour label sat under the now pill
- fix-layout-shift: Slow 4G, cold cache: 0.0000 at 390 and 1440. The page shows once it is filled
- viewport-audit: Jakub's sweep at 13 widths from 320 to 1920, at 07:40, 12:30 and 20:40: holds. By eye: cleaning was cut at 1180, so the pool turns at 1290 now
- mobile-native: Emulated phone: safe areas kept, text does not zoom on rotate, nothing to press. Not checked on a real phone
- interface-review: Read against DESIGN.md and the old page in before/. Every fact on the old page is still there: 9 sessions, their lanes and hours. Yellow still means only now. A screen reader gets a sentence and a list of 9. Lowest contrast 5.38 to 1
- learn-taste: No new rule. The one comment, lanes as rows and one line for now, is in DESIGN.md as the layout
- drift on index.html, baths.css, baths.js: nothing outside the system
