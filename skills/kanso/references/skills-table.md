# Every skill, its trigger and the rule that binds it

Generated from `scripts/registry.mjs`. Links go to the pinned commit.

<!-- gen:table -->
| Author | Skill | Lane | Trigger | Fires on | Binding rules |
|---|---|---|---|---|---|
| Emil Kowalski | [ui-research](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/ui-research) | References | New screen, flow or product, or "how do the best apps do this?" | the route | Mobbin is the first product source. Give every reference a link and a one-line reason, and add each with `ref`. Its one recommendation is a proposal. Harshit picks at G0. |
| Service | [Mobbin](https://mobbin.com) | References | The first place to look for references | the route | Search flows, screens and website sections. Save picks to one collection per project, with a comment on why each was saved. Down or thin: raise the signal mobbin-thin. |
| Jakub Krehel | [explain-interface](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/explain-interface) | References | Harshit asks how a reference site, effect or animation was built | how-built |  |
| Service | [Taste Search](https://tastelabs.com/blog/introducing-the-taste-search-api) | References | Landing pages only, when its API is configured | taste-search |  |
| Refero | [refero-design](https://github.com/referodesign/refero_skill/tree/89174b88275f271584e65c6ee121252de818e5a8/skills/refero-design) | References | Mobbin is down or thin | mobbin-thin | Use the Refero MCP, https://api.refero.design/mcp. Install the skill with `install --with refero`. |
| Julien Thibeaut (ibelick) | [extract-taste](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/extract-taste) | Taste | A reference Harshit picked, "make it feel like this", or his own product on a redesign | the route | One canvas per picked reference, in parallel: one subagent each where the harness has them, so their text stays out of this context. Run `canvas <slug> --refs <ref id>` for the check. It runs measure.mjs and counts fixes. Three failed fixes stop the run. The source picture stays on this machine: source.* is gitignored, and the Source piece's <img> gets an onerror that shows the source URL as text instead. Never open the browser or offer a CLAUDE.md line. Kanso does that at Codify. |
| Julien Thibeaut (ibelick) | [refine-taste](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/refine-taste) | Taste | Right after extract-taste. Later, when an approved rule changes a :root value or a header rule | the route | Before G1: auto mode only, toward the source, up to 3 versions per canvas. Don't serve the page or wait for Send. After G1: never toward the source. Only a change Harshit made in Paper, in an edit or in an approved rule, as a new version with its line in decisions.md. Run `canvas <slug>` after every version. |
| Emil Kowalski | [animation-vocabulary](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/animation-vocabulary) | Direction | A motion is described without its name | unnamed-motion |  |
| Emil Kowalski | [prototype](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/prototype) | Direction | The screen or flow direction is undecided | undecided | 2 to 4 directions on an isolated surface, using the picked taste. Never touch production code. Stop at G1. Harshit picks. Say which one you would pick and why, and leave it there. Phase 6, promotion, waits for G2. |
| Jakub Krehel | [variant](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/variant) | Direction | One existing component needs options | options | 3 versions of the one component in the real page, on one axis: structure, density, emphasis, type or voice. Stop at G1. Harshit picks. |
| Service | [Paper](https://paper.design) | Paper | Every job that needs a design pass | the route | Read references/paper.md. One proof screen before G2, nothing beyond it. |
| Julien Thibeaut (ibelick) | [create-design-md](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/create-design-md) | Codify | After G2, when there is no DESIGN.md or tokens changed. At intake on a redesign | no-design-md, tokens-changed | Owns the frontmatter tokens and the system sections. Never invents intent, and never touches the block between the kanso:rules markers: /learn-taste owns that. The approved Paper system frame and the approved canvas version are the governing sources. Where they differ, Paper wins and the canvas gets a new version. Export target: css-tailwind for Tailwind v4. Then add one line to the repo's CLAUDE.md or AGENTS.md: before UI work, read DESIGN.md and the canvas in taste/<slug>. |
| Benji Taylor | [stageshow](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow) | Marketing | Faux product UI for a hero, feature card or docs visual | faux-ui | Marketing visuals only, in the approved taste. |
| Emil Kowalski | [pick-ui-library](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/pick-ui-library) | Build | A need coss ui and Animate UI can't meet: charts, drag and drop, long lists | gap | Only for the gap. coss ui and Animate UI stay the default. prompt-kit is a candidate for chat UI. |
| Emil Kowalski | [ask-sonner](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/ask-sonner) | Build | The project uses Sonner. coss ui's toast is Base UI, so others skip it | sonner |  |
| Jakub Krehel | [build-design](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/build-design) | Build | Building from the approved Paper frames | the route | The approved Paper frames are the design. Read them through the Paper MCP wherever the skill says Figma. Map values onto existing tokens and components, compare the render with the frames at 390px and 1440px, and list every deviation. A deviation is Harshit's call. Where the frames, DESIGN.md and the canvas are all silent, choose what the canvas's Application piece would. |
| Julien Thibeaut (ibelick) | [fixing-metadata](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/fixing-metadata) | Build | A new public page or route | public-page |  |
| Jakub Krehel | [better-ui](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-ui) | Build | Surfaces, radius, shadows and icons | the route | Read only the section the step needs. |
| Jakub Krehel | [better-typography](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-typography) | Build | Setting or reviewing text | the route | Read only the section the step needs. |
| Jakub Krehel | [better-colors](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-colors) | Build | Token names and contrast | the route | Read only the section the step needs. Never generate a new palette under token lock. |
| Jakub Krehel | [better-layout](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-layout) | Build | Grouping, alignment and responsive structure | the route | Read only the section the step needs. |
| Jakub Krehel | [better-writing](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-writing) | Build | Labels, errors and empty states | the route | Read only the section the step needs. |
| Emil Kowalski | [animate](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/animate) | Motion | Any single animation. Owns motion feel | moves | Values: project motion tokens first (after G2 the taste's --taste-ease and motion pieces count as those), then Emil on whether to animate, curve, duration, spring, press scale, stagger and reduced motion. Known conflicts: press scale(0.97), stagger 30 to 80ms, spring bounce 0.2. |
| Emil Kowalski | [choreograph](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/choreograph) | Motion | Several elements move together | together | Values: project motion tokens first (after G2 the taste's --taste-ease and motion pieces count as those), then Emil on whether to animate, curve, duration, spring, press scale, stagger and reduced motion. Known conflicts: press scale(0.97), stagger 30 to 80ms, spring bounce 0.2. |
| Emil Kowalski | [gestures](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/gestures) | Motion | Something the finger drives: drag, swipe, sheet | finger | Values: project motion tokens first (after G2 the taste's --taste-ease and motion pieces count as those), then Emil on whether to animate, curve, duration, spring, press scale, stagger and reduced motion. Known conflicts: press scale(0.97), stagger 30 to 80ms, spring bounce 0.2. Load apple-design beside it for the reasoning on springs, momentum, sheets, materials and depth. Then run references/gesture-checklist.md. |
| Emil Kowalski | [apple-design](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/apple-design) | Motion | Springs, momentum, sheets, materials and depth, beside /gestures | finger | Read only the section the step needs. Adds reasoning. Never sets values against Emil's tables. |
| Jakub Krehel | [better-motion](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-motion) | Motion | Icon swaps, shared layout, animated height, first-render skips | moves | Read only the section the step needs. Only for recipes Emil doesn't spell out: icon cross-fades, shared layoutId, animated height, AnimatePresence mode, skipping state animation on first render. Write them with Emil's values: press 0.97 not 0.96, stagger 30 to 80ms not 100ms, bounce 0.2 not 0. |
| Emil Kowalski | [break-ui](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/break-ui) | Break and states | Every build. Worst-case data behind a dev-only toggle | breaks | Owns the fixes: this build is the "fix" it asks for. A break that is really a design decision goes to Harshit instead. |
| Jakub Krehel | [break](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/break) | Break and states | One component needs every scenario side by side | scenarios | Harness page only. Report, and fix only when asked. Findings go to the owner it names, and fixes follow /break-ui. |
| Jakub Krehel | [state-machine](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/state-machine) | Break and states | A component with many states | states |  |
| Emil Kowalski | [interrupt-ui](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/interrupt-ui) | Motion audit | Every build with anything that opens and closes | opens |  |
| Emil Kowalski | [animation-performance](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/animation-performance) | Motion audit | An animation stutters or drops frames | stutters |  |
| Emil Kowalski | [review-animations](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/review-animations) | Motion audit | Every build with motion. Loops until Approve | moves | The only motion judge. It settles every motion value. Finish with `done review-animations --verdict approve|block`. Three blocks in a row stop the run. |
| Emil Kowalski | [fix-layout-shift](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/fix-layout-shift) | Layout | Every build, at 390px and 1440px | jumps |  |
| Jakub Krehel | [viewport-audit](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/viewport-audit) | Layout | Every build, for every width between 390 and 1440 | widths |  |
| Emil Kowalski | [mobile-native](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/mobile-native) | Layout | It runs in a phone browser | phone |  |
| Jakub Krehel | [better-interface](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-interface) | Review | Audit of a whole screen, flow or app | whole | One ranked report, read only: "is this well made". Motion findings go to /review-animations. |
| Jakub Krehel | [interface-review](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/interface-review) | Review | Gate on the branch diff before /learn-taste | the route | The diff only. Motion findings go to /review-animations. It borrows severity and the verdict from better-interface, and domain rules from better-*. Load better-interface beside it, then one domain skill at a time. |
| Jakub Krehel | [better-accessibility](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-accessibility) | Review | Keyboard, focus, ARIA and forms against WCAG 2.2 | a11y |  |
| Benji Taylor | [agentation](https://github.com/benjitaylor/agentation/tree/f27a3d8975e28f2e7b4e4e1759645a6db7c2397b/skills/agentation) | Feedback | Harshit annotates the running UI | annotates | Only Harshit annotates. Install the toolbar from source only when he asks. Re-run /interface-review after the fixes. |
| Emil Kowalski | [learn-taste](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/learn-taste) | Learn | After each Paper round and every build | the route | Only rules Harshit expressed, each with its why. Small edits he made by hand in Paper are silent edits. Propose each with `rule`. Nothing is written before G3. Destinations: DESIGN.md for this product, the profile only when he says it applies everywhere, a lint check when code can catch it, the taste when it changes a :root value or a header rule (then /refine-taste makes the version). |
| Emil Kowalski | [emil-design-eng](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/emil-design-eng) | Reference | Polish details no narrower skill covers, and the whole-app polish pass | the route | Read only the section the step needs. |
| Emil Kowalski | [ask-emil](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/ask-emil) | Reference | Harshit asks which of Emil's skills fits | the route | Read only the section the step needs. |
| Julien Thibeaut (ibelick) | [improve-ui](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/improve-ui) | Maintenance | "Does this still follow our system?" A whole surface against its own DESIGN.md | drift | Read only. At most 3 findings, and plans only for the ones Harshit picks. |
| Emil Kowalski | [remove-animations](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/remove-animations) | Maintenance | After ship, the app feels slow or over-animated | over-animated |  |
| Emil Kowalski | [improve-animations](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/improve-animations) | Maintenance | After ship, motion across the app needs work | motion-work | Read-only plans. |
| Emil Kowalski | [find-animation-opportunities](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/find-animation-opportunities) | Maintenance | After ship, the app feels static | static | Read only. Build what Harshit accepts with /animate. |
| Jakub Krehel | [upskill](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/upskill) | Maintenance | After several sessions, to propose skills, hooks and automations | sessions | Propose only. |
| Emil Kowalski | [animate-expo](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/animate-expo) | Native | React Native or Expo | expo |  |
| Emil Kowalski | [write-swift](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/write-swift) | Native | Swift or SwiftUI | swift |  |
| Jakub Krehel | [afk](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/afk) | Away | Harshit says he is stepping away | the route | Local branch, and a report at the end. G4 outranks its commit step: leave each change uncommitted and listed in the report, unless Harshit asked for commits when he left. |
<!-- /gen -->

## Signals

<!-- gen:signals -->
| Signal | Question | Asked on |
|---|---|---|
| undecided | The screen or flow direction is undecided | new-product, new-screen, redesign, landing |
| options | One existing component needs options | new-product, new-screen, redesign, polish, landing |
| how-built | Harshit asks how a reference site, effect or animation was built | new-product, new-screen, redesign, landing |
| unnamed-motion | A motion is described but nobody, you included, can name it | new-product, new-screen, redesign, landing |
| moves | Something on the surface moves or animates | new-product, new-screen, redesign, polish, audit, landing |
| finger | Something the finger drives: drag, swipe, sheet | new-product, new-screen, redesign, polish, landing |
| together | Several elements move together | new-product, new-screen, redesign, polish, landing |
| opens | Something opens and closes | new-product, new-screen, redesign, polish, landing |
| stutters | An animation stutters or drops frames | new-product, new-screen, redesign, polish, landing, maintenance |
| phone | It runs in a phone browser | new-product, new-screen, redesign, polish, landing |
| gap | A need coss ui and Animate UI can't meet: charts, drag and drop, long lists | new-product, new-screen, redesign, landing |
| states | A component with many states | new-product, new-screen, redesign, polish, landing |
| scenarios | One component needs every scenario side by side | new-product, new-screen, redesign, polish, landing |
| a11y | An accessibility ask, or keyboard, focus, ARIA or forms need a deeper check | new-product, new-screen, redesign, polish, audit, landing |
| faux-ui | Faux product UI for marketing: hero, feature card, docs visual | new-product, new-screen, redesign, landing |
| public-page | A new public page or route | new-product, new-screen, redesign, landing |
| jumps | Something jumps or shifts while it loads | polish |
| widths | It breaks at some width | polish |
| breaks | Real or worst-case data breaks it | polish |
| whole | The audit covers a whole screen, flow or app, not a diff | audit |
| drift | "Does this still follow our system?" | audit, maintenance |
| over-animated | The app feels slow or over-animated | maintenance |
| motion-work | Motion across the app needs work | maintenance |
| static | The app feels static | maintenance |
| sessions | Several sessions on this project are done | maintenance |
| sonner | The project uses Sonner | new-product, new-screen, redesign, landing |
| no-design-md | No DESIGN.md yet | new-screen |
| expo | React Native or Expo | native |
| swift | Swift or SwiftUI | native |
| mobbin-thin | Mobbin is down or returns thin results | raised during the run |
| taste-search | The Taste Search API is configured here | raised during the run |
| annotates | Harshit annotates the running UI | raised during the run |
| corrected | Harshit corrected something during an audit or an away run | raised during the run |
| tokens-changed | The approved work changed tokens | raised during the run |
| uncovered | The job needs a skill no lane covers | raised during the run |
<!-- /gen -->

Left out on purpose: agentation-self-driving (Benji Taylor). It lets an agent annotate on its own, and feedback should come from Harshit.
