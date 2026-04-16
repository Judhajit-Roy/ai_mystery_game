# Generation Pipeline

This document provides a detailed guide to generating a complete murder mystery case
using the modules and resources in this repository.  It is intended for
developers implementing the generator logic.  Each step references the relevant
module(s) and lists common pitfalls.

## 1. Initialise Seed

1. **Draw global parameters.**  Randomly (or via seed) choose the target
   difficulty level, desired case length (short, medium, long), and cultural
   background (influences names, customs, and casting).  If a user requests a
   specific setting or theme, honour that request while respecting diversity
   quotas from `26-procedural-diversity.md`.
2. **Track recent signatures.**  Retrieve the last `n` seed signatures to
   minimise repetition across runs.  Hard caps on category repetition are
   defined in `26-procedural-diversity.md`.

## 2. Select Setting and Build Room Graph

1. Use `21-settings.md` to pick a setting category and specific location
   (institutional, industrial, residential, cultural, remote, mobile, or
   natural).  Sample subcategories (e.g., “mountain lodge,” “cargo ship,”
   “festival theatre”) while respecting cultural authenticity.
2. Construct a **room graph**: nodes represent rooms/areas, edges represent
   accessible paths.  Annotate each node with available props from
   `22-items-props.md` and environmental hazards.
3. Tag each room with security levels, surveillance presence, lighting, noise,
   and isolation potential.  These tags inform opportunity windows and clue
   placement.

## 3. Create the Victim

1. Choose a victim archetype from `09-victim-architecture.md`.  Determine
   public persona, private secrets, recent disruptive actions, and external
   pressures.  Record known relationships and debts to potential suspects.
2. Assign the victim’s *trigger action* that catalyses the killer’s plan.
3. Define the victim’s typical movements and schedule within the setting to
   inform opportunity calculations.

## 4. Frame the Story and Mystery Type

1. Pick a **story archetype** from `17-story-archetypes.md` (e.g. noir,
   gothic, conspiracy) and an associated **mystery type** from
   `16-mystery-types.md` (whodunit, howdunit, whydunit, impossible crime,
   identity swap, inverted, frame‑up).
2. Select an **opening** from `18-openings.md` compatible with the setting
   and story archetype.  Document how the player encounters the case (briefing,
   meet the victim alive, witness partial event, etc.).  This influences early
   clue distribution.

## 5. Determine Motive and Psychology

1. From `08-motives.md`, select both a **surface motive** (what the culprit
   claims or appears to want) and a **deep motive** (what truly drives them).
   Deep motives draw from emotional drivers defined in `14-npc-psychology.md`:
   anger, fear, envy, shame, guilt, greed, jealousy, ambition, peer pressure,
   ideological zeal, mental instability, or accident/mistake.
2. Decide whether the motive is immediate (reactionary) or long‑term
   (stewing resentment).  Link the motive to specific victim actions or
   secrets.

## 6. Select Method and Delivery

1. Choose a **method family** from `03-methods.md`.  Consider the setting’s
   physical affordances (e.g. “mechanical sabotage” fits a ship or factory)
   and the mystery type (e.g. impossible crime benefits from “sealed
   environment death” or “remote trigger”).
2. Select a **delivery vector** from `04-delivery-vectors.md` that pairs with
   the method.  If the method is poison, decide whether it’s ingested, contact,
   inhaled, injected, timed, disguised, or delivered via an innocent
   intermediary.
3. Choose a **false appearance** category from `05-false-appearance.md` to
   mislead initial assumptions (natural death, accident, suicide, etc.).
4. Use `06-forensic-signatures.md` to determine evidence persistence,
   diagnostic signs, and likely misreads.

## 7. Map Opportunity and Alibis

1. Construct the **action timeline**: define the culprit’s preparation steps
   (acquiring tools, tampering with props), the victim’s schedule, and other
   suspects’ movements.
2. Identify the **opportunity window** when the fatal action could occur.  Use
   tags from `07-opportunity-alibis.md` to label windows (open, closed,
   delayed, remote).  Determine which suspects have access, knowledge, or
   remote triggers.
3. Generate **alibis** for all suspects.  Decide which are solid (true),
   partial (with gaps), dependent (requiring another’s word), false (lied), or
   unknown.  Map dependencies between alibis to build an alibi network.

## 8. Populate Suspects and Relationships

1. Choose suspects and assign them **case functions** from
   `10-suspect-functions.md` (beneficiary, means suspect, liar, protector,
   false witness, etc.).  Ensure each function has at least one suspect.
2. Assign each suspect a **character archetype** from
   `11-character-archetypes.md` and a **psychological profile** from
   `14-npc-psychology.md`.  Record their personality traits, stress responses,
   and deception tactics.
3. Use `12-relationship-web.md` to connect suspects to the victim and each
   other.  Define positive and negative ties: debts, love affairs, familial
   loyalty, professional rivalries, secrets, blackmail, unrequited feelings.

## 9. Define Dialogue Contracts

1. For each NPC (suspect or witness), create a **dialogue contract** based on
   `15-npc-dialogue-contracts.md`.  List topics (motive, method, alibi,
   relationships, victim), assign states (truthful, partial, deceptive,
   refusal), and specify triggers for state changes (evidence confrontation,
   trust, stress).  Align responses with the NPC’s psychological profile.
2. Determine how NPCs react under pressure: when will they have an emotional
   breakdown, confess partial truths, or shift blame?

## 10. Design Clue Graph and Red Herrings

1. For each **required conclusion** (who, how, why, when, where, false
   appearance collapse), produce at least three **independent clues** from
   different categories using `23-clue-design.md`: physical evidence,
   testimonial, circumstantial, forensic, document, encoded puzzle.
2. Place clues in rooms, objects, or dialogue topics.  Include at least one
   interactive puzzle from `25-puzzles-codes.md` if appropriate.
3. Insert **red herrings** via `24-red-herrings.md` to misdirect players
   without unfairness.  Tie misdirection to surface motives, false alibi
   implications, or planted evidence.

## 11. Add Mid‑Case Disruptions

1. Select zero or more **disruptions** from `19-midcase-disruptions.md` to
   re‑energise the investigation: a second murder, missing witness, false
   confession, evidence theft, storm, blackout, time‑of‑death revision, etc.
2. Decide when the disruption occurs (act 2, act 3).  Ensure disruptions do
   not invalidate solvability; they may change the player’s plan but cannot
   eliminate required clues.

## 12. Choose Resolution Type

1. From `20-resolution-types.md`, pick a resolution format that fits the
   story archetype and mystery type: drawing room, trap, chase, courtroom,
   reconstruction, or confession with proof.
2. Define the **accusation requirements**: what evidence must the player
   present, how do they reconstruct the method, how do they place the culprit
   at the scene, and what constitutes success.  Map failure consequences (loss
   of trust, suspect escapes, personal danger).

## 13. Validate and Finalise

1. Run all **validation checks** from `02-validation.md`:
   - Unique solution and no alternative culprits given available information.
   - Physical feasibility of the method and timeline.
   - Three‑clue redundancy for each required conclusion.
   - Dialogue contracts align with psychological profiles.
   - Diversity quotas satisfied (setting, method family, motive family,
     story archetype, opening, cast).  Use `26-procedural-diversity.md`.
2. If any validation fails, adjust relevant modules or reselect choices.
3. When validated, assemble the **case bible** following the template in
   `resources/templates/case_bible_template.yaml` and compute the
   `seed_signature` for anti‑repetition.
4. Optionally compile a **case output bundle** using
   `resources/templates/case_output_template.yaml` for consumption by the
   runtime GM skill.

## 14. Store Signature and Launch

1. Append the seed signature to the history used by `26-procedural-diversity.md`.
2. Pass the case output to the GM skill.  The case is now ready to be played.

This pipeline ensures that every case generated is coherent, fair, varied, and
psychologically plausible.  While the pipeline prescribes an order, it is
possible to backtrack or iterate within steps—for example, if a chosen
combination of method, motive, and setting fails validation, revisit earlier
choices.  Careful logging of decisions and tags helps automate adjustments and
trace failures.