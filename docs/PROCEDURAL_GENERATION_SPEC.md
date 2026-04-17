# Procedural Generation Spec

This document is the canonical procedural contract for case creation. Read it
before using templates or starting a new workspace. Where
`docs/GENERATION_PIPELINE.md` explains the design rationale, this file defines
the execution order the model should follow.

## Operating Model

The generator must proceed in fixed stages. A later stage may enrich an earlier
one, but it must not silently redefine locked truth from a validated prior
stage.

## Required Inputs

- `resources/templates/seed_input_template.yaml`
- `resources/contracts/generation_order.yaml`
- `resources/contracts/validation_gates.yaml`
- `resources/templates/constraint_bundle_template.yaml`

## Generation Rules

1. Create or load the case workspace and manifest.
2. Record the seed input and the locked constraints.
3. Generate truth-level files first: case bible, victim, suspects, method,
   motive, and opportunity structure.
4. Validate truth-level coherence before authoring any player-facing files.
5. Generate room, clue, interrogation, and scene files only after the truth
   layer passes its gates.
6. Update lead, reveal, and suspicion ledgers whenever a new player-facing file
   changes progression.
7. Re-run the affected validation gates after each major batch.
8. Mark the manifest complete only after all required assets exist and the final
   validation gate passes.

## Non-Negotiable Constraints

- Preserve the truth/evidence/presentation separation.
- Preserve three-clue redundancy for required conclusions.
- Preserve compatibility between room graph, clue graph, lead ledger, and scene
  sequence.
- Preserve manifest accuracy so the model can resume work safely in later turns.

## Resume Behavior

When resuming a partially built case:

1. Read the case manifest.
2. Read the constraint bundle.
3. Read the generation run log.
4. Continue from the first incomplete stage rather than regenerating completed
   work unless a validation failure requires rollback.
