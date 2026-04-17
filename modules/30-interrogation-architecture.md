---
id: interrogation-architecture
title: Interrogation Architecture
description: >
  Expands dialogue contracts into topic trees, confrontation patterns, and
  evidence-gated interview structures for playable suspect questioning.
tags:
  - interrogation
  - dialogue
  - gameplay
---

# Interrogation Architecture

This module sits on top of `15-npc-dialogue-contracts.md`. Dialogue contracts
state what an NPC knows and how they may lie; interrogation architecture defines
how the player navigates that knowledge in play.

## Interview Layers

- `baseline`: what the suspect says with no pressure.
- `stress`: what changes when the player presses, repeats, or isolates a topic.
- `contradiction`: what shifts when the player presents conflicting evidence.
- `breakthrough`: what becomes available after the suspect loses a defensive
  posture or sees advantage in partial truth.

## Topic Tree Structure

Each interrogation sheet should define:

- topic id
- visible prompt
- hidden truth target
- baseline response state
- evidence triggers
- escalation cost or risk
- possible unlocks

## Confrontation Patterns

- expose timeline inconsistency
- expose access inconsistency
- expose emotional inconsistency
- pair suspect against another testimony
- present prop or forensic contradiction

## Fairness Rules

- A breakthrough should feel caused by player reasoning, not random mood.
- Important confessions should confirm or sharpen evidence rather than replace
  the need for evidence.
- Innocent suspects should still have defensiveness, shame, or secrets that make
  them imperfect witnesses.
