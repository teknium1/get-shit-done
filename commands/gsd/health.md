---
name: gsd:health
description: Diagnose planning directory health and optionally repair issues
argument-hint: "[--repair] [--context]"
allowed-tools:
  - Read
  - Bash
  - Write
  - AskUserQuestion
---
<objective>
Validate `.planning/` directory integrity and report actionable issues. Checks for missing files, invalid configurations, inconsistent state, and orphaned plans.
</objective>

<execution_context>
@~/.claude/get-shit-done/workflows/health.md
</execution_context>

<process>
Execute the health workflow from @~/.claude/get-shit-done/workflows/health.md end-to-end.
Parse --repair flag from arguments and pass to workflow.
Parse --context flag and run context utilization guard (see below).
</process>

## --context mode

Estimates session context utilization and warns if approaching the quality fracture point.

| Utilization | Status | Recommendation |
|---|---|---|
| < 60% | OK | No action needed |
| 60–70% | Warning | Consider /gsd-thread to continue in fresh context |
| > 70% | Critical | Reasoning quality may degrade — /gsd-thread strongly recommended |

Context fracture point: research shows reasoning quality measurably degrades above ~70% context utilization (140K tokens for claude-sonnet-4-6 with 200K context).
