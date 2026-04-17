---
title: Interrogation Design
description: Build suspect interview sheets with topics, lie states, evidence
  gates, escalation paths, and breakthrough conditions.
---

# Interrogation Design

Use this skill when turning dialogue contracts into a playable interview flow.

## Inputs

- `modules/15-npc-dialogue-contracts.md`
- `modules/30-interrogation-architecture.md`
- `resources/templates/interrogation_sheet_template.md`
- The suspect dossier and progression ledgers for the current case

## Process

1. Define the suspect's visible stance at first contact.
2. Break questioning into topics such as victim, alibi, relationship, method,
   pressure point, and contradiction.
3. For each topic, specify what the suspect says while truthful, evasive,
   deceptive, or cornered.
4. Add evidence-triggered state changes and escalation routes.
5. Record what the interrogation can unlock in the reveal and lead ledgers.

## Outputs

- A structured interrogation sheet for one suspect or witness.
- Updated interrogation index and progression ledgers.

## Guardrails

- Interrogation responses must follow the suspect's knowledge state.
- Evidence confrontations should change access to truth, not rewrite truth.
- A suspect can be emotionally volatile without becoming mechanically random.
