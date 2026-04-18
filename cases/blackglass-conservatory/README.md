# Blackglass Conservatory Case Workspace

This workspace is the authored source for `The Blackglass Conservatory Affair`.

## What It Contains

- `story.md`: tonal and thematic brief for the case
- `plot/`: three-act structure, timeline, and arc files
- `victim/`: victim dossier
- `suspects/`: suspect dossiers
- `interrogations/`: interrogation sheets with baseline, pressure, contradiction, and breakthrough beats
- `locations/`: room files and room graph
- `evidence/`: clue index and per-clue author notes
- `scenes/`: scene-level authoring beats
- `progression/`: lead, reveal, and suspicion ledgers
- `resolution/`: accusation and ending logic

## Runtime Mapping

- Runtime bundle: `../../simulation/case_bundles/blackglass_conservatory.bundle.js`
- The runtime bundle is the simulator-facing projection of this authored case.
- Dialogue intros, clue texts, scene triggers, reveals, and the three-act story arc are all authored deliberately for this case rather than drawn from the simulator's generic arrays.

## Authoring Intent

- Act I should feel elegant, intimate, and medically misleading.
- Act II should move from glamour to coercive system logic.
- Act III should collapse public motive into private terror and force Mara to name survival as motive.
