# Project · Scenario 3A, 3B or 3C: Securing a Network

| | |
|---|---|
| **Unit** | 3 · Securing Networks |
| **Duration** | 4 days (teams of 3–4; each team chooses one scenario) |
| **CB topics / skills** | 3.1–3.5; skills 1.C, 1.D, 2.B, 2.D, 3.B, 3.C, 4.A–4.D |
| **AI targets** | [SEC-1](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-1--analyze-risk-with-and-without-ai-cb) and [SEC-6](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-6--law-policy-and-recommending-ai-for-security-ext) applied |
| **AI type** | Chat assistant (risk analysis with and without AI); local model for anything based on lab configurations |
| **No-AI alternative** | Printed AI analysis of the same scenario |

**Student version:** [Scenario 3 student scenario (PDF)](https://github.com/k0b41t/apsec-course-repo/blob/main/units/03-securing-networks/projects/s3-network-security-choice-student.pdf), with fillable reflection boxes; the same scenario as a [web page](s3-network-security-choice-student.md). Give it to each team. It sets the three College Board cases as clients of a security consulting team, with made-up names, and states the mission, the constraints, the checkpoints and the scoring, and leaves the design to the team. The rest of this page is the teacher version. You still provide the full details for each case. To change the student version, edit the `-student.md` file and regenerate the PDF with the AI Education guide's `resources/brand/documents/tools/md2pdf.py`.

## The task (student-facing)

Choose one College Board scenario:

- **3A · Protecting Patient Medical Data:** a hospital has a public web app for appointments and bills and an internal patient-records file server. Place two new firewalls and configure them.
- **3B · Configuring a Secure Wireless Network:** set up secure Wi-Fi in a gym converted into an emergency shelter, on a satellite Internet link. Describe the wireless configuration, recommend detective controls that monitor the network and alert on malicious activity, and describe their impact.
- **3C · Protecting a Naval Submarine Network:** three LANs (weapons systems, secure official operations, crew recreation). Recommend security features for each, and draw a diagram showing them.

## Deliverables

- The scenario's deliverables (above), plus:
- A **risk analysis** with and without AI (the [risk report template](../../../handouts/risk-report-template.md), sections 2–4)
- A **lab proof:** build the core of your design on the lab network or RouterOS VMs (the 3A firewall rules, the 3B access point and monitoring, or the 3C segments and their isolation) and show the verification evidence
- A **law and policy note (SEC-6):** which laws or policies apply to the data in your scenario (for example, health records in 3A) and how your design respects them

## Attack-lab safety

- Builds and tests only on your team's lab equipment and VMs, on the isolated lab network.
- AI prompts use the made-up scenario details. Lab configurations go only to the local model.

## Scoring

- **Scenario checklist** (the College Board deliverables).
- **Lab proof:** the design works as claimed.
- **SEC-1 and SEC-6 evidence** (scored on the rubrics if the team's Unit 2 or Unit 6 evidence needs support).
- **Team skills** (4.A–4.D).

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this scenario are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u3-s3) (sign-in required).
