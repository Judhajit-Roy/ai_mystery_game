# Directory Structure

This document presents a high-level overview of the files and directories in
this repository. It supplements the descriptions found in `INFORMATION.md` and
helps newcomers locate resources quickly.

```text
ai_mystery_game/
|-- README.md
|-- SKILL.md
|-- INFORMATION.md
|-- docs/
|   |-- DIRECTORY_STRUCTURE.md
|   |-- GENERATION_PIPELINE.md
|   |-- PROCEDURAL_GENERATION_SPEC.md
|   `-- CASE_AUTHORING_WORKFLOW.md
|-- skills/
|   |-- case-init/SKILL.md
|   |-- scene-writing/SKILL.md
|   |-- room-design/SKILL.md
|   |-- interrogation-design/SKILL.md
|   `-- case-revision/SKILL.md
|-- modules/
|   |-- _index.md
|   |-- 01-case-bible.md
|   |-- 02-validation.md
|   |-- 03-methods.md
|   |-- 04-delivery-vectors.md
|   |-- 05-false-appearance.md
|   |-- 06-forensic-signatures.md
|   |-- 07-opportunity-alibis.md
|   |-- 08-motives.md
|   |-- 09-victim-architecture.md
|   |-- 10-suspect-functions.md
|   |-- 11-character-archetypes.md
|   |-- 12-relationship-web.md
|   |-- 13-detective-player-frame.md
|   |-- 14-npc-psychology.md
|   |-- 15-npc-dialogue-contracts.md
|   |-- 16-mystery-types.md
|   |-- 17-story-archetypes.md
|   |-- 18-openings.md
|   |-- 19-midcase-disruptions.md
|   |-- 20-resolution-types.md
|   |-- 21-settings.md
|   |-- 22-items-props.md
|   |-- 23-clue-design.md
|   |-- 24-red-herrings.md
|   |-- 25-puzzles-codes.md
|   |-- 26-procedural-diversity.md
|   |-- 27-lead-economy.md
|   |-- 28-scene-structure.md
|   |-- 29-room-encounter-design.md
|   |-- 30-interrogation-architecture.md
|   `-- 31-reveal-continuity.md
|-- resources/
|   |-- taxonomy/
|   |   |-- methods.yaml
|   |   |-- settings.yaml
|   |   |-- story_archetypes.yaml
|   |   `-- motives.yaml
|   |-- templates/
|   |   |-- case_bible_template.yaml
|   |   |-- case_output_template.yaml
|   |   |-- clue_graph_template.yaml
|   |   |-- suspect_dossier_template.md
|   |   |-- victim_dossier_template.md
|   |   |-- location_room_template.md
|   |   |-- interrogation_sheet_template.md
|   |   |-- scene_template.md
|   |   |-- lead_ledger_template.yaml
|   |   |-- reveal_ledger_template.yaml
|   |   |-- suspicion_ledger_template.yaml
|   |   |-- room_graph_template.yaml
|   |   |-- case_manifest_template.yaml
|   |   |-- constraint_bundle_template.yaml
|   |   |-- seed_input_template.yaml
|   |   |-- generation_run_log_template.md
|   |   |-- suspects_index_template.md
|   |   |-- locations_index_template.md
|   |   |-- evidence_index_template.md
|   |   |-- interrogations_index_template.md
|   |   |-- scenes_index_template.md
|   |   `-- progression_index_template.md
|   |-- contracts/
|   |   |-- generation_order.yaml
|   |   `-- validation_gates.yaml
|   |-- schemas/
|   |   |-- case_bible.schema.json
|   |   |-- suspect_dossier.schema.json
|   |   |-- victim_dossier.schema.json
|   |   |-- room.schema.json
|   |   |-- interrogation_sheet.schema.json
|   |   |-- scene.schema.json
|   |   |-- lead_ledger.schema.json
|   |   `-- reveal_ledger.schema.json
|   `-- checklists/
|       `-- validation_checklist.md
|-- examples/
|   |-- seed_signature_example.yaml
|   `-- sample_case_workspace/
|       |-- README.md
|       |-- case.md
|       |-- seed-input.yaml
|       |-- case-manifest.yaml
|       |-- constraint-bundle.yaml
|       |-- generation-run-log.md
|       |-- victim/
|       |-- suspects/
|       |-- locations/
|       |-- evidence/
|       |-- interrogations/
|       |-- scenes/
|       |-- progression/
|       `-- resolution/
`-- simulation/
    `-- simulation.html
```

The repository now has three complementary layers:

- Design logic in `modules/`
- Authoring workflows in `skills/`
- Machine-facing control files in `resources/contracts/` and
  `resources/schemas/`

The worked example in `examples/sample_case_workspace/` shows how those layers
combine into a persistent case workspace.
