# Decisions

Newest last. "Claude" means Claude Code chose it while building v2 on 2026-12-17, and Harshit can overturn it.

| Date | Decision | Options | Why | Who |
|---|---|---|---|---|
| 2026-12-17 | Reset v1 in a new commit and keep its history | Continue it, reset it, start a new repo | The paused run was local only and built to an older spec. The first commit holds it as found | Harshit allowed either, Claude chose reset |
| 2026-12-17 | A small CLI holds the order, the gates, the pins and the cap | Prose only, or prose plus a CLI | On 16 jobs, prose alone got 1 right. The README has the numbers | Claude |
| 2026-12-17 | A gate answer has to be found in what Harshit typed | Trust the agent, or check the transcript | An agent that can type `--said` can approve its own work | Claude |
| 2026-12-17 | Sub-skills are checked out at a pinned commit in `~/.kanso/skills` | `npx skills add`, or git checkouts | Installed the first way, 48 skills land in the agent's own list, where they fight Kanso for a prompt. A checkout is also easy to hold at one commit | Claude |
| 2026-12-17 | The lock file sits in `skills/kanso/`, not the repo root | Root, or inside the skill | A copy of the skill folder has to carry its pins | Claude |
| 2026-12-17 | A redesign writes DESIGN.md twice | Once after G2, or also at intake | The spec asks for the current system first. Without that record there is nothing to lock | Claude |
| 2026-12-17 | A redesign isn't offered a library taste | Offer it, or not | Token lock keeps the product's own look | Claude |
| 2026-12-17 | learn-taste runs on audit and away only after a correction | Always, or on a correction | A read-only job has nothing to learn from until he corrects it | Claude |
| 2026-12-17 | "3 fixes" means the fourth failing canvas check stops the run | Third or fourth failure | The first failure isn't a fix yet | Claude |
| 2026-12-17 | The polish route has an explicit fix step before interface-review | Leave it implied, or name it | Without it, agents reviewed an empty diff | Claude |
| 2026-12-17 | After G2 nothing builds from a canvas that is behind what was approved | Warn, or refuse | That is how taste drifts between Paper and code | Claude |
| 2026-12-17 | A taste rule in words goes in the taste's `decisions.md` | The canvas header, or a file beside it | The header holds six rules at most, and the rules grow with every project | Claude |
| 2026-12-17 | Saving to the library merges what other projects decided | Overwrite, refuse, or merge | Two projects can improve one taste without losing each other's rules | Claude |
| 2026-12-17 | A library taste that didn't change isn't saved again | Ask every time, or only when it changed | A question with one sensible answer wastes a gate | Claude |
| 2026-12-17 | The spec stays out of the public repo | Publish it, or not | It names private projects | Claude |
| 2026-12-17 | Dry runs need his own words asking for one, and every answer is marked as a script's | A flag, or a flag plus proof | A dry run must never read as his approval | Claude |
| 2026-12-17 | A third dry run, Northgate, covers the redesign route | Two runs, or three | The spec's proof section asks for token lock holding, and the two runs he asked for are both new products | Claude |
| 2026-12-17 | The held-out answer key was fixed after it ran, and the README says so | Leave a wrong key, or fix and disclose | The key had mobile-native before review-animations. The spec's lanes put Motion audit before Layout | Claude |
