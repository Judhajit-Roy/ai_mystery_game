---
title: Case Initialization
description: Create a fresh case workspace from the repository templates,
  contracts, and schemas.
---

# Case Initialization

Use this skill when starting a new playable case. The goal is to create a
complete workspace that is consistent with the truth-first generation model and
ready for later drafting, revision, and runtime play.

## Inputs

- A case title or slug.
- A seed input payload from `resources/templates/seed_input_template.yaml`.
- Optional fixed constraints such as setting, mystery type, or story archetype.

## Process

1. Create a case folder using the workspace layout documented in
   `docs/CASE_AUTHORING_WORKFLOW.md`.
2. Copy or instantiate the following templates:
   - `case_manifest_template.yaml`
   - `constraint_bundle_template.yaml`
   - `case_bible_template.yaml`
   - dossier, room, interrogation, scene, and ledger templates as needed
3. Fill the case manifest first so every downstream file has a stable home and
   status marker.
4. Record fixed constraints before generation begins. Do not let later drafting
   silently override them.
5. Link the case to the procedural contracts in `resources/contracts/`.

## Outputs

- A case workspace with directories, starter files, and indexes.
- A manifest that tracks which files have been generated and validated.
- A constraint bundle that locks the non-negotiable parts of the case.

## Guardrails

- The workspace must be created before scene or interrogation drafting starts.
- The case bible remains the ground truth source of record.
- If a user asks for a change that breaks a locked constraint, update the
  constraint bundle explicitly rather than quietly drifting.
