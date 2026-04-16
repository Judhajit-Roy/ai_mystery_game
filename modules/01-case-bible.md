---
id: case-bible
title: Case Bible Schema
description: >
  Defines the structure of the ground truth data for a mystery case.  The case
  bible stores immutable facts about the crime, the action timeline, the
  epistemic state, and presentation metadata.  It also encodes a seed
  signature to prevent repetition across runs.
tags:
  - schema
  - ground-truth
  - data
---

# Case Bible Schema

The case bible is the internal representation of a mystery.  It is never
exposed directly to players but drives all generation and runtime logic.  A
single YAML file contains four layers: **ground truth**, **action timeline**,
**epistemic model**, and **presentation**.

## 1. Ground Truth

This section records immutable facts:

- `victim`: unique identifier; references `victim-architecture` archetype
  and includes public persona, private pressures, secrets, and recent actions.
- `culprit`: unique identifier; references suspect functions, character
  archetypes, motives, and psychological profile.
- `surface_motive` / `deep_motive`: references categories defined in
  `motives` and emotional drivers from `npc-psychology`.  Surface motive is
  what the culprit appears to want; deep motive is their true desire.
- `method_family`: identifier from `methods` specifying the physical cause of death.
- `delivery_vector`: identifier from `delivery-vectors` showing how the method
  reaches the victim.
- `false_appearance`: identifier from `false-appearance` describing how the
  death initially looks.
- `forensic_signature`: tags from `forensic-signatures` describing body
  state, evidence persistence, and diagnostic markers.
- `opportunity_window`: time interval during which the fatal action occurs.
- `co_conspirators`: list of suspects who knowingly assist; may be empty.
- `seed_signature`: structured fingerprint capturing setting category,
  story archetype, mystery type, method family, motive family, opening type,
  victim archetype, culprit function, and disruption types.  Used for
  anti‑repetition.

## 2. Action Timeline

Chronological list of actions relevant to the case.  Each entry has:

- `time`: timestamp relative to case start.
- `actor`: victim, culprit, suspect, or environment (e.g., storm hits).
- `action`: narrative description tagged with categories (preparation,
  movement, conversation, tampering, false alibi, observation).
- `target`: optional reference to another actor or object.
- `notes`: additional details used for alibi validation and clue design.

The timeline should include every action needed to understand method delivery,
alibi construction, and misdirection.  Irrelevant background events can be
omitted to keep the timeline concise.

## 3. Epistemic Model

Describes which facts from the timeline are discoverable by the player and
through what means.  Fields include:

- `clue_nodes`: a list of required conclusions (e.g. “method was poison via
  contact,” “culprit had no alibi between 21:00–22:00,” “victim was planning
  to expose fraud”).
- For each `clue_node`, list at least three `clues`.  Each clue has:
  - `type`: physical, testimonial, circumstantial, forensic, document,
    encoded puzzle.
  - `location`: room or object where the clue can be found.
  - `access`: conditions to reveal (requires object interaction, puzzle
    solution, specific NPC confrontation, etc.).
  - `content`: summary of the information revealed (never include the full
    truth here; clues should be partial and require synthesis).
  - `false_leads`: optional list of misinterpretations linking to `red-herrings`.

Clue independence is critical: if one clue is missed or misread, others still
support the conclusion.

## 4. Presentation

Includes metadata controlling how the player experiences the case:

- `opening_type`: entry point identifier from `openings`.
- `story_archetype`: scenario frame from `story-archetypes`.
- `mystery_type`: structure from `mystery-types`.
- `resolution_type`: style from `resolution-types`.
- `disruptions`: list of disruptions from `midcase-disruptions` with
  triggers (act numbers or player actions).
- `lead_plan`: mapping from act (1, 2, 3) to planned leads, backup clues,
  and pacing parameters.  Generated from `progression-lead-economy` and
  `procedural-diversity` constraints.

## Template

See `resources/templates/case_bible_template.yaml` for a skeletal YAML
example.  Implementations should expand fields as needed but must preserve
the core structure above.  Additional custom fields can be added, but
validation in `02-validation.md` must still pass.