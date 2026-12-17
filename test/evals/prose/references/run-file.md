# The .kanso/run.md format

```
# Kanso run: <job title>

Route: <route>   Token lock: on/off   Taste: <slug and version, or none yet>

## Signals
- **on** <signal>: <evidence>
- off <signal>: <why>

## References
- <title and link>: <why it was saved>

## Plan
| # | Lane | Step | Status | Skill read |
|---|---|---|---|---|
| 1 | References | Mobbin | pending, working or done | <SKILL.md path once read> |
| 3 | Gate | **G0 References** | not reached, open or passed | |

## Gates
- G0 References: not on this route | not reached | **stopped here** | passed, <pick and his words>
- G1 ... G4, one line each

## Versions
## Decisions
## Rules proposed
## Skipped
- <skill>: <why it will not run>. Every skill in the table that is not in the plan is listed here.

## Evidence
```

Update it after every step, so the run can be resumed from the file.
