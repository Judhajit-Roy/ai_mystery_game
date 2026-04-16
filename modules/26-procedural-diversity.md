---
id: procedural-diversity
title: Procedural Diversity and Anti‑Repetition
description: >
  Defines rules and structures to ensure variety across generated cases and
  authenticity within each case.  Manages seed signatures, diversity quotas,
  and cultural considerations.
tags:
  - diversity
  - anti-repetition
  - procedural
---

# Procedural Diversity and Anti‑Repetition

Players value variety.  Repetitive cases reduce engagement and strain
suspension of disbelief.  This module outlines mechanisms to avoid repetition
of settings, methods, motives, and other elements across a batch of cases and
to ensure cultural authenticity.

## Seed Signature

Each case emits a **seed signature** summarising its key axes:

```yaml
seed_signature:
  setting_category: institutional
  setting_id: S‑12
  story_archetype: noir
  mystery_type: whodunit
  method_family: mechanical-sabotage
  delivery_vector: triggered-by-victim
  motive_family: power
  deep_motive_driver: envy
  false_appearance: accident
  opening_type: hired-by-npc
  victim_archetype: gatekeeper
  culprit_function: means-suspect
  midcase_disruptions: [second-murder, evidence-theft]
  resolution_type: trap
```

Store signatures for the last `n` cases (e.g. 20).  When generating a new
case, compare its signature with recent ones.  If more than a threshold (e.g.
5) axes match, resample.  Adjust threshold based on desired variety and
player tolerance for repetition.

## Diversity Quotas

To avoid monocultures, impose quotas per batch:

1. **Settings** – At least three distinct setting categories must appear in
   every five cases.  Avoid more than two cases in a row using the same
   category.
2. **Methods** – Across ten cases, use at least five different method
   families.  No single method family should exceed 25% of cases.
3. **Motives** – Use each surface motive category (profit, passion, power,
   protection, revenge, peer pressure, fear, ideology, instability,
   mistake) at least once per ten cases.  Deep motive drivers should rotate
   similarly.
4. **Story Archetypes** – Rotate through archetypes.  If a particular
   archetype (e.g. noir) appears, ensure the next three cases are different.
5. **Opening Types** – Prevent the same opening type from appearing more
   than twice in a row.  Use at least four distinct openings per ten cases.
6. **Casts** – Ensure cultural representation reflects setting.  If the
   setting is in Japan, include Japanese names and social dynamics.  Do not
   populate with default Western names.  Similarly, cast across genders,
   ages, and backgrounds when appropriate.

## Cultural Authenticity

1. **Names and Language** – Use names consistent with setting and culture.
   Research naming conventions and avoid stereotypes.  Dialogue should
   reflect appropriate idioms and register.
2. **Profession and Social Roles** – Characters’ jobs and social status
   should align with the setting’s culture and economy.  Avoid exoticising
   or marginalising roles.
3. **Customs and Practices** – If a method involves cultural rituals or
   food, ensure accuracy.  Consult cultural experts or primary sources.
4. **Avoid Tokenism** – Do not include characters of diverse backgrounds
   solely to satisfy quotas.  Integrate them meaningfully into the narrative.

## Pseudocode for Signature Check

```python
recent_signatures = load_recent_signatures(limit=20)
while True:
    candidate = generate_case()
    match_count = sum(1 for axis in axes
                      if candidate.signature[axis] in recent_signatures.values())
    if match_count <= threshold:
        break  # Accept candidate
    else:
        adjust_choice(candidate)  # Regenerate some axes
store_signature(candidate.signature)
```

Axes may be weighted; matching story archetype and method family might be
considered a stronger match than matching delivery vector.  Tune thresholds
and weights to balance diversity and coherence.

## Batch Planning

When generating multiple cases at once (for example, for a season of content),
plan the batch holistically.  Pre‑select distributions of settings,
motives, methods, and archetypes that meet quotas.  Then generate each
case within those constraints, adjusting on the fly if validation fails.

Procedural diversity ensures that players encounter fresh combinations of
themes, characters, and mechanisms.  Combined with culturally sensitive
casting, it prevents the game world from feeling repetitive or monolithic.