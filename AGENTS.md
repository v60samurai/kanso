# kanso

## Purpose and references

This project's purpose, stack and commands have not yet been recorded. On the first substantive session, inspect the README, manifests, scripts and existing docs, then replace this paragraph with verified facts. Ask only for missing product intent or an unknown project root.

Use this file as the canonical project instructions. `CLAUDE.md` imports it for Claude Code. Keep personal working preferences in global instructions.

## Commands

Discover the existing setup, development, test, lint, typecheck and build commands from the repository. Record only commands that exist, including the required working directory and runtime. Do not assume a package manager, framework, test runner or deployment target.

## Module map and invariants

- Add a short map of the main directories and links to authoritative specs as the structure becomes known. Detailed rules belong in those documents.
- Match the existing architecture and conventions. Do not introduce a preferred stack into an existing project.
- Keep secrets, credentials and real customer data out of tracked files and shared output. Use synthetic fixtures.
- Verify changes with the relevant existing checks and, where possible, the affected user flow. Report checks that could not run.
- PR rule: solo. One PR per outcome you would ship or roll back as a whole, as the global Pull requests section says. When collaborators review PRs, replace this line with the team's rule, for example "team: one concern per PR, under about 400 changed lines".

## Nested instructions

- Before editing, read the root instructions and any `AGENTS.md` along the path to the target file. The nearest file governs its subtree, subject to higher-level permission and safety boundaries.
- Create a nested file only for distinct commands, invariants or conventions. Include only the differences, and add a sibling `CLAUDE.md` with `@AGENTS.md` for Claude compatibility. Preserve existing instructions.
- Keep the root and nested files concise. Update stale entries rather than appending session history. Keep procedures in skills and detailed specifications in linked documents.
