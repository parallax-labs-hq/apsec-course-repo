# Lesson 3.5 · Detecting Network Attacks

| | |
|---|---|
| **Unit** | 3 · Securing Networks |
| **Duration** | 6 periods |
| **CB topic** | 3.5 — LO 3.5.A, 3.5.B, 3.5.C, 3.5.D, 3.5.E |
| **Skills** | 3.A, 3.B, 3.C, 3.D |
| **AI targets** | [SEC-5](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-5--ai-threat-detection-and-alert-thresholds-cb) ([rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-5--ai-threat-detection-and-alert-thresholds)), assessed in Lab 3B; [SEC-4](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-4--use-ai-in-cyber-defense-cb) applied |
| **AI type** | AI-enabled detection tool concepts (Day 3); chat assistant (Day 6, optional) |
| **No-AI alternative** | Printed AI responses |

## Objectives

Students will be able to:

- identify automated detection tools: log analysis, NIDS (detect and alert), NIPS (detect and block), and SIEM (collect, correlate, alert analysts) (3.5.A)
- explain how organizations use AI to enhance detection and response: too many logs for people, AI models that classify activity, probability outputs, and threshold tradeoffs (3.5.B)
- determine a detection method (signature, anomaly or hybrid) by traffic volume, consistency and sensitivity (3.5.C)
- evaluate the impact of a detection method: speed, cost, false positives and alert fatigue, false negatives (3.5.D)
- apply detection techniques to logs and packet captures: evil twins (duplicate SSIDs), jamming, ARP poisoning (duplicate MACs; check the gateway's ARP table), MAC flooding (check the switch MAC table), DNS poisoning cues, Smurf (an ICMP surge to broadcast), and indicators of compromise (3.5.E)

## Materials

- Packet captures and logs **recorded by the teacher on the isolated lab network** (including simulated ARP and ICMP anomalies), plus made-up SIEM alert summaries
- Wireshark on lab workstations
- MikroTik ARP and bridge host tables (`/ip arp print`, `/interface bridge host print`)

## Attack-lab safety

- **Authorization:** students analyze evidence. Any attack traffic in the captures was simulated by the teacher, in the isolated lab only.
- **Isolation and data:** captures and logs stay in the class folder and never go to an outside AI tool.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Tools (3.5.A) | Compare NIDS, NIPS and SIEM: what each sees, what each does, and who acts on the alerts. |
| 2 | Choosing methods (3.5.C, 3.5.D) | Signature vs. anomaly vs. hybrid; match methods to 4 organization cards and evaluate the impact of each choice. |
| 3 | AI in detection (3.5.B) | Logs vs. analyst capacity; AI models that classify activity and output probabilities; thresholds (preview of Lab 3B). Connect to the AP Networking anomaly lab for students who took it. |
| 4–5 | Evidence (3.5.E) | In the lab captures: find duplicate MAC addresses in ARP replies (ARP poisoning), an ICMP surge to a broadcast address (Smurf), a duplicate SSID in a wireless survey (evil twin), and an unauthorized scan. Check the lab router's ARP table and the switch's host table. Write findings with evidence. |
| 6 | Indicators of compromise | Sort made-up SIEM alerts into IoC types (EK 3.5.E.7). Optional: ask the chat assistant to summarize **redacted, made-up** alert text, then verify its summary against the evidence. |

## Assessment

The method choices and the evidence findings (formative). SEC-5 is assessed in Lab 3B.

## Accessibility and print

Capture excerpts are printed with highlighted packets. Students can pair-read the Wireshark screens.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u3-5) (sign-in required).

Record the captures ahead of time on the isolated lab. Students don't generate attack traffic.
