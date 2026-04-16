---
id: methods
title: Method Families
description: >
  Lists families of physical causes of death along with narrative functions,
  complexity scores, evidence behaviour, and setting affinities.  Methods
  describe what kills the victim; delivery vectors (see `04-delivery-vectors.md`)
  describe how that mechanism reaches the victim.
tags:
  - methods
  - cause-of-death
  - complexity
---

# Method Families

Method families categorise the physical cause of death.  When selecting a
method, consider how it serves the story: does it allow misdirection,
requires special knowledge, implicate certain suspects, or create an
impossibility?  Each family below includes notes on narrative functions,
evidence behaviour, and typical setting affinities.

## Core Attributes

For each method, track the following attributes:

- **Concealment** – How easy it is to disguise the cause of death.
- **Knowledge required** – Specific expertise needed to execute the method.
- **Collateral implication** – How many bystanders or systems are affected.
- **Controllability** – Whether the culprit can abort or adjust the method.
- **Evidence persistence** – How long traces remain detectable.
- **Setting affinity** – Which settings naturally support this method.
- **Narrative functions** – What gameplay effects the method enables (locked‑room,
  delayed discovery, false accident, identity confusion, etc.).

## Families

1. **Sharp Force** – Blades, spikes, glass shards.  Obvious trauma; high
   evidence persistence (blood spatter) but can be disguised as self‑harm if
   staged carefully.  Favours close‑contact suspects.
2. **Blunt Force** – Hammers, bats, falls.  Can be passed off as an accident
   (trip, structural failure).  Evidence includes contusions, fractures, and
   trace fibres.
3. **Poison (Ingested)** – Toxic substances introduced via food, drink, or
   medication.  Concealable; requires knowledge of dose and onset.  Delayed
   onset enables alibi misdirection.  Evidence in blood/organ analysis.
4. **Poison (Contact)** – Toxins absorbed through skin or mucous membranes.
   Delivery via gloves, clothing, instruments, paper, or cosmetics.  Leaves
   minimal outward signs; requires knowledge of compound stability.
5. **Poison (Inhaled)** – Gases, aerosols, powders delivered via vents,
   incense, smoke, or spray.  Can affect multiple people, raising stakes.
6. **Poison (Injected)** – Syringes, rigged medical devices, insect stings.
   Requires proximity or intermediary (nurse, pet).  Needle marks may be
   mistaken for medical treatment.
7. **Mechanical Sabotage** – Tampering with machinery, vehicles, elevators,
   life support, stage props.  Evidence includes tool marks, missing parts,
   unusual wear.  Enables remote killing and “accidental” appearances.
8. **Structural Failure** – Weakening stairs, railings, bridges, balconies,
   platforms.  Often staged as a simple accident.  Requires access and
   knowledge of structural integrity.  Evidence in broken fasteners and
   recent tool use.
9. **Medical Tampering** – Altering medications, device settings, dosages,
   treatment schedules.  Favours settings with hospitals, labs, or therapy
   equipment.  Evidence in logs, prescription labels, and device memory.
10. **Allergen Trigger** – Deliberate exposure to known severe allergens
    (food, latex, insect venom).  Plausible accident; requires knowledge of
    victim’s allergy.  Evidence may include EpiPen absence or tampering.
11. **Cumulative Exposure** – Repeated small doses of toxin or stressor that
    accumulate to fatal levels.  Difficult to detect; implicates someone with
    long‑term access.  Evidence emerges only through pattern recognition.
12. **Delayed Chemical Effect** – Chemicals that metabolise into fatal
    compounds after a delay.  Creates locked‑room mysteries or impossible
    timelines.  Requires expertise.
13. **Perishable Weapon** – Ice bullets, sharpened icicles, food items, or
    biological agents that dissipate after use.  Eliminates murder weapon.
14. **Weaponised Routine** – Tampering with something the victim uses
    habitually (staircase, exercise equipment, instrument, power tool).
    Implies knowledge of routine and victim trust.
15. **Innocent Intermediary** – Convincing a third party to deliver the fatal
    agent without knowing, e.g. a waiter serves poisoned drink, a nurse
    administers an overdose.  Blame may shift to intermediary until the truth
    emerges.
16. **Information as Weapon** – Providing false instructions that cause
    the victim to undertake fatal actions (e.g. telling them to
    turn off ventilation, miswiring an electrical device).  Requires trust.
17. **Psychological Coercion** – Manipulating the victim into suicide or
    dangerous behaviour through blackmail, gaslighting, or cult control.
    Evidence may be ambiguous; motive becomes key.
18. **Social Isolation Accident** – Stranding the victim somewhere help cannot
    reach (sealed vault, remote cabin) and engineering a failure (fire,
    oxygen deprivation).  Method requires opportunity and risk management.
19. **Biological Vector** – Using animals (trained dogs, venomous creatures,
    infected mosquitoes), plants, or lab organisms.  Evidence may include
    bites, stings, spores, or unusual fauna.  Demands expertise.
20. **Fire/Smoke Manipulation** – Arson, smouldering materials, smoke bombs
    causing asphyxiation.  Often staged as electrical fault or candle mishap.
21. **Electrical Manipulation** – Exposed wires, overloaded circuits,
    water/electricity combinations.  Evidence: arc marks, tripped breakers,
    burn patterns.
22. **Pressure/Decompression** – Injuries from rapid pressure changes (diving
    accidents, altitude chambers, gas cylinders).  Requires specialised
    equipment and expertise.  Ideal for underwater labs or space stations.
23. **Disguise of Time of Death** – Methods that alter body temperature or
    decomposition to mislead investigators about when death occurred.  May
    involve refrigeration, heating, or chemical preservation.
24. **Postmortem Staging** – Killing the victim earlier and moving or
    staging the body later to create false time/location context.  Covers
    situations where the “crime scene” is manufactured.
25. **Identity‑Based Method** – Leveraging mistaken identity: the victim is
    killed because the culprit believes they are someone else, or the method is
    intended for a different target but misfires.  Great for body double or
    impersonation cases.
26. **Environmental Deprivation** – Exposing the victim to extreme cold,
    heat, oxygen deprivation, pressure, or altitude without direct assault.
    Evidence includes frostbite, burns, hypoxia markers.

These families are not exhaustive; designers may create new ones as long as
they define all core attributes and update taxonomy files in
`resources/taxonomy/methods.yaml`.  When combining method families with
delivery vectors, be mindful of synergy—certain combinations create unique
story beats (e.g. *psychological coercion* via *anonymous message* turns a
whodunit into a moral dilemma).