---
id: npc-dialogue-contracts
title: NPC Dialogue Contracts
description: >
  Specifies how to script NPC dialogue interactions.  Dialogue contracts
  define topics, states (truthful, partial, deceptive, refusal), triggers
  for transitions, and links to psychological profiles.  Contracts ensure
  deterministic, fair dialogue that still feels dynamic.
tags:
  - dialogue
  - contracts
  - npc
---

# NPC Dialogue Contracts

Dialogue is where players glean motives, alibis, relationships, and lies.
Contracts formalise NPC responses so that the game remains consistent and
solvable.  Each NPC has a contract specifying how they respond to questions
about particular topics under various conditions.

## Contract Structure

For each NPC, list dialogue **topics**.  Topics can include:

1. **Motive** – Questions about why the victim was killed, or what the NPC
   thought of the victim.  Surface motives and grudges are discussed here.
2. **Method** – Questions about what could have killed the victim, technical
   knowledge, or suspicious objects.  Means suspects may reveal or hide
   critical details.
3. **Alibi** – Questions about where the NPC was during the opportunity
   window.  Response may depend on whether the player has evidence.
4. **Relationships** – Questions about connections to other NPCs or the
   victim.  Reveals the relationship web and emotional stakes.
5. **Secrets** – Questions probing hidden information.  NPCs may refuse or
   misdirect until confronted with proof.
6. **Miscellaneous** – Any custom topics relevant to the case (e.g. “Room
   Access,” “Medical Procedures,” “Company Finances”).

For each topic, define **states**:

1. **Truthful** – NPC answers honestly.  Usually default for innocent
   witnesses or suspects with nothing to hide about that topic.  Tied to
   high agreeableness and secure attachment.
2. **Partial** – NPC discloses some truth but omits or skews details.  They
   may rationalise omissions (defence mechanism: omission).  Common for
   protectors and unknowing accomplices.
3. **Deceptive** – NPC lies.  The lie may be strategic, white, omissive,
   pathological, or self‑deceptive (see `14-npc-psychology.md`).
4. **Refusal** – NPC refuses to answer or claims ignorance.  May stall,
   deflect, or assert their rights (legal counsel, confidentiality).  To
   progress, the player must change the NPC’s state via confrontation or
   relationship building.

## Triggers and State Changes

Dialogue states can change when:

1. **Evidence Presented** – Player shows a clue that contradicts the NPC’s
   statement.  The NPC may shift from deceptive to partial or truthful.
2. **Trust Established** – Player chooses empathetic responses or shares
   personal information, lowering defences.  Good with caregivers or
   anxious characters.
3. **Stress Increased** – Mid‑case disruptions, threats, or exposure
   increase stress, pushing some NPCs from partial to deceptive or refusal
   to truthful breakdown.
4. **Third‑Party Influence** – Another NPC’s testimony undermines or
   validates the current NPC’s position, prompting a shift.
5. **Player Frame Authority** – Law enforcement can command cooperation;
   reporters may leverage publicity; family frames may elicit emotion.

State transitions should be deterministic given the context: if the player
confronts a liar with irrefutable evidence, the contract must specify how
they respond (confess, double down, shift blame).  Avoid random
transitions—it frustrates players and violates fairness.

## Dialogue Tells and Body Language

Integrate cues from psychology:

1. **Verbal Tells** – Over‑specific details, repetition, evasive phrases,
   unnecessary justification, sentence fragments.  Varies by deception
   style.
2. **Non‑Verbal** – Avoiding eye contact, fidgeting, posture shifts,
   micro‑expressions (anger, contempt, fear), voice pitch changes.  Use
   these in descriptive narration to help players infer lie state.
3. **Stress Responses** – Fight, flight, freeze, fawn behaviours.  For
   example, a flight posture may manifest as answering quickly then
   leaving; a fawn posture as oversharing.

## Example Contract Entry

```yaml
npc_id: N‑07
psych_profile:
  personality:
    openness: low
    conscientiousness: high
    extraversion: low
    agreeableness: low
    neuroticism: high
  attachment: avoidant
  deception_style: omissive
topics:
  alibi:
    default_state: partial
    responses:
      truthful: "I was in my laboratory checking the pressure gauges until 9pm."
      partial: "I stepped out briefly, but I can’t remember when."
      deceptive: "I never left; you can ask my assistant."
      refusal: "I don’t have to answer that without my lawyer."
    triggers:
      present_evidence: alibi_logbook
      increase_trust: share_personal_story
      increase_stress: accuse_of_sabotage
```

In this example, the NPC starts in a partial state when asked about their alibi.
If the player shows a logbook indicating the lab was unattended, the NPC may
switch to truthful or deceptive depending on their psychological profile.

Dialogue contracts encourage designers to think systematically about NPC
responses and avoid improvisation that could break the mystery.  They also
allow designers to embed subtle tells and emotional shifts for attentive
players to notice.