# Information Index and Overview

This document serves as the story bible and index for the modular murder
mystery generation system. It outlines the high-level schema for a case,
describes the generation pipeline, and summarizes the purpose of each module in
the `modules/` directory.

The repository now has three layers:

- A design layer in `modules/`
- An authoring layer in `skills/`
- A procedural control layer in `resources/contracts/` and
  `resources/schemas/`

Use this file as the starting point when developing or extending the generator.

## Case Schema

Every case is represented internally as a YAML structure known as the case
bible. The schema has four logical layers:

1. Ground Truth: immutable facts such as victim identity, culprit identity,
   motive, method family, delivery vector, false appearance, time of death, and
   the seed signature.
2. Action Timeline: a sequence of preparation, movement, opportunity, alibi,
   and disruption events.
3. Epistemic Model: what facts are discoverable, by what means, and through
   which clue categories.
4. Presentation: how information is surfaced to the player through openings,
   scenes, interrogations, reveals, and resolution.

## Generation Pipeline

The generation process follows a fixed order to ensure logical coherence and
replay variety. A detailed explanation is provided in
`docs/GENERATION_PIPELINE.md`, while the machine-facing contract lives in
`docs/PROCEDURAL_GENERATION_SPEC.md`.

At a high level:

1. Initialize a workspace, manifest, and constraint bundle.
2. Generate truth first: victim, culprit, motive, method, and opportunity.
3. Build world topology: settings, rooms, and access graph.
4. Build evidence and progression: clue graph, lead ledger, reveal ledger,
   suspicion ledger.
5. Draft interviews, scenes, and accusation flow.
6. Validate, record the seed signature, and finalize the manifest.

## Module Descriptions

Below is a summary of the files in `modules/`.

| File | Purpose |
| --- | --- |
| **01-case-bible.md** | Defines the ground truth schema, seed signature format, and overall case specification. |
| **02-validation.md** | Lists validation checks for solvability, fairness, and diversity. |
| **03-methods.md** | Expands the method library into narrative and forensic method families. |
| **04-delivery-vectors.md** | Catalogues how fatal mechanisms reach the victim. |
| **05-false-appearance.md** | Describes misleading death appearances and camouflage patterns. |
| **06-forensic-signatures.md** | Details evidence persistence, body state, and diagnostic signs. |
| **07-opportunity-alibis.md** | Defines opportunity windows, access logic, and alibi structures. |
| **08-motives.md** | Provides a taxonomy of surface and deep motives tied to emotional drivers. |
| **09-victim-architecture.md** | Defines victim archetypes, secrets, and trigger actions. |
| **10-suspect-functions.md** | Assigns structural case functions to suspects. |
| **11-character-archetypes.md** | Describes personality templates and stress postures. |
| **12-relationship-web.md** | Builds relationship graphs and pressure networks. |
| **13-detective-player-frame.md** | Describes possible player roles and their effects. |
| **14-npc-psychology.md** | Integrates personality, bias, stress, and deception logic into NPCs. |
| **15-npc-dialogue-contracts.md** | Specifies topic-level truth, partial, deceptive, and refusal states. |
| **16-mystery-types.md** | Defines high-level mystery structures. |
| **17-story-archetypes.md** | Defines story frames that shape tone and obligations. |
| **18-openings.md** | Catalogues different case openings. |
| **19-midcase-disruptions.md** | Defines pressure events and structural twists. |
| **20-resolution-types.md** | Defines accusation and ending formats. |
| **21-settings.md** | Presents a taxonomy of settings and room graph implications. |
| **22-items-props.md** | Lists environment-native objects and interactions. |
| **23-clue-design.md** | Formalizes clue classes, independence, and redundancy. |
| **24-red-herrings.md** | Defines fair misdirection patterns. |
| **25-puzzles-codes.md** | Describes optional puzzle and code layers. |
| **26-procedural-diversity.md** | Defines anti-repetition logic and cultural authenticity rules. |
| **27-lead-economy.md** | Defines active, latent, dormant, and recovery lead flow. |
| **28-scene-structure.md** | Defines the grammar of playable investigation scenes. |
| **29-room-encounter-design.md** | Defines rooms as exploration and clue spaces. |
| **30-interrogation-architecture.md** | Extends dialogue contracts into topic trees and confrontation routes. |
| **31-reveal-continuity.md** | Tracks reveal state, downstream unlocks, and anti-spoiler continuity. |

## Additional Resources

The `resources/` folder contains machine-readable and human-readable assets:

- `taxonomy/`: canonical lists such as methods, settings, motives, and story
  archetypes
- `templates/`: dossier, room, scene, interrogation, ledger, manifest, and
  index templates
- `contracts/`: generation order and validation gate definitions
- `schemas/`: JSON schemas for generated artifacts
- `checklists/`: manual or automated QA support

## Example Workspace

The `examples/` directory includes:

- `seed_signature_example.yaml` for anti-repetition reference
- `sample_case_workspace/` for a worked example of the new file-backed
  authoring flow
