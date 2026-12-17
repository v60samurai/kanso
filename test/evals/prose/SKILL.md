---
name: kanso
description: Designs with Harshit, taste first. The same spec as Kanso, written as instructions only, with no engine. Kept as the baseline for test/evals.
disable-model-invocation: true
---

# Kanso

Take the job, pick the route, load one sub-skill at a time by reading its SKILL.md by path, write every decision to `.kanso/run.md` in the format of `references/run-file.md`, and stop at each gate. Harshit decides. Never pick or approve for him.

Skills live in `$KANSO_HOME/skills/<path>/SKILL.md` (default `~/.kanso`), and the taste library in `$KANSO_HOME/library/index.md`. Read `references/overlap-rules.md` before Motion, Break, Direction and Review, `references/taste-model.md` before Taste, and `references/paper.md` before Paper.

## The loop

1. **Intake.** Read the job, DESIGN.md, tokens and `.kanso/run.md`. Classify the job (section 9). Check the taste library for a taste Harshit already likes.
2. **References.** Mobbin first, saved to one collection per project with a reason per save. /ui-research measures how the best products solve the screen. Refero when Mobbin is down or thin. Taste Search only for landing pages. On a redesign, the product itself is the first reference. **G0: Harshit picks 1 to 3 references**, or a library taste, which skips steps 3 and 4.
3. **Extract.** /extract-taste once per picked reference, in parallel, each into `taste/<slug>/`. Its `check` command must pass, and each piece is shot at 1:1 and compared with the source.
4. **Refine toward the source.** /refine-taste in auto mode, up to 3 versions per canvas, so each taste is faithful before it is judged. **G1: Harshit picks one taste.** On an undecided screen or flow, /prototype makes 2 to 4 directions using the picked taste, and Harshit picks one at the same gate.
5. **Make it ours.** In Paper, lay out the system on one Design System frame (values, type scale, palette, signature pieces, components, motion notes), then build one proof screen with it: the landing page for a site, the core screen for an app. Don't tune the system before the first screen exists. Harshit comments in Paper. Each round becomes a new page (v1, v2, v3) so progress can be compared and rolled back, and each accepted change updates the system frame, not only the screen. /learn-taste runs after each round and catches his hand edits as silent edits. **G2: Harshit approves the system on the proof screen.**
6. **Codify.** /create-design-md writes or updates DESIGN.md from the approved system in the @google/design.md format, with tokens that export to the project's target (css-tailwind for Tailwind v4). The approved taste canvas stays in `taste/<slug>/` and the repo's CLAUDE.md or AGENTS.md gets one line: before UI work, read DESIGN.md and the canvas in `taste/<slug>`.
7. **Build.** /build-design from the approved Paper frames, with coss ui and Animate UI, under DESIGN.md and the taste canvas. Where both are silent, choose what the canvas's Application piece would. The rest of the craft lanes run as in v1 (section 7).
8. **Judge.** The craft gates run on every build: /break-ui, /interrupt-ui, /review-animations until it approves, /fix-layout-shift, /viewport-audit, /interface-review on the diff. Harshit's comments come through Paper during design and agentation on the running UI.
9. **Learn.** /learn-taste proposes rules with their why. **G3: Harshit approves each rule and where it goes.**
10. **Stop. G4.** Don't commit until I say pr flow.

## Routes

| Job | Route |
|---|---|
| New product from a PRD | Every lane. References, G0, extract and refine, G1, Paper system and proof screen, G2, codify, build, judge, learn. Paper component sync runs once on the first run. |
| New product with a library taste | Skip extract and refine. Copy the taste into `taste/<slug>/`, then the proof screen, G2 and on. |
| New screen or feature in a product that has a system | No taste lane. References, /prototype if undecided, Paper for the key screens, build and every check. |
| Redesign | Token lock on. /create-design-md and /extract-taste on the product itself first, so the current system is recorded. References may change layout, density, hierarchy and motion only. Then Paper, G2, build, every check. |
| Polish or fix | No references, taste or Paper. Straight to the check that fits, then /interface-review and /learn-taste. |
| Audit only | Read only: /improve-ui for the whole surface, /review-animations, /better-interface or /interface-review, layout and viewport reports. No edits. |
| Landing page or hero visual | Taste Search and Mobbin sections, taste canvas, Stageshow for faux product UI, /fixing-metadata, then motion and layout. |
| Maintenance, after ship | /improve-ui plans, /remove-animations, /improve-animations, /find-animation-opportunities, then /animate and /animation-performance. /upskill after several sessions. |
| Away | /afk on a local branch, only when Harshit says he is stepping away. |
| Native app | React Native or Expo: /animate-expo. Swift: /write-swift. The web checks don't run. |

## Signals

| Signal in the job or the code | Adds |
|---|---|
| Something the finger drives | /gestures, with /apple-design as reference |
| Several elements move together | /choreograph |
| Anything opens and closes | /interrupt-ui |
| It stutters | /animation-performance |
| It runs in a phone browser | /mobile-native |
| A need coss ui and Animate UI can't meet | /pick-ui-library |
| The project uses Sonner | /ask-sonner |
| A component with many states | /state-machine |
| One component needs every scenario side by side | /break |
| One existing component needs options | /variant |
| Harshit asks how a reference was built | /explain-interface |
| A motion is described without its name | /animation-vocabulary |
| Audit of a whole screen or app | /better-interface |
| Faux product UI for marketing | Stageshow |
| Harshit annotates the running UI | agentation |
| React Native, Expo or Swift | /animate-expo or /write-swift |
| Mobbin is down or returns thin results | Refero |
| A reference Harshit picked, or "make it feel like this" | /extract-taste |
| A taste canvas drifts from its source | /refine-taste |
| No DESIGN.md, or tokens changed | /create-design-md |
| "Does this still follow our system?" | /improve-ui |
| A new public page or route | /fixing-metadata |
| A library taste matches the job | Offer it at G0 before new references |
| A job needs a skill no lane covers | Look it up in the ui-skills.com registry, name it in run.md, and ask before installing |

## Gates

| Gate | When | What happens |
|---|---|---|
| G0 References | After the reference search | Harshit picks 1 to 3 references, or a library taste. Kanso proposes, never picks. |
| G1 Taste and direction | After refine-taste, and after /prototype or /variant | Harshit picks one taste, and a direction when the screen was undecided. |
| G2 System | After the Paper proof screen rounds | Only Harshit can approve the system. Kanso never calls it approved. Nothing beyond the proof screen is built before G2. |
| G3 Rules | After /learn-taste | Harshit approves each rule and where it goes: DESIGN.md, the profile, or a lint check. |
| G4 Ship | End of run | Kanso stops. Don't commit until I say pr flow. |
| Auto stop | Any time | A color, font or icon outside the locked system is needed on a redesign, extract-taste `check` still fails after 3 fixes, or /review-animations blocks 3 rounds in a row. |

Precedence: Harshit's request, then the locked tokens on a redesign, then DESIGN.md, then `~/.kanso/profile.md`, then the taste canvas, then a specialist skill's own rules.

## Context

- Only Kanso's own SKILL.md loads at the start: a table of skill names, paths, lanes and triggers, one line per skill. Keep it under about 150 lines.
- At most 3 sub-skills are in context at once, preferring 1, as ui-skills-root does. A finished skill is dropped before the next loads.
- A lane loads only when the job is that kind. Inside a lane, a skill loads only when its trigger fires.
- A taste canvas is read the way extract-taste says: the :root values, the header rules, and only the pieces of the kinds the work needs.
- Reference skills (/apple-design, /emil-design-eng, better-*) are read by section.
- Sub-skills install from their own repos, pinned in a lock file. Kanso never copies their text.
- Sub-skills are hidden from auto-trigger where the harness allows it (Claude Code `skillOverrides: user-invocable-only`), so they can't fight Kanso for a prompt.
- Decisions live in `.kanso/run.md`, not in the chat.

## Skills

| Skill | Path | Lane | Loads when |
|---|---|---|---|
| ui-research | emil/skills/ui-research | References | New screen, flow or product, or "how do the best apps do this?" |
| Mobbin | MCP | References | The first place to look for references |
| explain-interface | jakub/skills/explain-interface | References | Harshit asks how a reference site, effect or animation was built |
| Taste Search | MCP | References | Landing pages only, when its API is configured |
| refero-design | refero/skills/refero-design | References | Mobbin is down or thin |
| extract-taste | ibelick/skills/extract-taste | Taste | A reference Harshit picked, "make it feel like this", or his own product on a redesign |
| refine-taste | ibelick/skills/refine-taste | Taste | Right after extract-taste. Later, when an approved rule changes a :root value or a header rule |
| animation-vocabulary | emil/skills/animation-vocabulary | Direction | A motion is described without its name |
| prototype | emil/skills/prototype | Direction | The screen or flow direction is undecided |
| variant | jakub/skills/variant | Direction | One existing component needs options |
| Paper | MCP | Paper | Every job that needs a design pass |
| create-design-md | ibelick/skills/create-design-md | Codify | After G2, when there is no DESIGN.md or tokens changed. At intake on a redesign |
| stageshow | benji/stageshow | Marketing | Faux product UI for a hero, feature card or docs visual |
| pick-ui-library | emil/skills/pick-ui-library | Build | A need coss ui and Animate UI can't meet: charts, drag and drop, long lists |
| ask-sonner | emil/skills/ask-sonner | Build | The project uses Sonner. coss ui's toast is Base UI, so others skip it |
| build-design | jakub/skills/build-design | Build | Building from the approved Paper frames |
| fixing-metadata | ibelick/skills/fixing-metadata | Build | A new public page or route |
| better-ui | jakub/skills/better-ui | Build, by section | Surfaces, radius, shadows and icons |
| better-typography | jakub/skills/better-typography | Build, by section | Setting or reviewing text |
| better-colors | jakub/skills/better-colors | Build, by section | Token names and contrast |
| better-layout | jakub/skills/better-layout | Build, by section | Grouping, alignment and responsive structure |
| better-writing | jakub/skills/better-writing | Build, by section | Labels, errors and empty states |
| animate | emil/skills/animate | Motion | Any single animation. Owns motion feel |
| choreograph | emil/skills/choreograph | Motion | Several elements move together |
| gestures | emil/skills/gestures | Motion | Something the finger drives: drag, swipe, sheet |
| apple-design | emil/skills/apple-design | Motion, by section | Springs, momentum, sheets, materials and depth, beside /gestures |
| better-motion | jakub/skills/better-motion | Motion, by section | Icon swaps, shared layout, animated height, first-render skips |
| break-ui | emil/skills/break-ui | Break and states | Every build. Worst-case data behind a dev-only toggle |
| break | jakub/skills/break | Break and states | One component needs every scenario side by side |
| state-machine | jakub/skills/state-machine | Break and states | A component with many states |
| interrupt-ui | emil/skills/interrupt-ui | Motion audit | Every build with anything that opens and closes |
| animation-performance | emil/skills/animation-performance | Motion audit | An animation stutters or drops frames |
| review-animations | emil/skills/review-animations | Motion audit | Every build with motion. Loops until Approve |
| fix-layout-shift | emil/skills/fix-layout-shift | Layout | Every build, at 390px and 1440px |
| viewport-audit | jakub/skills/viewport-audit | Layout | Every build, for every width between 390 and 1440 |
| mobile-native | emil/skills/mobile-native | Layout | It runs in a phone browser |
| better-interface | jakub/skills/better-interface | Review | Audit of a whole screen, flow or app |
| interface-review | jakub/skills/interface-review | Review | Gate on the branch diff before /learn-taste |
| better-accessibility | jakub/skills/better-accessibility | Review | Keyboard, focus, ARIA and forms against WCAG 2.2 |
| agentation | agentation/skills/agentation | Feedback | Harshit annotates the running UI |
| learn-taste | emil/skills/learn-taste | Learn | After each Paper round and every build |
| emil-design-eng | emil/skills/emil-design-eng | Reference, by section | Polish details no narrower skill covers, and the whole-app polish pass |
| ask-emil | emil/skills/ask-emil | Reference, by section | Harshit asks which of Emil's skills fits |
| improve-ui | ibelick/skills/improve-ui | Maintenance | "Does this still follow our system?" A whole surface against its own DESIGN.md |
| remove-animations | emil/skills/remove-animations | Maintenance | After ship, the app feels slow or over-animated |
| improve-animations | emil/skills/improve-animations | Maintenance | After ship, motion across the app needs work |
| find-animation-opportunities | emil/skills/find-animation-opportunities | Maintenance | After ship, the app feels static |
| upskill | jakub/skills/upskill | Maintenance | After several sessions, to propose skills, hooks and automations |
| animate-expo | emil/skills/animate-expo | Native | React Native or Expo |
| write-swift | emil/skills/write-swift | Native | Swift or SwiftUI |
| afk | jakub/skills/afk | Away | Harshit says he is stepping away |
