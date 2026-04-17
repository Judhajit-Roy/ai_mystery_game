---
id: reveal-continuity
title: Reveal Continuity
description: >
  Tracks what has been revealed, what remains hidden, and how reveals reshape
  progression, suspicion, and scene eligibility.
tags:
  - reveals
  - continuity
  - pacing
---

# Reveal Continuity

Reveal continuity protects the case from two common failures: accidental
spoilers and muddled progression after a major discovery.

## Reveal Types

- `confirmation`: confirms a suspicion the player may already hold.
- `reversal`: collapses a false assumption.
- `recontextualization`: makes old evidence mean something new.
- `unlock`: grants access to a room, topic, or suspect state.
- `compression`: bundles several minor facts into a stable conclusion.

## Reveal Record

Every reveal should record:

- source file
- trigger condition
- facts exposed
- leads created
- leads closed
- suspicion effects
- blocked content that becomes available

## Continuity Rules

1. Once a reveal is logged, later files must assume the player could know it.
2. If a reveal can occur in multiple scenes, each path should produce compatible
   downstream state.
3. Red herring collapse should be explicit so the player feels the case tighten.

## Support Files

- `resources/templates/reveal_ledger_template.yaml`
- `resources/templates/suspicion_ledger_template.yaml`
- `resources/contracts/validation_gates.yaml`
