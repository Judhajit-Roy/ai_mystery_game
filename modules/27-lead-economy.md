---
id: lead-economy
title: Lead Economy
description: >
  Defines how leads are created, sustained, refreshed, and recovered so the
  player rarely stalls and progression remains readable.
tags:
  - progression
  - pacing
  - gameplay
---

# Lead Economy

Lead economy governs how the investigation keeps moving. A lead is any prompt,
contradiction, location, topic, or object that opens a new line of inquiry.

## Core Principles

- Every major scene should produce, refine, or close at least one lead.
- Critical path progress must never depend on a single brittle clue.
- Backup leads should feel earned, not like emergency hints dropped from above.

## Lead States

- `active`: immediately actionable by the player.
- `latent`: discovered but not actionable until a prerequisite is met.
- `dormant`: stalled temporarily because the player lacks access or context.
- `resolved`: completed and no longer driving progress.
- `expired`: intentionally closed because the reveal state made it obsolete.

## Design Rules

1. Each required conclusion should be supported by leads from at least two
   different sources such as rooms, witnesses, or documents.
2. Red herrings may consume time, but they must eventually feed back into the
   main network by clearing an innocent suspect or collapsing a false theory.
3. Midcase disruptions should refresh the lead graph rather than replacing it.

## Failure Patterns

- Too many latent leads at once creates analysis paralysis.
- Too few active leads creates stall risk.
- A reveal that silently invalidates multiple leads without replacement creates
  dead air.

## Required Support Files

- `resources/templates/lead_ledger_template.yaml`
- `resources/templates/progression_index_template.md`
- `modules/31-reveal-continuity.md`
