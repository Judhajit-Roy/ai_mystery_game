---
title: Case Revision
description: Repair fairness, pacing, clue balance, and continuity problems in
  an existing case workspace.
---

# Case Revision

Use this skill after draft generation or after playtesting. The goal is to fix
structural issues without destabilizing the whole case.

## Inputs

- The case workspace
- `resources/contracts/validation_gates.yaml`
- `resources/checklists/validation_checklist.md`
- Any playtest notes or bug reports

## Process

1. Identify the failing gate: fairness, repetition, pacing, reveal leakage,
   interrogation weakness, or room usability.
2. Find the smallest set of files that can fix the issue.
3. Update the case manifest and generation log with the revision scope.
4. Re-run the affected validation gates, then re-check any downstream files
   touched by the fix.

## Outputs

- A revised case with updated ledgers, manifests, and affected files.
- A short note describing what changed and which gates now pass.

## Guardrails

- Prefer local fixes over full regeneration unless truth-level coherence is
  broken.
- Do not patch presentation files while leaving the ground truth inconsistent.
- When changing a clue or reveal, review room, scene, and interrogation files
  together.
