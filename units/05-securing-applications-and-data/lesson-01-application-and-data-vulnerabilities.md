# Lesson 5.1 · Application and Data Vulnerabilities and Attacks

| | |
|---|---|
| **Unit** | 5 · Securing Applications and Data |
| **Duration** | 6 periods |
| **CB topic** | 5.1 — LO 5.1.A, 5.1.B, 5.1.C |
| **Skills** | 1.A, 1.B, 1.C, 1.D |
| **AI targets** | [SEC-3](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-3--attacks-on-ai-systems-and-controls-cb--ext) applied (attacks on AI apps as application attacks) |
| **AI type** | None |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- explain how adversaries exploit file vulnerabilities: unencrypted drives, users with admin rights, weak access controls (5.1.A)
- explain how application attacks exploit vulnerabilities: SQL injection, cross-site scripting (reflected and stored), buffer overflow, directory traversal (5.1.B)
- assess and document risk from application and data vulnerabilities as high, moderate or low (5.1.C)

## Materials

- The lab's deliberately vulnerable practice web app (a container on the internal-only virtual network, built for training)
- A tiny made-up SQLite database and a 15-line Python demo the teacher runs: the same lookup written with string-built SQL and with a parameterized query
- Attack-pattern cards; risk documentation template ([risk report](../../handouts/risk-report-template.md))

## Attack-lab safety

- **Authorization:** demonstrations and student attempts happen **only** against the practice web app container and the made-up database. Never a school site, a real website or any app the class doesn't own.
- **Isolation:** the container is on the internal-only virtual network and is reset from a snapshot after each class.
- **Consent:** the practice app holds only made-up records.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Files (5.1.A) | Case cards: a stolen laptop with an unencrypted drive, a staff member with admin rights who opens a malicious file, a shared folder anyone can edit. What does the attacker gain in each? |
| 2 | Injection (5.1.B.1–5.1.B.4) | Teacher demo: string-built vs. parameterized query on the made-up database. Why does a quote character change the meaning? Students trace the query on paper. |
| 3 | Cross-site scripting (5.1.B.5–5.1.B.6) | Reflected vs. stored XSS on the practice app's comment page, using a harmless pop-up message only. What could a real script reach in a visitor's browser? |
| 4 | Buffer overflow and directory traversal (5.1.B.7–5.1.B.10) | Unplugged buffer model (fixed boxes, an input that spills over); traversal on the practice app's file viewer, reaching a made-up "secret" file one folder up. |
| 5 | AI apps are applications too | An AI app that reads untrusted text can be steered by instructions in it, much like injection. Preview of [Lab 5](labs/lab-05-prompt-injection.md). |
| 6 | Risk (5.1.C) | Rate each case from Days 1–5 for confidentiality, integrity and availability, then high, moderate or low; document it. AP Classroom Topic 5.1 questions. |

## Assessment

The traced query, the attack-pattern matches and the risk documentation (formative).

## Accessibility and print

Cards and traces are printable. Each demo also comes as annotated screenshots.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u5-1) (sign-in required).

Each attack is paired with the defense that stops it (input validation and parameterized queries, output encoding, bounds checking, path checks). Lesson 5.5 returns to these.
