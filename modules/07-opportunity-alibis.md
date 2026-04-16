---
id: opportunity-alibis
title: Opportunity and Alibis
description: >
  Defines time windows, access constraints, and alibi types.  This module
  helps construct the action timeline and determine which suspects could
  feasibly commit the murder.  Robust alibi networks and opportunity maps
  prevent accidental multiple solutions.
tags:
  - opportunity
  - alibis
  - timelines
---

# Opportunity and Alibis

Opportunity is the combination of time, access, and capability required to
commit the murder.  Alibis explain why suspects could not commit the crime.
These concepts are intertwined: opportunity windows shape alibis, and alibis
may be true, partial, or false.  Use this module to structure the action
timeline and to design alibi networks that support a unique solution.

## Opportunity Windows

1. **Open Window** – A period when the culprit has free access to the victim
   and necessary objects/systems.  Typically narrow (minutes) for direct
   action methods and broader (hours) for remote or delayed methods.
2. **Closed Window** – Periods when opportunity is impossible (victim and
   suspects are all in public, or under surveillance, or physically unable
   to act).  Helps eliminate suspects.
3. **Delayed Window** – The method is set up earlier; death occurs later.
   The window is the time between setup and activation.  Culprits need not be
   present at time of death but must have had access during setup.
4. **Remote Window** – Culprit triggers the mechanism from a distance via
   remote control, timed event, or instructions.  Opportunity depends on
   possession of trigger devices and knowledge.
5. **Hidden Route** – The culprit uses secret passages, maintenance shafts,
   ventilation systems, or outdoor routes to reach the victim undetected.
   Provides opportunity when public areas suggest closed windows.

## Alibi Types

1. **Solid Alibi** – Supported by multiple independent sources (witnesses,
   surveillance, logs) and physically impossible to falsify.  E.g. suspect was
   onstage performing during the window.  Solid alibis truly exculpate.
2. **Partial Alibi** – Covers some but not all of the window.  Suspect has
   unexplained gaps or ambiguous evidence.  E.g. left a party for ten minutes
   with no witnesses.
3. **Dependent Alibi** – Relies on testimony from another individual who may
   lie.  E.g. spouse says they were together.  Breaks down if the witness’s
   credibility erodes.
4. **False Alibi** – Fabricated: suspect lies, bribes, or manipulates
   evidence.  Must be discoverable as false through clues.  E.g. forged
   timecard, doctored CCTV.
5. **Unknown Alibi** – The suspect refuses to account for their time or claims
   amnesia.  Often used when mental instability is part of the motive.

## Movement and Access Validation

1. **Access Control** – Some rooms or systems require keys, codes, or
   credentials.  Track which suspects have access and how easily credentials
   can be stolen or shared.
2. **Surveillance Coverage** – Cameras, guards, or sensors may record
   movements.  Determine blind spots and potential sabotage.
3. **Alibi Dependencies** – Map how one alibi supports or undermines another.
   If suspect A’s alibi depends on suspect B, and B is lying, both alibis fail.
4. **Opportunity vs Capability** – Even if a suspect is present, they may
   lack the knowledge or physical ability to use the method.  Use tags from
   `03-methods.md` (knowledge required) to limit feasible perpetrators.

## Alibi Network Design

To avoid accidental alternate solutions, design the alibi network so that only
the culprit lacks a solid or otherwise unbreakable alibi in the relevant window.
Provide clues that allow the player to test, corroborate, and break alibis.
False alibis should crumble under confrontation or forensic analysis; dependent
alibis should reveal social entanglements that motivate deception; partial
alibis should leave a gap just large enough for a creative alternative but
ultimately point back to the culprit when combined with other evidence.