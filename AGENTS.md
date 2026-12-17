# kanso

A design skill for Claude Code and Codex, plus the small CLI that holds it to its own rules. Node 18+, no dependencies, no build.

## Commands

- `node --test test/kanso.test.mjs` drives the real CLI in temp projects. Offline.
- `node scripts/build.mjs` rewrites the tables marked `<!-- gen:... -->` in SKILL.md, skills-table.md and README.md. Run it after any edit to `registry.mjs`. `--check` only compares.
- `node scripts/pin.mjs` moves every sub-skill to its newest upstream commit. Read the upstream diff before you commit the lock.
- `KANSO_HOME=<installed> node test/evals/run.mjs <kanso dir> <out dir> <model> [case ...]` runs fictional jobs through a headless agent. It costs real tokens.

## Invariants

- `skills/kanso/scripts/registry.mjs` is the only place for skills, routes, signals, gates and overlap rules. Never edit a generated table by hand.
- `test/kanso.test.mjs` and `test/evals/cases.mjs` state what must run, by hand. Never derive them from `registry.mjs`: a test that reads its answer from the code it tests proves nothing.
- Never copy a sub-skill's text in here. `install` checks it out at its pin. agentation is PolyForm Shield and must not be vendored at all.
- A gate answer must be Harshit's own words. Claude Code's transcript is searched for them. Codex has none to search, so the run file says the quote is unchecked. Only a run started with `--dry-run` may hold a script's answers, and its run file says so.
- `SKILL.md` stays under about 150 lines, because it is the only file that always loads.
- The library and the profile live in `~/.kanso`, never in this repo. Everything in `examples/` is fictional.
- PR rule: solo. One PR per outcome you would ship or roll back as a whole.

Why things are the way they are: `tasks/decisions.md`. What was left out: `docs/left-out.md`.
