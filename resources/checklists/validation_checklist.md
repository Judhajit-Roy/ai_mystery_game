## Validation Checklist

This checklist should be consulted before finalizing a generated mystery. It ensures the case is coherent, solvable, fair, and diverse. Each item is a requirement; missing any item should trigger a regeneration or manual adjustment.

1. **Unique Solution**: Ensure there is exactly one possible culprit, method, motive, and delivery combination that satisfies all evidence. All other suspects must be exculpated by the end.

2. **Physical Feasibility**: Verify the method and delivery are consistent with the setting, victim state, timeline, and forensic signatures. Check body disposal, access, and timing. Confirm there are no timeline contradictions.

3. **Psychological Plausibility**: Review that the motive fits the culprit’s personality, emotional drivers, and relationship web. The NPC’s psychology should align with their actions and deceptions. Avoid cheap plot twists that ignore established behavior.

4. **Evidence Fairness**: For every required conclusion in the clue graph, confirm at least three independent clues support it. Each clue must be discoverable with reasonable player actions. Avoid burying critical evidence behind arbitrary puzzles.

5. **Alibi Network Coherence**: Cross-check all alibi statements against the timeline and setting map. Identify any alibi overlaps, gaps, or contradictions and ensure they are intentional red herrings or real breaks.

6. **Diversity & Anti-Repetition**: Compare the seed signature to recent cases. Ensure variety in settings, methods, motives, story archetypes, openings, victim archetypes, suspect functions, and resolution types. Follow cultural authenticity guidelines in casting.

7. **Template Conformance**: Confirm all data structures conform to the schemas defined in `case_bible_template.yaml` and `clue_graph_template.yaml`. Required fields should not be empty unless justified by the module rules.

8. **Dialogue Integrity**: Ensure that NPC dialogue contracts cover necessary topics and states, that deception triggers match the culprit’s psychology, and that interrogations cannot be prematurely shut down by the LLM.

9. **Mid-case Disruptions**: If disruptions are included, confirm they serve a narrative purpose, introduce new evidence, or change suspect perception. They should not randomize the mystery or overcomplicate resolution.

10. **Resolution Satisfying**: Check that the resolution type fits the story archetype and player frame. The final reveal must feel earned, with evidence available to players before the accusation. All loose ends should be tied up.