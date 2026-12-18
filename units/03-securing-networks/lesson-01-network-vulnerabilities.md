# Lesson 3.1 · Network Vulnerabilities and Attacks

| | |
|---|---|
| **Unit** | 3 · Securing Networks |
| **Duration** | 5 periods |
| **CB topic** | 3.1 — LO 3.1.A, 3.1.B, 3.1.C |
| **Skills** | 1.A, 1.B, 1.C, 1.D |
| **AI targets** | [SEC-1](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-1--analyze-risk-with-and-without-ai-cb) applied |
| **AI type** | None |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- identify common network attacks: ARP poisoning and MAC spoofing (on-path), MAC flooding, DNS poisoning, Smurf and DDoS (3.1.A)
- explain how adversaries exploit network vulnerabilities: missing or misconfigured firewalls, compromised devices used to reach others, open data ports, signal leakage, no device or user authentication, rogue access points, weak wireless encryption (3.1.B)
- assess and document network risk, using automated vulnerability scanner reports and how hard each flaw is to exploit (3.1.C)

## Materials

- Attack diagrams (how each attack works, conceptually)
- A vulnerability scanner report **from the lab's target VM** (run by the teacher, or by students against that VM only)
- [Risk report template](../../handouts/risk-report-template.md)

## Attack-lab safety

- **Authorization:** students learn how network attacks work from diagrams and lab evidence. They don't carry out ARP poisoning, flooding or DoS attacks. Vulnerability scanning targets **only** the assigned lab VM.
- **Isolation:** scanning happens on the isolated virtual network, with the Internet gateway off.
- **Data:** scan reports stay in the class folder.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Attacks on the LAN (3.1.A) | Diagram walk-throughs: how ARP poisoning puts an attacker on-path; what MAC flooding does to a switch; how DNS poisoning redirects users. What each attack threatens in the CIA triad. |
| 2 | Floods and availability (3.1.A) | Smurf and DDoS as concepts, and why they're illegal against anyone else's network. Connect them to the downtime impacts students studied in AP Networking. |
| 3 | How networks get exploited (3.1.B) | Match 7 vulnerabilities to the attacks they enable, using a made-up office network diagram. |
| 4 | Scanner report (3.1.C) | Read the lab target's scanner report. For each finding, give its severity, how hard it is to exploit, and the recommended fix. |
| 5 | Document risk (3.1.C) | Rate the findings high, moderate or low (EK 3.1.C.4–3.1.C.6) and complete a risk report section. |

## Assessment

The vulnerability matches and the scanner-based risk ratings (formative).

## Accessibility and print

Diagrams have text descriptions. Scanner reports are printed with highlights.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u3-1) (sign-in required).

Reset the target VM snapshot after each class's scan.
