---
name: gsd:context
description: "codebase intelligence | map scan intel graphify docs"
argument-hint: ""
allowed-tools:
  - Read
---

Route to the appropriate codebase intelligence skill based on the user's intent:

| User wants | Invoke |
|---|---|
| Map the full codebase structure | gsd-map-codebase |
| Scan for patterns or issues | gsd-scan |
| Deep codebase intelligence analysis | gsd-intel |
| Generate a visual dependency graph | gsd-graphify |
| Update project documentation | gsd-docs-update |
| Extract learnings from a completed phase | gsd-extract_learnings |

Invoke the matched skill directly using the Skill tool.
