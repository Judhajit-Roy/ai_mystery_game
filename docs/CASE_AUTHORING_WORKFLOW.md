# Case Authoring Workflow

This document explains how to use the repository as a file-backed case
production system rather than only a design specification.

## Workflow Layers

- `docs/PROCEDURAL_GENERATION_SPEC.md` defines machine-facing generation order.
- `skills/` contains the authoring workflows for creating and revising files.
- `modules/` defines the design logic and gameplay constraints.
- `resources/templates/` and `resources/schemas/` define file shapes.

## Recommended Order

1. Run `skills/case-init/SKILL.md` to create a new case workspace.
2. Populate the seed input, case manifest, and constraint bundle.
3. Generate the case bible and supporting truth files.
4. Draft suspect, victim, room, interrogation, scene, and ledger files.
5. Validate against `resources/contracts/validation_gates.yaml`.
6. Revise using `skills/case-revision/SKILL.md`.

## Standard Workspace Layout

```text
cases/<case-slug>/
|-- case.md
|-- victim/
|   `-- victim.md
|-- suspects/
|   |-- _index.md
|   `-- suspect-01.md
|-- locations/
|   |-- _index.md
|   `-- room-01.md
|-- evidence/
|   |-- _index.md
|   |-- clue-graph.yaml
|   `-- clues/
|-- interrogations/
|   |-- _index.md
|   `-- suspect-01.md
|-- scenes/
|   |-- _index.md
|   `-- scene-01.md
|-- progression/
|   |-- _index.md
|   |-- lead-ledger.yaml
|   |-- reveal-ledger.yaml
|   `-- suspicion-ledger.yaml
`-- resolution/
    `-- accusation.md
```

## Working Agreement

- The case bible is the source of truth.
- Ledgers are the source of progression state.
- Index files are the source of workspace discoverability.
- The manifest is the source of file completeness and validation status.
