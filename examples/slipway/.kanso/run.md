# Kanso run: Slipway, the yard board

Route: New product from a PRD   Token lock: off   Taste: title-block v3, from extract-taste
Started: 2026-12-17 21:04 GMT+5:30
**Dry run. The job is fictional and a script gave the gate answers. Harshit approved nothing here.**

## Signals

- **on** opens: choosing a bay opens a panel, and it can be closed
- **on** moves: the panel slides in
- **on** phone: owners look on a phone, through a public link
- **on** public-page: one public web page, the Board
- off undecided: not in the job
- off options: not in the job
- off how-built: not in the job
- off unnamed-motion: not in the job
- off finger: not in the job
- off together: not in the job
- off stutters: not in the job
- off gap: not in the job
- off states: not in the job
- off scenarios: not in the job
- off a11y: not in the job
- off faux-ui: not in the job
- off sonner: read from the repo
- **on** tokens-changed: v2 changed --taste-ink-soft, --taste-figure (raised during the run)

## References

- r1 [Plane, work items grouped by state](https://mobbin.com/screens/b274b760-5c97-4900-ae57-115489320c86): For the layout: rows on a hairline grid, the state said once per row
- r2 [Superhuman Docs, row detail panel](https://mobbin.com/screens/71e0f4c4-bada-4e56-a14c-fc725f7d0ab3): For the panel: it covers half the table and keeps the row you came from in sight
- r3 [U.S. Graphics Company](https://usgraphics.com): For the look: a site that reads like a title block. 14px everywhere, black rules, hard 2px offsets, colour only as a print bar **Picked at G0.**
- r4 [Oxide](https://oxide.computer): For the look, second choice: technical and exact, but dark

## Plan

| # | Lane | Step | Status | Skill read |
|---|---|---|---|---|
| 1 | References | Mobbin | done |  |
| 2 | References | ui-research | done | `~/.kanso/skills/emil/skills/ui-research/SKILL.md` |
| 3 | Gate | **G0 References** | passed | |
| 4 | Taste | extract-taste | done | `~/.kanso/skills/ibelick/skills/extract-taste/SKILL.md` |
| 5 | Taste | refine-taste | done | `~/.kanso/skills/ibelick/skills/refine-taste/SKILL.md` |
| 6 | Gate | **G1 Taste and direction** | passed | |
| 7 | Paper | Paper | done |  |
| 8 | Gate | **G2 System** | passed | |
| 9 | Codify | create-design-md | done | `~/.kanso/skills/ibelick/skills/create-design-md/SKILL.md` |
| 10 | Codify | library | done |  |
| 11 | Build | build-design | done | `~/.kanso/skills/jakub/skills/build-design/SKILL.md` |
| 12 | Build | fixing-metadata | done | `~/.kanso/skills/ibelick/skills/fixing-metadata/SKILL.md` |
| 13 | Motion | animate | done | `~/.kanso/skills/emil/skills/animate/SKILL.md` |
| 14 | Break and states | break-ui | done | `~/.kanso/skills/emil/skills/break-ui/SKILL.md` |
| 15 | Motion audit | interrupt-ui | done | `~/.kanso/skills/emil/skills/interrupt-ui/SKILL.md` |
| 16 | Motion audit | review-animations | done | `~/.kanso/skills/emil/skills/review-animations/SKILL.md` |
| 17 | Layout | fix-layout-shift | done | `~/.kanso/skills/emil/skills/fix-layout-shift/SKILL.md` |
| 18 | Layout | viewport-audit | done | `~/.kanso/skills/jakub/skills/viewport-audit/SKILL.md` |
| 19 | Layout | mobile-native | done | `~/.kanso/skills/emil/skills/mobile-native/SKILL.md` |
| 20 | Review | interface-review | done | `~/.kanso/skills/jakub/skills/interface-review/SKILL.md` |
| 21 | Learn | learn-taste | done | `~/.kanso/skills/emil/skills/learn-taste/SKILL.md` |
| 22 | Gate | **G3 Rules** | passed | |
| 23 | Gate | **G4 Ship** | open | |

On call, read by section: none used yet

## Gates

- G0 References: stopped 2026-12-17 21:04 GMT+5:30, passed 2026-12-17 21:04 GMT+5:30. Pick: r3. Said: "r3 for the look. It is a drawing office already. No dark." (script (dry run))
- G1 Taste and direction: stopped 2026-12-17 21:07 GMT+5:30, passed 2026-12-17 21:07 GMT+5:30. Pick: title-block. Said: "Yes, title-block. The compass drawing sold me." (script (dry run))
- G2 System: stopped 2026-12-17 21:11 GMT+5:30, passed 2026-12-17 21:12 GMT+5:30. Pick: the system on v3. Said: "That is the one. Approved, build it." (script (dry run))
- G3 Rules: stopped 2026-12-17 21:25 GMT+5:30, passed 2026-12-17 21:25 GMT+5:30. Pick: rules 1, 2, 3, 4. Said: "All four. Yes." (script (dry run))
- G4 Ship: **stopped here** 2026-12-17 21:25 GMT+5:30, waiting for Harshit

## Versions

- Paper v1: https://app.paper.design/file/01MA2AD624HK8TWM78JW1YMB9D/Pa2
- Paper v2: https://app.paper.design/file/01MA2AD624HK8TWM78JW1YMB9D/Pa4
  - Comment: "I can't read the tide from across the office. One number on this page should shout." Changed: The time of high water is set at 96/80 in the name face, once, above the facts
  - Comment: "The grey disappears on a phone outside." Changed: Grey text went from #999999 to #666666, 2.8:1 to 5.7:1 on white
  - System frame: New type style: figure, one per page. Ink soft is #666666
  - Language: --taste-ink-soft: #666666; --taste-figure: 700 96px/80px
- Paper v3: https://app.paper.design/file/01MA2AD624HK8TWM78JW1YMB9D/Pa5
  - Comment: "Held is not an emergency. Keep red for the tide, so I only see it when a boat is going to miss one." Changed: HELD is a black tag. Red is a dot, on now and on a boat too deep for this tide
  - Comment: "I can't hit Close with cold wet hands." Changed: Every control on a phone is 44px high, rows included
  - Hand edit: "He deleted the row Over the sill" Changed: The drawing already says 2.2 m, so the facts table doesn't repeat it, on both widths
  - System frame: The HELD tag is black. Red is labelled the tide: now, or missed. Phone controls are 44px
- Canvas taste/title-block/index.html: check passes, 2026-12-17 21:05 GMT+5:30
- Canvas taste/title-block/v2.html: check passes, 2026-12-17 21:06 GMT+5:30
- Canvas taste/title-block/v3.html: check passes, 2026-12-17 21:14 GMT+5:30

## Decisions

- The learn step was run again from its start. Why: The first try put worded rules in the canvas header, which holds six at most, so Kanso now keeps them in decisions.md. Undo: Nothing to undo: no file from the first try is left

## Rules proposed

| # | Rule | Why | Source | Destination | State |
|---|---|---|---|---|---|
| 1 | One figure per page may shout | The page is read from across the office, and two big numbers cancel each other | I can't read the tide from across the office. One number on this page should shout. | DESIGN.md | approved |
| 2 | Grey text is never lighter than #666666 | Owners read it on a phone, outside | The grey disappears on a phone outside. | DESIGN.md | approved |
| 3 | Red is for the tide: where it is now, or a boat that will miss it | If a held bay is red too, red stops meaning hurry | Held is not an emergency. Keep red for the tide, so I only see it when a boat is going to miss one. | DESIGN.md | approved |
| 4 | On a phone, every control and every row you can press is at least 44px high | Cold wet hands | I can't hit Close with cold wet hands. | the taste, so it goes with it to the next project | approved |

## Skipped

- explain-interface: its signal is off: how-built (Harshit asks how a reference site, effect or animation was built)
- refero-design: its signal is off: mobbin-thin (Mobbin is down or returns thin results)
- animation-vocabulary: its signal is off: unnamed-motion (A motion is described but nobody, you included, can name it)
- prototype: its signal is off: undecided (The screen or flow direction is undecided)
- variant: its signal is off: options (One existing component needs options)
- stageshow: its signal is off: faux-ui (Faux product UI for marketing: hero, feature card, docs visual)
- pick-ui-library: its signal is off: gap (A need coss ui and Animate UI can't meet: charts, drag and drop, long lists)
- ask-sonner: its signal is off: sonner (The project uses Sonner)
- choreograph: its signal is off: together (Several elements move together)
- gestures: its signal is off: finger (Something the finger drives: drag, swipe, sheet)
- break: its signal is off: scenarios (One component needs every scenario side by side)
- state-machine: its signal is off: states (A component with many states)
- animation-performance: its signal is off: stutters (An animation stutters or drops frames)
- better-accessibility: its signal is off: a11y (An accessibility ask, or keyboard, focus, ARIA or forms need a deeper check)
- agentation: its signal is off: annotates (Harshit annotates the running UI)
- Taste Search: the References lane is not part of "New product from a PRD"
- apple-design: the Motion lane is not part of "New product from a PRD"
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
- better-motion: on call, and no step needed it
- emil-design-eng: on call, and no step needed it
- ask-emil: on call, and no step needed it
- agentation-self-driving: left out. Feedback comes from Harshit, not from an agent

## Evidence

- Mobbin: 1 search (search_screens, web), 6 results, 2 kept. Not saved to a Mobbin collection: this is a dry run, and the collection would land in a real account
- ui-research: Recommendation: a table, not cards, with a positioned dialog for the panel. Read in source: Base UI says a side panel without gestures is a Dialog, not a Drawer. Documented: WAI-ARIA APG, Escape closes and focus returns to the row. Measured: usgraphics.com, 14px on 91% of characters, 2px hard offsets, no transitions. Seen: the NOAA tide API lists high and low in turn, with the height. Couldn't check: usgraphics.com on a phone, because its bot check answered, so phone rules are ours
- extract-taste: taste/title-block, 11 pieces, 12 values, check passes on the first run. Measured from usgraphics.com at 1440px. Read by eye: nothing. Not captured: the phone layout (bot check)
- refine-taste: v2: regular text ran 6 to 8% short of the source, measured on 3 lines, so it is tracked +0.035em. Name set at 78% width, tags in 500. The check passes. Still different: letterforms, because Univers is licensed
- learn-taste: Round 1: 2 comments, 2 candidates kept for G3. One figure per page may break the one-size rule. Grey text is never lighter than #666666
- learn-taste: Round 2: 2 comments and 1 hand edit. 2 candidates kept for G3: red belongs to the tide, phone controls are 44px. Skipped: the deleted row, it is about this screen
- refine-taste: v3 holds what was approved in Paper: grey #666666, one figure at 700 96/80, red only as the dot. Check passes. v1 and v2 unchanged
- create-design-md: DESIGN.md: lint 0 errors, 1 warning (no color called primary, on purpose: the source names it accent). css-tailwind exports colors, type, radius and spacing
- build-design: Compared at 1440 and 390 with the approved frames. First pass printed the word false in five rows, drew the tide 22px too wide and ran the 2.2 M label into the curve on the phone: all fixed. One deviation: the panel says 15:27, the frame said 15:28. The PRD tide gives 15:27
- fixing-metadata: One title, description, canonical and og:url that agree, a 1200x630 card, an icon and theme-color. The address is a made-up .example one, so the card was not tested on a live URL
- animate: One thing moves: the panel, in over 300 ms and out over 200, on the drawer curve. Rows, hovers and the dot are instant. From the keyboard it just opens. Reduced motion fades it
- break-ui: Four fixes from the worst set: the curve cut two labels at 320, the time wrapped, an empty yard said no boats were shallow enough, and wrapped rows did not line up. A 40-letter name, 30 jobs and no jobs all hold. Switch: ?data=worst
- interrupt-ui: Closed at 30% and 70%, reopened while closing, five clicks in 600 ms, with motion full and reduced. It turns round from where it is (51 to 144 px, never back to 0), ends on the last click, and a click on the page while it closes goes through
- review-animations: Approve. Purpose: shows where the panel came from. 300 in, 200 out, transform only, a transition and not keyframes, instant from the keyboard, a fade for reduced motion. The press is the taste's own 2 px and not scale(0.97)
- fix-layout-shift: Slow 4G, cache off. Before: CLS 0.0532 at 1440, and 0.2035 at 390 in one shift Chrome had put down to input. The rows arrived after the first paint. Their room is now reserved: 0.0000 and 0.0001
- viewport-audit: Every width from 320 to 1920 holds, plain and worst data. One awkward band fixed: from 860 to 1059 the drawing sat above half an empty sheet, so the facts and the tide now stay side by side
- mobile-native: No grey tap flash, no stuck hover, 44 px controls and rows, dvh panel, safe areas, no pull on the page behind. Checked in Chrome's phone mode. Not checked on a real phone: the Safari bar and the notch
- interface-review: Approve after two fixes. The phone hid three columns but kept their headings, so a screen reader read READY under Length. The drawing repeated the sentence beside it and now has its own name. Lowest text contrast 5.5:1
- learn-taste: Four rules, all from the two Paper rounds. The build added no correction. Version 3 already carries the first three with the taste, so they go to DESIGN.md. The 44px rule is new to the taste, which had no phone rule at all
- drift on index.html, board.css, board.js: nothing outside the system
