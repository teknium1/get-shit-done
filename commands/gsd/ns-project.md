---
name: gsd:project
description: "project lifecycle | milestones audits gaps summary"
argument-hint: ""
allowed-tools:
  - Read
---

Route to the appropriate project/milestone skill based on the user's intent:

| User wants | Invoke |
|---|---|
| Start a new project | gsd-new-project |
| Create a new milestone | gsd-new-milestone |
| Complete the current milestone | gsd-complete-milestone |
| Audit a milestone for issues | gsd-audit-milestone |
| Identify gaps in milestone plan | gsd-plan-milestone-gaps |
| Summarize milestone status | gsd-milestone-summary |

Invoke the matched skill directly using the Skill tool.
