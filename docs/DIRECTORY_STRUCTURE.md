# Directory Structure

This document presents a high‑level overview of the files and directories in the
`murder‑mystery‑modular‑generation‑spec‑v2` package.  It supplements the
descriptions found in `INFORMATION.md` and helps newcomers locate resources
quickly.

```
murder‑mystery‑modular‑generation‑spec‑v2/
├── README.md                 # High‑level description of the repository and design principles
├── SKILL.md                  # Runtime GM skill for interacting with the player
├── INFORMATION.md            # Story bible and master index of modules and pipeline
├── docs/
│   ├── DIRECTORY_STRUCTURE.md  # This file
│   └── GENERATION_PIPELINE.md  # Step‑by‑step generator workflow
├── modules/                  # 26 self‑contained modules (markdown files)
│   ├── _index.md              # Index listing modules for programmatic discovery
│   ├── 01-case-bible.md       # Ground truth schema and seed signature
│   ├── 02-validation.md       # Validation checks and constraints
│   ├── 03-methods.md          # Method families
│   ├── 04-delivery-vectors.md # Delivery mechanisms
│   ├── 05-false-appearance.md # False appearance categories
│   ├── 06-forensic-signatures.md  # Evidence persistence and decay
│   ├── 07-opportunity-alibis.md    # Opportunity windows and alibi types
│   ├── 08-motives.md          # Taxonomy of motives and emotional drivers
│   ├── 09-victim-architecture.md   # Victim archetypes and secrets
│   ├── 10-suspect-functions.md     # Case functions for suspects
│   ├── 11-character-archetypes.md  # Personality templates and stress postures
│   ├── 12-relationship-web.md      # Relationship graph design
│   ├── 13-detective-player-frame.md # Player roles and frames
│   ├── 14-npc-psychology.md    # Psychological models for NPCs
│   ├── 15-npc-dialogue-contracts.md # Dialogue contract specification
│   ├── 16-mystery-types.md     # High‑level mystery structures
│   ├── 17-story-archetypes.md  # Scenario frames and genre patterns
│   ├── 18-openings.md          # Entry points into the case
│   ├── 19-midcase-disruptions.md   # Twists and pressure mechanics
│   ├── 20-resolution-types.md  # Resolution formats and accusation rules
│   ├── 21-settings.md          # Setting taxonomy and room graphs
│   ├── 22-items-props.md       # Environment objects and evidence persistence
│   ├── 23-clue-design.md       # Clue graph construction and functions
│   ├── 24-red-herrings.md      # Misdirection patterns and fairness
│   ├── 25-puzzles-codes.md     # Puzzles, locks, and codes
│   └── 26-procedural-diversity.md # Anti‑repetition rules and cultural authenticity
├── resources/
│   ├── taxonomy/
│   │   ├── methods.yaml            # Machine‑readable list of method families
│   │   ├── settings.yaml           # Machine‑readable setting categories
│   │   ├── story_archetypes.yaml   # Machine‑readable story archetypes
│   │   └── motives.yaml            # Machine‑readable motives and emotional drivers
│   ├── templates/
│   │   ├── case_bible_template.yaml  # Template for ground truth case data
│   │   ├── case_output_template.yaml # Template for compiling player‑facing output
│   │   └── clue_graph_template.yaml  # Template for mapping required conclusions to clues
│   └── checklists/
│       └── validation_checklist.md   # QA checklist for generated cases
└── examples/
    └── seed_signature_example.yaml  # Example of an anti‑repetition signature
```

Each module file contains YAML frontmatter for discovery and metadata, followed by
detailed descriptions, tables, and guidelines.  Tools that consume this
repository can scan `_index.md` to find all modules and their metadata without
loading the full content of each file.