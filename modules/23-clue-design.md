---
id: clue-design
title: Clue Design
description: >
  Formalises the construction of the clue graph.  Defines clue types, clue
  functions, independence criteria, and mapping between required conclusions
  and supporting evidence.  Emphasises the Three‑Clue Rule.
tags:
  - clues
  - design
  - evidence
---

# Clue Design

Clues are the building blocks of solvable mysteries.  They provide fragments
of truth that players synthesise to reach conclusions.  This module defines
clue types, functions, and the structure of the clue graph.

## Clue Types

1. **Physical** – Tangible objects or traces: murder weapons, footprints,
   fibres, chemical residues, fingerprints, scratches, tool marks.
2. **Testimonial** – Statements from NPCs: eyewitness accounts, gossip,
   confessions, rumours.  Often require credibility assessment.
3. **Circumstantial** – Inferences based on behaviour: unusual purchases,
   changed routines, suspicious absences.  Must be corroborated.
4. **Forensic** – Scientific analyses: autopsy reports, toxicology screens,
   handwriting analysis, DNA matches, digital forensics.
5. **Documentary** – Written or recorded materials: letters, diaries,
   receipts, emails, CCTV footage, audio recordings, phone logs.
6. **Encoded/Puzzle** – Information hidden behind ciphers, locks, or
   mechanical puzzles (see `25-puzzles-codes.md`).  Requires player action
   to decode.
7. **Red Herring** – Clues designed to mislead or distract.  Included here
   because they must be discoverable as false (see `24-red-herrings.md`).

## Clue Functions

Each clue supports one or more **required conclusions**.  Common conclusions
include:

- Method identification (what killed the victim)
- Delivery vector identification (how it was delivered)
- Motive identification (why it happened)
- Opportunity narrowing (when and where it occurred)
- Alibi validation or breakdown
- Identity confirmation (who the victim/culprit really is)
- False appearance collapse (what the crime initially appeared to be)
  
Clue functions define how a clue contributes:

1. **Introduce** – Announces the existence of a mystery or a new lead.
2. **Corroborate** – Supports another clue’s claim with independent evidence.
3. **Contradict** – Challenges a testimony or assumption, forcing re‑examination.
4. **Refine** – Narrows possibilities (e.g. eliminates suspects, specific
   methods).
5. **Link** – Connects two areas of the investigation (method to motive,
   suspect to location).
6. **Expose** – Reveals misdirection, hidden relationships, or lies.

Designers should assign at least three clues to each required conclusion,
distributed across different types and functions.  For example, to prove
opportunity, use a forensic time‑of‑death estimate (forensic), a witness
seeing the suspect near the scene (testimonial), and a log showing their
keycard use (documentary).

## Independence Criteria

A clue is **independent** if obtaining it does not automatically reveal
another clue supporting the same conclusion.  For example, finding a diary
with entries about motive is independent from an eyewitness account—both
require separate actions.  However, if searching a room automatically yields
a physical clue and a document with the same information, those clues are
dependent and count as one for the Three‑Clue Rule.

## Clue Graph Structure

Represent clues and conclusions as a directed acyclic graph:

```
clue -> conclusion
clue -> conclusion
conclusion -> higher conclusion
```

Lower‑level clues feed into mid‑level conclusions (e.g. alibi breakdown),
which feed into higher‑level conclusions (e.g. killer identity).  The graph
should allow multiple paths to the final conclusion.  Avoid linear chains
where missing one clue blocks progress.  The graph template in
`resources/templates/clue_graph_template.yaml` illustrates this structure.

## Clue Placement

Place clues in rooms, objects, dialogue topics, puzzles, or environmental
observations.  Clue placement should make sense diegetically: a love letter
in a bedside table, a toxicology report in a lab, a footprint in a
corridor.  Avoid hiding critical clues behind arbitrary pixel hunts.  Where
possible, telegraph the existence of hidden clues with environmental hints
(moved furniture, disturbed dust).  Ensure at least one clue in the early
game points to each major investigative thread.

## Red Herrings and Clue Balance

Red herrings should never outnumber genuine clues supporting a conclusion.
They serve to introduce doubt but must be disproved by subsequent evidence.
For example, a document suggesting the victim was bankrupt may be
contradicted by bank records or expert testimony.  Players who pursue
red herrings should still discover useful information (e.g. a suspect’s
character flaw) to avoid frustration.