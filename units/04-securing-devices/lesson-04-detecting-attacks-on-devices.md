# Lesson 4.4 · Detecting Attacks on Devices

| | |
|---|---|
| **Unit** | 4 · Securing Devices |
| **Duration** | 6 periods |
| **CB topic** | 4.4 — LO 4.4.A, 4.4.B, 4.4.C, 4.4.D |
| **Skills** | 3.A, 3.B, 3.C, 3.D |
| **AI targets** | [SEC-4](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-4--use-ai-in-cyber-defense-cb) and [SEC-5](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-5--ai-threat-detection-and-alert-thresholds-cb) applied |
| **AI type** | Chat assistant or local model (Day 5, on redacted, made-up log excerpts) |
| **No-AI alternative** | A printed AI log summary to verify |

## Objectives

Students will be able to:

- explain how to detect attacks against devices: system and authentication logs; host-based, file-based and behavior-based indicators of compromise (4.4.A)
- determine detection controls for a device, weighing performance (embedded devices may not run detection), cost (EDR) and criticality (hybrid detection for critical devices) (4.4.B)
- evaluate the impact of a device detection method: speed, false positives, evasion, and device-level detection as the last line (4.4.C)
- identify password-attack indicators in logs: an online attack on one user, logins from unexpected places or times, spraying, credential stuffing; and explain why offline attacks can't be seen in logs (4.4.D)

## Materials

- Made-up authentication log files (Linux auth log and Windows security event style) with planted patterns: one online attack, one spraying burst, one credential-stuffing run, one unusual-hour login, plus normal noise
- Device cards for the detection-choice activity

## Attack-lab safety

- Logs are made up or generated on the isolated lab. They stay in the class folder.
- Day 5 AI use: only short, made-up excerpts (fictional usernames and lab-range addresses), or the local model.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Logs and IoCs (4.4.A) | The types of indicators; sort 15 made-up IoCs by type. |
| 2 | Choosing detection (4.4.B, 4.4.C) | Device cards (a smart thermostat, a nurse's workstation, a payment server): choose detection, and evaluate its performance, cost, false positives and evasion. |
| 3–4 | Password-attack indicators (4.4.D) | Analyze the made-up auth logs (`grep`, `tail`, sorting by IP and user, or spreadsheet filtering). Find each planted pattern and write findings with evidence and recommended actions (forced resets, MFA, blocking IPs). |
| 5 | AI as a log assistant (SEC-4) | Give the AI a short made-up excerpt and ask what it sees. Verify every claim against the log; mark it confirmed, rejected or needs evidence. Where did the AI over-call or miss? |
| 6 | Review | Why offline attacks leave no login trace (EK 4.4.D.5); AP Classroom Topic 4.4 questions. |

## Assessment

The log findings and the AI verification (formative; SEC-4 evidence). Scenario 4C builds on this.

## Accessibility and print

Logs are printed with line numbers. Students can filter in a spreadsheet instead of on the command line.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u4-4) (sign-in required).

Build each log file so every pattern has clear evidence plus one ambiguous case. Discuss the ambiguous case in terms of thresholds (SEC-5).
