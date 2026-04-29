---
name: gsd:ideate
description: "exploration capture | explore sketch spike spec note todo"
argument-hint: ""
allowed-tools:
  - Read
---

Route to the appropriate exploration/capture skill based on the user's intent:

| User wants | Invoke |
|---|---|
| Explore an idea or opportunity | gsd-explore |
| Sketch out a rough design or plan | gsd-sketch |
| Time-boxed technical spike | gsd-spike |
| Write a spec for a phase | gsd-spec-phase |
| Capture a quick note | gsd-note |
| Add a todo item | gsd-add-todo |
| Add an item to the backlog | gsd-add-backlog |
| Plant a seed for a future idea | gsd-plant-seed |

Invoke the matched skill directly using the Skill tool.
