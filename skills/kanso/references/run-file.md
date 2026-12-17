# `.kanso/run.md`

Kanso writes this file after every command, from `.kanso/run.json`. Don't edit either by hand. Decisions live here and not in the chat, so context can be cleared between lanes: `next` picks the run up again.

| Section | Holds |
|---|---|
| Header | Job, route, token lock, taste slug and version |
| Signals | Every signal the route asks about, on or off, with the evidence |
| References | Links, why each was saved, which were picked |
| Plan | Every step in order, its status, and the SKILL.md path that was read |
| Gates | G0 to G4: when the run stopped, when it went on, the pick, Harshit's words, and how they were verified |
| Versions | Paper pages and canvas versions, with what changed |
| Decisions | The call, the reason, how to undo it |
| Rules proposed | Rule, why, source, destination, approved or not |
| Skipped | Every other skill, with the reason |
| Evidence | What was seen at each step |

## How a gate checks who answered

`--said` takes Harshit's exact words. In Claude Code, Kanso looks for them in the turns he typed, or the answers he clicked, in this session's transcript since the gate opened. Words that are not there are refused. In a harness with no transcript to read, the run file says the quote was not checked.

`start --dry-run "<his words>"` is for fictional jobs, and only when Harshit asked for a dry run: a script answers the gates, so Kanso checks that he did. The run file then says that a script answered and that Harshit approved nothing.
