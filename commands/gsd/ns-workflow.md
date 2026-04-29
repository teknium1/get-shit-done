---
name: gsd:workflow
description: "phase pipeline | discuss spec plan execute verify research"
argument-hint: ""
allowed-tools:
  - Read
---

Route to the appropriate phase skill based on the user's intent:

| User wants | Invoke |
|---|---|
| Gather context before planning | gsd-discuss-phase |
| Clarify what a phase delivers | gsd-spec-phase |
| Create a PLAN.md | gsd-plan-phase |
| Execute plans in a phase | gsd-execute-phase |
| Verify built features | gsd-verify-work |
| Research implementation approach | gsd-research-phase |
| Offload planning to cloud | gsd-ultraplan-phase |
| Cross-AI plan review loop | gsd-plan-review-convergence |

Invoke the matched skill directly using the Skill tool.
