---
id: scene-structure
title: Scene Structure
description: >
  Defines the scene grammar for a playable case, including scene roles, entry
  conditions, outputs, and how scenes connect to progression.
tags:
  - scenes
  - pacing
  - authoring
---

# Scene Structure

A scene is the smallest authored investigation unit that can change what the
player knows, believes, or can do.

## Scene Roles

- `opening`: introduces the case frame and first leads.
- `search`: focuses on environment interaction and clue recovery.
- `interview`: advances testimony, contradictions, or trust.
- `analysis`: lets the player compare clues, decode documents, or test theories.
- `confrontation`: escalates tension with direct pressure on a suspect or ally.
- `reveal`: resolves one layer of misunderstanding and redirects the case.

## Scene Anatomy

Each scene should declare:

- entry conditions
- location or abstract stage
- player actions available
- mandatory outputs
- optional outputs
- lead effects
- reveal effects
- exit states

## Scene Chains

Good case flow alternates information modes. For example:

1. Opening scene establishes the body, frame, and first contradiction.
2. Search scenes widen the clue network.
3. Interview scenes personalize the contradictions.
4. Analysis scenes synthesize patterns.
5. Confrontation or reveal scenes collapse false assumptions.

## Validation Questions

- Does this scene add new information, or only restate known facts?
- If skipped or delayed, can the case still remain fair?
- Does the scene unlock at least one meaningful downstream action?
