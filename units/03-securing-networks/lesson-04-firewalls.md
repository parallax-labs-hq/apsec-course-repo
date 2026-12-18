# Lesson 3.4 · Protecting Networks: Firewalls

| | |
|---|---|
| **Unit** | 3 · Securing Networks |
| **Duration** | 7 periods |
| **CB topic** | 3.4 — LO 3.4.A, 3.4.B, 3.4.C, 3.4.D |
| **Skills** | 2.A, 2.B, 2.C, 2.D |
| **AI targets** | [SEC-4](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-4--use-ai-in-cyber-defense-cb) ([rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-4--use-ai-in-cyber-defense)); assessed in Lab 3A |
| **AI type** | None in the lesson (Lab 3A follows) |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- identify network firewall types: stateless (header filtering), stateful (connection tracking), next-generation (adds IPS, deep packet inspection, application filtering); hardware or built into another device (3.4.A)
- explain how a firewall uses an ACL: ordered rules, first match wins; each entry has a direction, a criterion and an action (3.4.B)
- determine firewall placement: a firewall per segment with its own security level, and at every entry and exit point to the Internet (3.4.C)
- configure a firewall to manage traffic flow from written requirements, with rule order in mind (3.4.D)

## Materials

- Team MikroTik router or RouterOS VMs with server, staff and guest segments
- Written firewall requirements for a made-up company
- An ACL order puzzle (printed)

## Attack-lab safety

- **Authorization:** your team's lab router or VM only. Save a backup and keep a management allow rule first.
- **Isolation:** test traffic only between lab VMs.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Firewall types (3.4.A) | Sort scenario cards by the firewall type that fits; discuss stateful vs. stateless with RouterOS's `connection-state` as the example. |
| 2 | ACL logic (3.4.B) | The ACL order puzzle: predict which packets pass; reorder the rules; explain the CED's SSH-before-deny example (EK 3.4.D.3). |
| 3 | Placement (3.4.C) | Place firewalls on a multi-segment diagram, with the security level for each. |
| 4–6 | Configure (3.4.D) | Turn the written requirements into RouterOS filter rules (`input` and `forward` chains: allow established and related; allow specific services by source, destination and port; default-deny last). Verify allowed and blocked paths with test traffic and counters. |
| 7 | Review | AP Classroom Topic 3.4 questions; a peer review of the rule sets. |

## Assessment

The puzzle, the placement diagram and the configured rule set with verification (formative). SEC-4 is assessed in Lab 3A.

## Accessibility and print

Rule templates and the puzzle are printable. Students can talk through rule logic out loud.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u3-4) (sign-in required).

Snapshot every team VM before Day 4. Lockouts happen, and a restore takes seconds.
