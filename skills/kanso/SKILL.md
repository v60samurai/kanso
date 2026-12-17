---
name: kanso
description: Takes a product job (PRD, screen, redesign, polish, audit, landing page, maintenance, native) to a checked frontend by routing it through the design skills of Emil Kowalski, Jakub Krehel and Benji Taylor, with Paper and Mobbin.
disable-model-invocation: true
---

# Kanso

Take the job, pick the route, load one sub-skill at a time by reading its SKILL.md by path, write every decision to `.kanso/run.md`, and stop at each gate.

## Workflow

1. **Intake.** Read the PRD, DESIGN.md and tokens. Pick a route. Judge each signal. Write `.kanso/run.md` in the format of `references/run-file.md`, with the plan, the gates, and every skill you will not load with the reason.
2. **Work the plan.** For each step find the skill, read it, do it, update the run file. Read `references/overlap-rules.md` before Motion, Break, Direction and Review.
3. **Stop at each gate.** Harshit decides. Never pick or approve for him.

Skills are read from the first of: `.claude/skills/<name>/SKILL.md`, `.agents/skills/<name>/SKILL.md`, `~/.claude/skills/<name>/SKILL.md`, `~/.agents/skills/<name>/SKILL.md`, `~/.codex/skills/<name>/SKILL.md`. If one is missing, say which and print its install command. Never guess its content. Reference skills are read by section.

## Routes

| Job | Route |
|---|---|
| New product from a PRD | Research, Direction, Design, Build, Motion, Break, Motion audit, Layout, Review, Learn. Paper component sync on the first run. |
| New screen or feature | Research, Paper for the key screens, then build and every check. |
| Redesign | Token lock on. Research, prototype, Paper, build, every check. |
| Polish or fix | No research or Paper. Straight to the check that fits, then /interface-review and /learn-taste. |
| Audit only | Read only: /review-animations, /better-interface (whole screen or app) or /interface-review (diff), layout and viewport reports. No edits. |
| Landing page or hero visual | Taste Search and Mobbin sections, Stageshow for faux UI, then motion and layout. |
| Maintenance, after ship | /remove-animations, /improve-animations, /find-animation-opportunities, then /animate and /animation-performance. /upskill after several sessions. |
| Away | /afk on a local branch, only when Harshit says he is stepping away. |
| Native app | React Native or Expo: /animate-expo. Swift: /write-swift. The web checks don't run. |

Order inside a build: Research, Direction (G1), Paper (G2), Build, Motion, Break, Motion audit, Layout, Review, Feedback, Learn (G3), G4.

## Skills

Load a skill only when its lane is in the route and its trigger fires.

| Skill | Lane | Loads when |
|---|---|---|
| ui-research | Research | New screen, flow or product, or "how do the best apps do this?" |
| Mobbin MCP | Research | Primary product reference for ui-research |
| explain-interface | Research | Harshit asks how a reference site, effect or animation was built |
| Taste Search | Research | Landing page or visual direction, and only if the API is configured |
| refero-design | Research | Mobbin is down or thin, and Refero is connected |
| animation-vocabulary | Direction | A motion is described without its name |
| prototype | Direction | The screen or flow direction is undecided |
| variant | Direction | One existing component needs options |
| Paper MCP | Design | The job needs a design pass |
| stageshow | Marketing | Faux product UI for a hero, feature card or docs visual |
| pick-ui-library | Build | A need coss ui and Animate UI can't meet: charts, drag and drop, long lists |
| ask-sonner | Build | The project uses Sonner (coss ui's toast is Base UI, not Sonner) |
| build-design | Build | Building from the approved Paper frames |
| better-ui | Build (reference) | Surfaces, radius, shadows, icons |
| better-typography | Build (reference) | Setting or reviewing text |
| better-colors | Build (reference) | Token names and contrast |
| better-layout | Build (reference) | Grouping, alignment, responsive structure |
| better-writing | Build (reference) | Labels, errors, empty states |
| animate | Motion | Anything moves |
| choreograph | Motion | Several elements move together |
| gestures | Motion | The finger drives it: drag, swipe, sheet |
| apple-design | Motion (reference) | Springs, momentum, sheets, materials, depth |
| better-motion | Motion (reference) | Icon swaps, shared layout, animated height, first-render skips |
| break-ui | Break and states | Every build. In polish, when worst-case data is the problem |
| break | Break and states | One component needs every scenario side by side |
| state-machine | Break and states | A component with many states |
| interrupt-ui | Motion audit | Anything opens and closes |
| animation-performance | Motion audit | It stutters or drops frames |
| review-animations | Motion audit | Every build with motion. Loops until Approve |
| fix-layout-shift | Layout | Every build. In polish, when something jumps |
| viewport-audit | Layout | Every build. In polish, when a width breaks |
| mobile-native | Layout | It runs in a phone browser |
| better-interface | Review | Audit of a whole screen, flow or app |
| interface-review | Review | Gate on the branch diff. In an audit, when the scope is a diff |
| better-accessibility | Review | Keyboard, focus, ARIA or forms need a deeper check, or an accessibility ask |
| agentation | Feedback | Harshit annotates the running UI |
| agentation-self-driving | Feedback | Never. Feedback comes from Harshit, not from an agent |
| learn-taste | Learn | End of every build |
| emil-design-eng | Reference (reference) | Polish details no narrower skill covers, and the whole-app polish pass |
| ask-emil | Reference (reference) | Harshit asks which of Emil's skills fits. Kanso already keeps its split |
| remove-animations | Maintenance | After ship, the app feels slow or over-animated |
| improve-animations | Maintenance | After ship, motion across the app needs work |
| find-animation-opportunities | Maintenance | After ship, the app feels static |
| upskill | Maintenance | Several sessions on the project are done |
| afk | Maintenance | Harshit says he is stepping away |
| animate-expo | Native | React Native or Expo |
| write-swift | Native | Swift or SwiftUI |

## Gates

- **G1 Direction**, after /prototype or /variant: Harshit picks a version. Kanso never picks for him.
- **G2 Paper**, after the Paper pass: only Harshit can approve the design. Kanso never calls it approved.
- **G3 Taste**, after /learn-taste: Harshit approves which rules go into DESIGN.md.
- **G4 Ship**, end of run: Kanso stops. Don't commit until Harshit says pr flow.
- **Auto stop**, any time: a color, font or icon outside the system is needed, or /review-animations blocks 3 rounds in a row.

Precedence: Harshit's request, then the product's design system, then the project contracts, then a skill's own rules.
