# Kanso

A design partner for Claude Code and Codex. You type `/kanso` and a job. It finds references, you pick. It turns them into a taste you can open and look at, you pick. It draws one real screen in [Paper](https://paper.design), you comment until it is yours. Only then does it build, and check its own craft with the skills of Emil Kowalski and Jakub Krehel.

What you approve is kept as a file. The next project starts from it.

![A boatyard board and a tool library counter, built in two separate runs from one taste](docs/one-taste.jpg)

*Two fictional products. The first took its taste from a public site and went through two rounds of comments. The second started from the taste the first one approved.*

## How a run goes

1. **References.** It looks at your library first, then Mobbin and the web. You pick 1 to 3.
2. **Taste.** Each pick becomes a canvas of measured values and working pieces, made by extract-taste and checked against its source. You pick one.
3. **One screen in Paper.** Each comment makes a new version, and the system changes with it. Nothing else is built until you approve.
4. **Codify.** The system goes to `DESIGN.md`. The taste goes to `~/.kanso/library`, with every decision you made about it.
5. **Build and judge.** Worst data, every state, interrupted motion, layout shift, every width, phones, keyboard and screen reader. Each check runs only when the job needs it.
6. **Learn.** Your corrections become rules, and you choose where each one lives. Then it stops. It commits nothing until you say `pr flow`.

It stops five times, and each time it ends its turn and waits:

<!-- gen:gates -->
- **G0 References.** After the reference search. Harshit picks 1 to 3 references, or a library taste. Kanso proposes, never picks.
- **G1 Taste and direction.** After refine-taste, and after /prototype or /variant. Harshit picks one taste, and a direction when the screen was undecided.
- **G2 System.** After the Paper proof screen rounds. Only Harshit can approve the system. Kanso never calls it approved. Nothing beyond the proof screen is built before G2.
- **G3 Rules.** After /learn-taste. Harshit approves each rule and where it goes: DESIGN.md, the taste, the profile, or a lint check.
- **G4 Ship.** End of run. Kanso stops. Don't commit until Harshit says pr flow.
<!-- /gen -->

## Install

You need Node 18 or newer, git, and Chrome for the canvas check. Paper and Mobbin connect as MCP servers in your own client.

```sh
npx skills add v60samurai/kanso -g
node ~/.claude/skills/kanso/scripts/kanso.mjs install
```

Or copy it by hand:

```sh
git clone https://github.com/v60samurai/kanso
cp -R kanso/skills/kanso ~/.claude/skills/kanso    # Claude Code
cp -R kanso/skills/kanso ~/.agents/skills/kanso    # Codex
node kanso/skills/kanso/scripts/kanso.mjs install
```

`install` checks out each author's repository into `~/.kanso/skills`, at the commit in [skills-lock.json](skills/kanso/skills-lock.json), and compares every file with its hash. `doctor` says what is missing. Two skills wait until you ask: `install --with agentation,refero`.

Then, in your project:

```
/kanso build the product in PRD.md            Claude Code
$kanso build the product in PRD.md            Codex
```

If you already have some of these skills installed, they can answer a prompt before Kanso does. In Claude Code, keep them for yourself with `skillOverrides` in your settings:

```json
{ "skillOverrides": { "animate": "user-invocable-only", "better-ui": "user-invocable-only" } }
```

## What to ask for

<!-- gen:routes -->
| Route | Job |
|---|---|
| `new-product` | New product from a PRD. A product that has no look yet. |
| `new-screen` | New screen or feature in a product that has a system. The product has a DESIGN.md or tokens. |
| `redesign` | Redesign. Rework something that ships today. Token lock on. |
| `polish` | Polish or fix. One thing is off in UI that exists. |
| `audit` | Audit only. Report, no edits. Read only. |
| `landing` | Landing page or hero visual. A marketing page or visual. |
| `maintenance` | Maintenance, after ship. A shipped app needs upkeep. |
| `away` | Away. Harshit says he is stepping away. |
| `native` | Native app. React Native, Expo or Swift. |
<!-- /gen -->

## Why there is a small program inside

Written as instructions only, the same rules didn't hold. In a test, agents added steps nobody needed, left some out, and went past gates. So the rules that must hold are in a command the agent has to go through, and the judgment stays in the instructions.

- **Order.** It names the next step and refuses any other. No more than 3 skills are in context at once, and 1 is normal.
- **Gates.** In Claude Code, an answer counts only if those words are in what you typed. "You decide" isn't a pick.
- **Routing.** Every skill that didn't run is listed with the reason.
- **Token lock.** On a redesign, one color or font from outside your system stops the run.
- **Memory.** What you approve has to reach the canvas, `DESIGN.md` and the library before the run can end. Two projects can improve one taste, and neither loses the other's rules.
- **Pins.** A skill whose text changed since it was pinned doesn't load.

### Does it hold?

Fictional jobs, run by a real agent (Claude Sonnet 5.5, no person in the loop). A job is correct only when every step, gate, order and skip reason matches an answer key written by hand from the spec. The baseline is the same spec written as instructions only.

| | Instructions only | Kanso |
|---|---|---|
| 16 jobs used while building it | 1 correct, 65 errors | 15 correct, 1 error |
| 6 new jobs, written after it was finished | 0 correct, 28 errors | 6 correct, 0 errors |
| Skill text read, both sets | 243,000 tokens | 138,000 tokens |

Read these with care. The first 16 were used to find and fix mistakes, so they flatter Kanso: its first try got 13. On the 6 new ones, my answer key had two checks in the wrong order. Kanso followed the spec, so I fixed the key and graded both again. Before that it was 5 of 6, against 0 of 6. Each job ran once, on one model, with the design work done on paper only. This measures routing and gates. It says nothing about taste.

The jobs, the grader and the baseline are in [test/evals](test/evals).

## Dry runs

Three runs on fictional products. A script gave every gate answer, so each run file says that nobody approved anything. Each one stopped at G4.

| Run | What it shows | Files |
|---|---|---|
| **Slipway**, a boatyard's board | A taste extracted from [usgraphics.com](https://usgraphics.com) with its check passing, two refined versions, two rounds of comments, four rules learned | [PRD](examples/slipway/PRD.md) · [run.md](examples/slipway/.kanso/run.md) · [taste](examples/slipway/taste/title-block) · [screens](examples/slipway/.kanso/paper) |
| **Shelfmark**, a tool library's counter | It starts from Slipway's taste, skips search and extraction, and gives one new rule back to the library | [PRD](examples/shelfmark/PRD.md) · [run.md](examples/shelfmark/.kanso/run.md) · [decisions](examples/shelfmark/taste/title-block/decisions.md) · [screens](examples/shelfmark/.kanso/paper) |
| **Northgate Baths**, a pool timetable | A redesign with token lock on. An amber and a typeface from the other taste were put in on purpose, and the run stopped | [PRD](examples/northgate/PRD.md) · [run.md](examples/northgate/.kanso/run.md) · [before](examples/northgate/before) · [screens](examples/northgate/.kanso/paper) |

To see one, open its `index.html`. The Paper links in the run files are in a private team, so the screens are saved beside them.

![The pool timetable before and after, in the same colors and typeface](docs/northgate.jpg)

## What it can't do yet

- It is written for one person. The instructions call him Harshit, so change the name if that isn't you.
- Nobody has used it on a real job yet. The dry runs prove the order, the gates and the memory. They don't prove it has your taste.
- The builds were checked in desktop Chrome and its phone mode. No real phone and no real screen reader.
- Only Claude Code gives Kanso a transcript to check. In Codex it can't prove who answered a gate, so it takes the agent's quote and the run file says that nobody checked it.
- It holds what it can measure. It can stop a wrong color. It can't tell a good layout from a dull one. That is what the gates are for.
- Syncing Paper components with code needs a component library. The dry runs are static pages, so that step didn't run.

## Credits

Kanso is a way of working around other people's skills. They did the hard part.

- [Emil Kowalski](https://emilkowal.ski), [skills](https://github.com/emilkowalski/skills): motion, gestures, breaking the interface, and learning taste.
- [Jakub Krehel](https://github.com/jakubkrehel), [skills](https://github.com/jakubkrehel/skills): building from a design, reviews, and the better-* references.
- [Julien Thibeaut](https://github.com/ibelick), [ibelick/skills](https://github.com/ibelick/skills): extract-taste, refine-taste and create-design-md, which the taste half of this stands on.
- [Benji Taylor](https://github.com/benjitaylor), [skills](https://github.com/benjitaylor/skills) and [agentation](https://github.com/benjitaylor/agentation): Stageshow, and comments on a running interface.
- [Paper](https://paper.design), [Mobbin](https://mobbin.com), [Refero](https://refero.design) and the Taste Search API by [Taste Labs](https://tastelabs.com).
- [ui-skills.com](https://www.ui-skills.com), the registry where the limit of 3 skills at once comes from.
- Ras Mic, whose video [UI Design Is Solved](https://www.youtube.com/watch?v=9Wwi9zzH5kA) showed the loop of one screen, comments, and a system that follows.

<details>
<summary>Every skill, its author and its license, linked at the pinned commit</summary>

<!-- gen:credits -->
| Skill | Author | License | Lane |
|---|---|---|---|
| [ui-research](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/ui-research) | Emil Kowalski | MIT | References |
| [Mobbin](https://mobbin.com) | Mobbin | Service | References |
| [explain-interface](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/explain-interface) | Jakub Krehel | MIT | References |
| [Taste Search](https://tastelabs.com/blog/introducing-the-taste-search-api) | Taste Labs | Service | References |
| [refero-design](https://github.com/referodesign/refero_skill/tree/89174b88275f271584e65c6ee121252de818e5a8/skills/refero-design) | Refero | MIT | References |
| [extract-taste](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/extract-taste) | Julien Thibeaut (ibelick) | MIT | Taste |
| [refine-taste](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/refine-taste) | Julien Thibeaut (ibelick) | MIT | Taste |
| [animation-vocabulary](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/animation-vocabulary) | Emil Kowalski | MIT | Direction |
| [prototype](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/prototype) | Emil Kowalski | MIT | Direction |
| [variant](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/variant) | Jakub Krehel | MIT | Direction |
| [Paper](https://paper.design) | Paper | Service | Paper |
| [create-design-md](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/create-design-md) | Julien Thibeaut (ibelick) | MIT | Codify |
| [stageshow](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow) | Benji Taylor | MIT | Marketing |
| [pick-ui-library](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/pick-ui-library) | Emil Kowalski | MIT | Build |
| [ask-sonner](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/ask-sonner) | Emil Kowalski | MIT | Build |
| [build-design](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/build-design) | Jakub Krehel | MIT | Build |
| [fixing-metadata](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/fixing-metadata) | Julien Thibeaut (ibelick) | MIT | Build |
| [better-ui](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-ui) | Jakub Krehel | MIT | Build |
| [better-typography](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-typography) | Jakub Krehel | MIT | Build |
| [better-colors](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-colors) | Jakub Krehel | MIT | Build |
| [better-layout](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-layout) | Jakub Krehel | MIT | Build |
| [better-writing](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-writing) | Jakub Krehel | MIT | Build |
| [animate](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/animate) | Emil Kowalski | MIT | Motion |
| [choreograph](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/choreograph) | Emil Kowalski | MIT | Motion |
| [gestures](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/gestures) | Emil Kowalski | MIT | Motion |
| [apple-design](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/apple-design) | Emil Kowalski | MIT | Motion |
| [better-motion](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-motion) | Jakub Krehel | MIT | Motion |
| [break-ui](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/break-ui) | Emil Kowalski | MIT | Break and states |
| [break](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/break) | Jakub Krehel | MIT | Break and states |
| [state-machine](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/state-machine) | Jakub Krehel | MIT | Break and states |
| [interrupt-ui](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/interrupt-ui) | Emil Kowalski | MIT | Motion audit |
| [animation-performance](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/animation-performance) | Emil Kowalski | MIT | Motion audit |
| [review-animations](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/review-animations) | Emil Kowalski | MIT | Motion audit |
| [fix-layout-shift](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/fix-layout-shift) | Emil Kowalski | MIT | Layout |
| [viewport-audit](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/viewport-audit) | Jakub Krehel | MIT | Layout |
| [mobile-native](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/mobile-native) | Emil Kowalski | MIT | Layout |
| [better-interface](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-interface) | Jakub Krehel | MIT | Review |
| [interface-review](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/interface-review) | Jakub Krehel | MIT | Review |
| [better-accessibility](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/better-accessibility) | Jakub Krehel | MIT | Review |
| [agentation](https://github.com/benjitaylor/agentation/tree/f27a3d8975e28f2e7b4e4e1759645a6db7c2397b/skills/agentation) | Benji Taylor | PolyForm Shield 1.0.0 | Feedback |
| [learn-taste](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/learn-taste) | Emil Kowalski | MIT | Learn |
| [emil-design-eng](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/emil-design-eng) | Emil Kowalski | MIT | Reference |
| [ask-emil](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/ask-emil) | Emil Kowalski | MIT | Reference |
| [improve-ui](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/improve-ui) | Julien Thibeaut (ibelick) | MIT | Maintenance |
| [remove-animations](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/remove-animations) | Emil Kowalski | MIT | Maintenance |
| [improve-animations](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/improve-animations) | Emil Kowalski | MIT | Maintenance |
| [find-animation-opportunities](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/find-animation-opportunities) | Emil Kowalski | MIT | Maintenance |
| [upskill](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/upskill) | Jakub Krehel | MIT | Maintenance |
| [animate-expo](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/animate-expo) | Emil Kowalski | MIT | Native |
| [write-swift](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/write-swift) | Emil Kowalski | MIT | Native |
| [afk](https://github.com/jakubkrehel/skills/tree/f8457b0f6c786ae1342d20ecd85ef8e332d652a2/skills/afk) | Jakub Krehel | MIT | Away |
<!-- /gen -->

</details>

Kanso is [MIT](LICENSE). Notices for the pieces that came from others are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). [What was left out, and why](docs/left-out.md). [The overlap rules](skills/kanso/references/overlap-rules.md). [Decisions](tasks/decisions.md).
