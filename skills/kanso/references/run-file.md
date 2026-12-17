# The .kanso/run.md format

```markdown
# Kanso run: <job title>
Started: <date time IST>
Job: <one line>
Route: <route from section 6>
Token lock: <on|off>
Stack: <framework, component library, motion library, as found in the repo>

## Signals
- <signal>: <present|absent>, adds <skill>

## Plan
| Step | Lane | Skill | Path read | Status |
|---|---|---|---|---|
| 1 | Intake | kanso | - | done |

## Gates
- G1 Direction: <pending|picked: name>
- G2 Paper: <pending|approved by Harshit>
- G3 Taste: <pending|approved rules>
- G4 Ship: waiting for pr flow

## Decisions
- <decision>: <reason>

## Skipped
- <skill>: <why its trigger did not fire>

## Evidence
- <check>: <screenshot, video, report path or command output>
```

Kanso updates the run file after every step, so context can be cleared between lanes and the run resumed from the file.
