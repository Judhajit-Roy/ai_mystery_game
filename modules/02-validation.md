---
id: validation
title: Case Validation
description: >
  Outlines the mandatory checks that every generated case must pass before it
  can be played.  Validation ensures solvability, fairness, physical
  plausibility, psychological plausibility, and diversity across cases.
tags:
  - validation
  - constraints
  - quality
---

# Case Validation

The validator acts as a gatekeeper between the generator and the runtime GM.
Cases that fail any check must be fixed or regenerated.  This module lists
essential validation categories and provides guidance on how to test them.

## 1. Unique Solution

There must be exactly one consistent interpretation of the facts that fits all
clues.  Ensure there is no alternative culprit, method, or motive that the
player could reasonably infer using available evidence.  Check:

- **Alibi coherence** – All suspects except the culprit must have at least one
  alibi component (solid, partial, dependent) explaining why they could not
  commit the murder.  Alibis may be false but must be falsifiable.
- **Timeline consistency** – The action timeline should not allow another
  suspect to have the opportunity, knowledge, and means to commit the crime.
- **Clue mapping** – Each required conclusion should point uniquely to the
  culprit when clues are synthesised.  Conflicting signals should be resolved
  through additional evidence or dialogue.

## 2. Physical and Logical Feasibility

Ensure the method and delivery are plausible within the setting and time
constraints.  The following must be verified:

- **Method‐setting compatibility** – Use tags from `03-methods.md` and
  `21-settings.md` to ensure the chosen method can physically occur in the
  location.  For example, a decompression event requires a pressurised
  environment.
- **Delivery logistics** – The delivery vector must be accessible to the culprit.
  If the vector relies on environmental systems (air vents, water supply), the
  culprit must have knowledge or assistance to manipulate them.
- **False appearance integrity** – The chosen false appearance must be
  maintainable until evidence emerges.  For instance, staging a suicide
  requires leaving plausible evidence of self‑harm.
- **Forensic signature alignment** – Time of death, body state, and trace
  evidence must match the method/delivery combination.  A mismatch (e.g.
  strangulation signs on a poisoned body) is acceptable only if explained by
  misdirection.

## 3. Psychological Plausibility

Characters must behave in ways consistent with their profiles:

- **Motive justification** – The culprit’s deep motive must be supported by
  their psychological drivers (anger, fear, envy, shame, guilt, greed,
  jealousy, ambition, peer pressure, ideology, mental instability, accident).
- **Surface/deep motive tension** – If surface and deep motives differ,
  ensure that both are plausible for the character’s archetype and
  relationships.
- **Dialogue consistency** – NPC responses must reflect their personalities and
  stress responses from `14-npc-psychology.md`.  Liars should show telltale
  evasive patterns; anxious characters might deflect or over‑explain.
- **Relationship consistency** – Interactions between suspects must align with
  their relationship graph (e.g. a loyal friend does not casually throw
  another suspect under the bus without extreme pressure).

## 4. Evidence and Clue Fairness

Players must have a fair chance to uncover the truth:

- **Three‑clue redundancy** – For every required conclusion, there must be at
  least three independent clues from different categories (physical, testimonial,
  circumstantial, forensic, document, encoded puzzle).  Independence means
  that no single action reveals multiple clues in the same category.
- **Reachability** – All clues must be reachable without pixel hunting or
  arbitrary trial and error.  If a clue is hidden behind a puzzle, that
  puzzle must have a logical connection to the investigation.
- **Misdirection fairness** – Red herrings may mislead temporarily but
  must have an explicit reveal or contradiction so that diligent players are
  rewarded for re‑examining evidence.
- **Pacing** – Clues should be distributed so players always have at least one
  actionable lead.  Avoid bottlenecks where progress depends on a single
  revelation.

## 5. Diversity and Anti‑Repetition

To ensure variety across sessions, apply these rules (see
`26-procedural-diversity.md` for details):

- **Category limits** – Over a batch of `n` cases, no more than a fixed
  proportion may share the same setting category, method family, motive
  family, story archetype, opening type, victim archetype, culprit function,
  or disruption type.  The exact quota may be tuned per project.
- **Seed signature uniqueness** – If a new case’s seed signature matches
  any recent signature on more than `k` fields, resample until sufficiently
  distinct.  Encourage exploration of underutilised combinations.
- **Cultural authenticity** – When setting the case in a specific cultural
  context, ensure names, professions, and customs are appropriate and not
  tokenistic.  Use `21-settings.md` guidelines and consult sensitivity
  experts if needed.

## 6. Template Conformance

The final case bible must conform to the template in
`resources/templates/case_bible_template.yaml`.  All required fields must be
present; optional fields may be omitted only if documented as such.  In
particular, never omit clue lists or action timeline entries simply because
they are “obvious.”  Explicitness is critical for downstream tooling.

## 7. Documentation

When a case passes validation, generate a QA bundle summarising how each
requirement is satisfied.  Attach the bundle to the case so that human
reviewers can verify decisions if necessary.

Fail early, fail often: if a case fails any check, prefer regenerating at an
earlier step rather than patching the final output.  Patching tends to
introduce inconsistencies and complicate reasoning about the seed signature.