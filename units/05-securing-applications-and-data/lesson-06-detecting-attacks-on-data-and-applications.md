# Lesson 5.6 · Detecting Attacks on Data and Applications

| | |
|---|---|
| **Unit** | 5 · Securing Applications and Data |
| **Duration** | 5 periods |
| **CB topic** | 5.6 — LO 5.6.A, 5.6.B, 5.6.C, 5.6.D, 5.6.E |
| **Skills** | 3.A, 3.B, 3.C, 3.D |
| **AI targets** | [SEC-4](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-4--use-ai-in-cyber-defense-cb) applied |
| **AI type** | Chat assistant or local model (Day 4, on a short made-up log excerpt) |
| **No-AI alternative** | A printed AI log summary to verify |

## Objectives

Students will be able to:

- explain how to detect attacks on data: access logging and review, honeypot files, hash checks (5.6.A)
- determine detection controls by cost, data sensitivity and legal requirements (5.6.B)
- evaluate detection methods: speed, real-time vs. after the fact, and false negatives (5.6.C)
- identify whether a file was altered by verifying its hash (`sha256sum`, `Get-FileHash`, `shasum -a 256`) (5.6.D)
- identify SQL injection, XSS, buffer overflow and directory traversal in web server logs (5.6.E)

## Materials

- Made-up web server access logs with planted patterns (quotes and `OR 1=1`, `<script>` tags, very long query strings, `../` sequences) plus normal traffic
- A folder of made-up files with a recorded hash list; one file has been changed
- [Finding-verification log](../../handouts/finding-verification-log.md)

## Attack-lab safety

Logs and files are made up. Day 4 AI use: only a short made-up excerpt, or the local model.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Detecting attacks on data (5.6.A–5.6.C) | Honeypot files, logging and hashes: what each catches, how fast, and what each misses (theft without changes; attackers who never touch the honeypot). Choose controls for a clinic, a bakery and a bank. |
| 2 | Hash checks (5.6.D) | Hash every file in the folder and compare to the recorded list. Which file changed? (Same tools as the Lesson 4.2 [hashing demo](../04-securing-devices/labs/hashing-demo.md).) |
| 3 | Reading web logs (5.6.E) | Find each planted application attack in the access log, name it, and cite the line as evidence. |
| 4 | AI as a log assistant (SEC-4) | Ask the AI what it sees in a short made-up excerpt. Verify every claim against the log: confirmed, rejected or needs evidence. |
| 5 | Review | AP Classroom Topic 5.6 questions and the Unit 5 progress check. |

## Assessment

The hash check, the log findings and the verification log (formative; SEC-4 evidence).

## Accessibility and print

Logs are printed with line numbers; spreadsheet filtering is an option.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u5-6) (sign-in required).

Include one tricky normal line (a search for "O'Brien" with a quote) so students learn that one indicator isn't proof.
