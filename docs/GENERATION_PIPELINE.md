# Generation Pipeline

This document provides a detailed guide to generating a complete murder mystery
case using the modules and resources in this repository. It is intended for
developers implementing the generator logic.

For the canonical machine-facing execution order, also read
`docs/PROCEDURAL_GENERATION_SPEC.md` and
`resources/contracts/generation_order.yaml`.

## 1. Initialize Seed

1. Draw or load the high-level parameters such as difficulty, case length,
   setting constraints, and excluded tags.
2. Track recent seed signatures from `26-procedural-diversity.md` to reduce
   structural repetition.
3. Record the input in `resources/templates/seed_input_template.yaml`.

## 2. Initialize Workspace

1. Create the case workspace using `skills/case-init/SKILL.md`.
2. Instantiate the case manifest and constraint bundle.
3. Lock non-negotiable constraints before truth generation begins.

## 3. Select Setting and Build Room Graph

1. Use `21-settings.md` to pick a setting and sub-location.
2. Build the room graph using `resources/templates/room_graph_template.yaml`.
3. Tag rooms with access, visibility, sound, and hazard data.

## 4. Create the Victim

1. Choose a victim archetype from `09-victim-architecture.md`.
2. Define public mask, private pressures, and recent disruptive actions.
3. Record the victim dossier using
   `resources/templates/victim_dossier_template.md`.

## 5. Frame Story and Mystery Type

1. Pick a story archetype from `17-story-archetypes.md`.
2. Pick a mystery type from `16-mystery-types.md`.
3. Choose an opening from `18-openings.md`.

## 6. Determine Motive, Method, and Opportunity

1. Select surface and deep motive from `08-motives.md`.
2. Select a method family and delivery vector from `03-methods.md` and
   `04-delivery-vectors.md`.
3. Define false appearance and forensic signature from `05-false-appearance.md`
   and `06-forensic-signatures.md`.
4. Build the action timeline and alibis using `07-opportunity-alibis.md`.

## 7. Populate Suspects and Relationships

1. Assign suspect functions from `10-suspect-functions.md`.
2. Add character archetypes and psychology from `11-character-archetypes.md`
   and `14-npc-psychology.md`.
3. Build the relationship web using `12-relationship-web.md`.
4. Record suspect dossiers using
   `resources/templates/suspect_dossier_template.md`.

## 8. Build Clue and Progression Network

1. Populate the clue graph using `23-clue-design.md`.
2. Add fair red herrings using `24-red-herrings.md`.
3. Build lead, reveal, and suspicion ledgers using:
   - `resources/templates/lead_ledger_template.yaml`
   - `resources/templates/reveal_ledger_template.yaml`
   - `resources/templates/suspicion_ledger_template.yaml`
4. Validate lead flow with `27-lead-economy.md`.

## 9. Design Rooms, Interrogations, and Scenes

1. Draft room files using `skills/room-design/SKILL.md` and
   `29-room-encounter-design.md`.
2. Draft interrogation sheets using `skills/interrogation-design/SKILL.md` and
   `30-interrogation-architecture.md`.
3. Draft playable scenes using `skills/scene-writing/SKILL.md` and
   `28-scene-structure.md`.
4. Update reveal continuity with `31-reveal-continuity.md`.

## 10. Choose Resolution Type

1. Select a resolution format from `20-resolution-types.md`.
2. Define accusation requirements and the final confrontation path.

## 11. Validate and Finalize

1. Run validation from `02-validation.md`.
2. Run stage gates from `resources/contracts/validation_gates.yaml`.
3. Confirm each required conclusion still has three independent supports.
4. Update the case manifest and generation run log.
5. Compute and store the seed signature.

## 12. Output Bundle

1. Assemble the case bible.
2. Optionally compile the runtime-facing output bundle from
   `resources/templates/case_output_template.yaml`.
3. Mark the manifest complete only after all required assets exist and the
   final gate passes.

This pipeline keeps the repo truth-first while adding the persistent file layer
needed for real case production and reliable multi-stage LLM generation.
