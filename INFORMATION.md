# Information Index and Overview

This document serves as the *story bible* and index for the modular murder
mystery generation system.  It outlines the high‑level schema for a case,
describes the generation pipeline, and summarises the purpose of each module in
the `modules/` directory.  Use this file as the starting point when
developing or extending the generator.

## Case Schema

Every case is represented internally as a YAML structure known as the **case
bible**.  The schema has four logical layers:

1. **Ground Truth** – Immutable facts: victim identity, culprit identity, motive
   (surface and deep), method family, delivery vector, false appearance, time of
   death, body state, perpetrator knowledge, and any co‑conspirators.  This layer
   also encodes the `seed_signature`, a fingerprint used to prevent repetition across
   runs.  See the `01-case-bible.md` module and the template in
   `resources/templates/case_bible_template.yaml`.
2. **Action Timeline** – A sequence of actions leading up to the murder and
   immediately after.  It includes victim activities, culprit preparation,
   opportunity windows, alibi construction, and mid‑case disruptions.  The
   `opportunity-alibis` and `midcase-disruptions` modules define the vocabulary used
   here.
3. **Epistemic Model** – Describes which facts are discoverable, by what means,
   and through which types of clues (physical, testimonial, forensic,
   circumstantial, documentary, code/puzzle).  This layer references the
   `clue-design` and `npc-dialogue-contracts` modules.
4. **Presentation** – Determines how and when information is surfaced in game:
   opening scene, investigation pacing, mid‑case twists, resolution type, and
   consequences of false accusations.  Modules such as `openings`,
   `story-archetypes`, `midcase-disruptions`, and `resolution-types` feed into
   this layer.

## Generation Pipeline

The generation process follows a fixed order to ensure logical coherence and
replay variety.  A detailed step‑by‑step description is provided in
`docs/GENERATION_PIPELINE.md`.  At a high level:

1. **Select setting** from `21-settings.md` and instantiate a room graph.
2. **Generate victim** using `09-victim-architecture.md` (including public mask,
   private pressures, secrets, and recent disruptive actions).
3. **Choose story archetype and opening** from `17-story-archetypes.md` and
   `18-openings.md` to frame the narrative tone and entry point.
4. **Assign mystery type** from `16-mystery-types.md` to determine whether the
   player solves a whodunit, howdunit, whydunit, impossible crime, identity swap,
   or inverted case.
5. **Select motive** using the taxonomy in `08-motives.md` and enhance it with
   psychological drivers from `14-npc-psychology.md`.
6. **Pick method family and delivery vector** from `03-methods.md` and
   `04-delivery-vectors.md`, verifying compatibility with the setting.
7. **Establish false appearance** via `05-false-appearance.md` and define the
   forensic signature in `06-forensic-signatures.md`.
8. **Create the action timeline and alibis** using `07-opportunity-alibis.md`.
9. **Select suspects and assign functions** using
   `10-suspect-functions.md`, `11-character-archetypes.md`, and
   `14-npc-psychology.md`.  Define relationships with the victim via
   `12-relationship-web.md`.
10. **Define NPC dialogue contracts** in `15-npc-dialogue-contracts.md`, mapping
   each topic to truth/lie/refusal states.
11. **Populate clue graph** via `23-clue-design.md` and `24-red-herrings.md`,
   ensuring three independent clues support each required conclusion.
12. **Add puzzles, codes, and environmental obstacles** with
   `25-puzzles-codes.md` to vary discovery mechanics.
13. **Specify mid‑case disruptions** using `19-midcase-disruptions.md` to
   maintain pacing and apply pressure.
14. **Select a resolution type** from `20-resolution-types.md` and ensure that
   accusation rules align with the chosen mystery type and story archetype.
15. **Validate** the entire case using `02-validation.md`.  If any check fails,
   regenerate or adjust until all constraints are satisfied.
16. **Emit seed signature** and case bible.  Store signature for anti‑repetition
   checks via `26-procedural-diversity.md`.

## Module Descriptions

Below is a summary of the files in `modules/`.  Each module is self‑contained and
includes YAML frontmatter for discovery along with detailed instructions and
taxonomies.  See `docs/DIRECTORY_STRUCTURE.md` for a visual overview.

| File | Purpose |
| --- | --- |
| **01-case-bible.md** | Defines the ground truth schema, seed signature format, and overall case specification. |
| **02-validation.md** | Lists validation checks (unique solution, physical feasibility, three‑clue redundancy, fairness, diversity) and explains how to apply them. |
| **03-methods.md** | Expands the method library into 30+ families, each scored on concealment, knowledge required, collateral implication, controllability, evidence persistence, and setting affinity. |
| **04-delivery-vectors.md** | Catalogues ways the fatal mechanism reaches the victim (ingested, contact, inhaled, injected, triggered by action, environmental, timed, disguised, infrastructure, biological). |
| **05-false-appearance.md** | Describes categories of misleading appearances (natural death, accident, suicide, self‑defence, wrong time/place, identity confusion) and defines tags to link them with methods and motive patterns. |
| **06-forensic-signatures.md** | Details body states, trace evidence, time‑of‑death markers, and decay behaviours associated with each method and delivery vector. |
| **07-opportunity-alibis.md** | Defines opportunity windows, alibi types (solid, partial, dependent, false), movement validation, hidden routes, remote triggers, and temporal misdirection. |
| **08-motives.md** | Provides a taxonomy of surface and deep motives (profit, passion, power, protection, revenge, peer pressure, fear, ideology, mental instability, mistake), links each to emotional drivers (greed, jealousy, ambition, shame, envy, guilt), and explains how motives shape clue trails and suspect behaviour. |
| **09-victim-architecture.md** | Defines victim archetypes (gatekeeper, fraud architect, beloved mask, future disruptor, abuser with protectors, confessor, impostor, collector, witness, mentor, rival‑maker, escapee, patient, artist, researcher) and lists recent actions that might trigger murder. |
| **10-suspect-functions.md** | Assigns case functions (obvious beneficiary, emotional suspect, means suspect, opportunity suspect, liar with innocent secret, protector, false witness, unwitting accomplice, planted‑evidence target, knowledge holder, social connector, institutional blocker, comic relief) along with required clues and behaviour patterns. |
| **11-character-archetypes.md** | Describes personality templates (hero, antihero, manipulator, caregiver, rebel, scapegoat, mastermind, innocent, opportunist) and stress postures (fight, flight, freeze, fawn) to inform dialogue and actions. |
| **12-relationship-web.md** | Explains how to build a relationship graph connecting the victim and suspects via debts, secrets, love triangles, grudges, loyalty, dependency, rivalry, and obligation.  Includes patterns for triangular tensions and cascading secrets. |
| **13-detective-player-frame.md** | Describes possible player roles (consultant, reporter, law enforcement, family member, rival, implicated suspect) and how these frames affect access, NPC attitudes, and victory conditions. |
| **14-npc-psychology.md** | Integrates research on NPC psychology: personality traits (Big Five), attachment styles, cognitive biases, emotional triggers (anger, fear, envy, shame, guilt), stress responses, defence mechanisms, and deception tactics.  It explains how to apply these traits when crafting suspects and how they influence dialogue, alibi construction, and break‑downs. |
| **15-npc-dialogue-contracts.md** | Specifies the dialogue contract format: topics, states (truthful, partial, deceptive, refusal), triggers for state changes, stress thresholds, and ties to the psychological profile of each NPC. |
| **16-mystery-types.md** | Defines high‑level mystery types (whodunit, howdunit, whydunit, impossible crime, identity swap, inverted, frame‑up) and outlines structural obligations for each. |
| **17-story-archetypes.md** | Lists scenario frames (noir, gothic, legal, academic, cozy, conspiracy, techno‑thriller, performance, expedition, familial, institutional, body double) and describes how they affect opening style, suspect roles, clue topology, dialogue posture, and resolution. |
| **18-openings.md** | Catalogues entry points (officer briefing, meet victim alive, social arrival, hired by NPC, witness partial event, discover body while exploring, missing person, cold case reopened, player implicated, locked‑in disaster, anonymous message, false emergency) and describes pacing effects. |
| **19-midcase-disruptions.md** | Includes second murder, attempted murder, missing witness, witness changes testimony, false confession, evidence theft, evidence contamination, blackout, storm, body misidentification, time of death revision, alibi collapse, new document, suspect flees, access loss, NPC accusations, client lies, identity reveals, and impossible method reveals. |
| **20-resolution-types.md** | Explores resolution formats (drawing room reveal, trap, chase, courtroom, reconstruction, confession with proof) and defines rules for successful accusation and consequences for failure. |
| **21-settings.md** | Presents a taxonomy of locations (institutional, industrial, residential, cultural, remote, mobile, natural) and their subcategories.  Each setting includes room graphs, native hazards, cultural authenticity notes, and method compatibility tags. |
| **22-items-props.md** | Lists environment‑native objects (tools, instruments, containers, documents, artwork, food, devices) along with interaction affordances, potential clues, and evidence persistence. |
| **23-clue-design.md** | Formalises clue types, clue functions, and clue graph construction.  It emphasises independence between clues, three‑clue redundancy, and explicit mapping between required conclusions and supporting evidence. |
| **24-red-herrings.md** | Provides templates for misdirection: false motives, misread alibis, planted evidence, confirmation bias clues, loyalty shields, and coincidences.  Specifies how to maintain fairness by eventually exposing the misdirection. |
| **25-puzzles-codes.md** | Describes environmental puzzles, ciphers, locks, riddles, and mechanical obstacles.  Includes guidelines on integrating puzzles with clue discovery so they never block critical path progress. |
| **26-procedural-diversity.md** | Defines the seed signature structure, diversity quotas, batch repetition limits, and cultural authenticity rules.  Includes pseudocode for cross‑case repetition checks and fallback strategies.

## Additional Resources

The `resources/` folder contains machine‑readable and human‑readable assets:

- **taxonomy/**: canonical lists (`methods.yaml`, `settings.yaml`, `story_archetypes.yaml`, `motives.yaml`) used by the generator.
- **templates/**: YAML templates (`case_bible_template.yaml`, `case_output_template.yaml`, `clue_graph_template.yaml`) illustrating the internal data structures.
- **checklists/**: A detailed validation checklist for manual or automated QA.

The `examples/` directory includes a `seed_signature_example.yaml` to illustrate how the system encodes anti‑repetition information.