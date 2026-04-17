---
title: Room Design
description: Design rooms as searchable investigation spaces with affordances,
  blockers, clue placements, and revisit value.
---

# Room Design

Use this skill when creating or revising a room file. Rooms should support the
game loop directly instead of acting as pure atmosphere.

## Inputs

- `modules/21-settings.md`
- `modules/29-room-encounter-design.md`
- `resources/templates/location_room_template.md`
- `resources/templates/room_graph_template.yaml`

## Process

1. Define the room's role in the location network and its access constraints.
2. List interactable props, hidden surfaces, sight lines, and noise or lighting
   conditions.
3. Place clues, red herrings, and optional discoveries in ways that reward
   careful play without requiring pixel hunting.
4. Record what changes after the room is revisited or after a disruption.
5. Update room adjacency and access rules in the room graph if the room changes.

## Outputs

- A structured room file.
- Corresponding updates to the room graph and location index.

## Guardrails

- A room should reveal something new, redirect the player, or reinforce an
  existing conclusion.
- Do not hide mandatory progress behind a single obscure interaction.
- Respect setting authenticity and prop logic from the existing modules.
