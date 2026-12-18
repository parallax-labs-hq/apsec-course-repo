# Lesson 3.3 · Protecting Networks: Segmentation

| | |
|---|---|
| **Unit** | 3 · Securing Networks |
| **Duration** | 3 periods |
| **CB topic** | 3.3 — LO 3.3.A, 3.3.B |
| **Skills** | 2.A, 2.B |
| **AI targets** | None |
| **AI type** | None |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- identify segmentation techniques: screened subnets (DMZ), subnetting, VLANs (3.3.A)
- explain why segmentation increases security: isolated subnets contain attacks, different segments get different policies, and port security limits addresses per port to prevent MAC flooding (3.3.B)

## Materials

- Team lab network (MikroTik) or RouterOS VMs with three segments
- A made-up company network diagram

## Attack-lab safety

- **Authorization:** your team's lab network only.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Techniques (3.3.A) | Redesign the made-up company's flat network with a DMZ for its public web server, VLANs for staff and guests, and subnets per segment. |
| 2 | Why it works (3.3.B) | On the lab network: show that a "compromised" guest VM can reach the server before segmentation and can't after. Set a port limit on a switch port. |
| 3 | Review | Security zones and policy differences; AP Classroom Topic 3.3 questions. |

## Assessment

The redesign diagram and the before/after evidence (formative).

## Accessibility and print

Diagrams are available in print and in text form.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u3-3) (sign-in required).

Keep this short: AP Networking students have built VLANs before. Focus on the security reasoning.
