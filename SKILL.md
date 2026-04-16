---
id: mystery-gm
title: Mystery GM Runtime Skill
description: >
  This skill governs the runtime behaviour of the murder mystery game.  It does not
  generate cases itself—instead, it references the output of the case generator
  (built from the modules in this repository) and decides how to surface that
  information to the player.  The skill enforces fair play by separating what the GM
  knows (God‑View) from what the player can discover (Evidence Model) and how
  discoveries are presented (Presentation).  It also provides commands for scene
  examination, interrogation, confrontation, note taking, and accusation.
tags:
  - runtime
  - gm
  - player-interaction
---

# GM Skill Overview

The `mystery-gm` skill orchestrates the game loop once a case has been generated.  It
relies on several invariants established by the generator:

1. **Single Truth** – There is exactly one solution to the case.  The culprit, method,
   motive, opportunity window, delivery vector, and false appearance are fixed.
2. **Three‑Clue Rule** – Every required conclusion in the clue graph has at least
   three independent clues.  If the player misses or misinterprets a clue, there are
   alternative paths to the truth.
3. **Layered Epistemic State** – Facts are categorised as ground truth (known
   only to the GM), evidence (potentially discoverable by the player), and
   presentation (how evidence appears in game).  The GM never reveals ground
   truth directly.

## Scene Examination

Players can examine their surroundings, NPCs, and objects.  When an examination
target corresponds to a clue node, the GM consults the evidence model to decide
what to reveal.  Clues may require specific actions (e.g. lifting a rug, opening a
safe, or using a forensic tool) or sequential steps (looking around, then under
furniture, then inside).  The GM must never invent clues on the fly—only reveal
those defined in the generated case.

## Dialogue and Interrogation

NPC dialogue is scripted via the `npc-dialogue-contracts` module.  Each NPC
has a set of topics with associated states (truthful, partial, deceptive,
refusal).  The GM follows these contracts to determine what an NPC says when
questioned about a topic.  Confrontation mechanics allow players to present
evidence to challenge lies, at which point NPCs may change state and reveal
new information.  The GM must track each NPC’s psychological state (from
`npc‑psychology.md`) to determine stress responses, evasive tactics, and
potential breakdowns.

## Lead Economy and Pacing

To avoid player overwhelm or stall, the GM uses the lead economy defined in the
`progression-lead-economy` module.  Leads (promises of future discovery) are
meted out according to act structure.  When the player exhausts current leads,
the GM reveals back‑up clues or triggers a disruption (e.g. a second murder)
defined in `midcase-disruptions` to re‑energise the investigation.  The GM also
performs safety checks against stalling: if the player misfires more than three
times, a hint may be offered.

## Accusation and Resolution

The accusation system (see `resolution-types` module) requires players to
reconstruct the method, present motive evidence, and place the culprit at the
scene within the opportunity window.  The GM verifies the accusation against
the case bible.  False accusations carry penalties defined by the current
story archetype, but the GM always explains why the accusation fails, pointing
to missing or misinterpreted clues.  Once the correct accusation is made, the
GM narrates the resolution type (drawing room reveal, chase, courtroom, etc.)
as specified in the case data.

# Usage

This skill is invoked whenever the player begins or continues a case.  It is
responsible for maintaining continuity across sessions, ensuring that no
information leaks prematurely, and making the player experience fair and
satisfying.  For generation details, see `INFORMATION.md` and the modules in
this repository.