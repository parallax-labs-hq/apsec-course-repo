# Lab 3B · Set the Threshold: AI Threat Detection

| | |
|---|---|
| **Unit** | 3 · Securing Networks |
| **Duration** | 2 periods (after Lesson 3.5) |
| **CB topics / skills** | 3.5 (LO 3.5.B; EK 3.5.B.1–3.5.B.4; LO 3.5.D); skills 3.B, 3.C |
| **AI targets** | [SEC-5](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-5--ai-threat-detection-and-alert-thresholds-cb) — **assessed** ([rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-5--ai-threat-detection-and-alert-thresholds)) |
| **AI type** | AI-enabled detection tool output (scored events), analyzed with the [threshold tool](lab-03b-threshold-tool.md) |
| **No-AI alternative** | A printed table of the 200 scored events with tally sheets |

## Goal

Students explain what an AI detection score means, choose an alert threshold for a stated organization, count the missed attacks and false alarms it produces, and defend the choice.

## Attack-lab safety

- **Authorization and isolation:** analysis of made-up scored events only. No live traffic.
- **Consent:** no real people's data.

## Steps (student)

**Part A · What does a score mean? (Day 1)**

1. An AI model scored event E042 at 0.83. In your own words: what does the model think, and what does it **not** know for sure? (EK 3.5.B.2–3.5.B.3.)
2. Sort the events by score. Where do most harmless events sit? Where would you expect most attacks?
3. Predict what happens to missed attacks and false alarms as the threshold rises (EK 3.5.B.4).

**Part B · Choose and defend (Days 1–2)**

4. Your teacher gives you the full events file. Run `python threshold_lab.py table`, or use the printed table with the answer column revealed.
5. Your organization card (from the teacher) is one of: a hospital with a 24/7 security team; a small business with one part-time IT person; a school district at night with no staff on duty. Choose a threshold.
6. Report the alerts, attacks caught, attacks missed and false alarms at your threshold.
7. Defend the choice: the cost of a missed attack vs. the cost of alert fatigue for **this** organization. Which other control would you add to cover what the threshold misses (for example, a signature-based NIDS, Lesson 3.5)?
8. **Advanced:** recommend different thresholds for different assets or times (for example, the records server vs. the guest Wi-Fi; school hours vs. overnight), with reasons.

## Record

| Organization | Threshold | Alerts | Caught | Missed | False alarms | Why this threshold |
|---|---|---|---|---|---|---|

## Assessment

Score with the **SEC-5 rubric**. **Proficient:** explains probabilistic detection scores, sets a threshold for a scenario, counts the missed attacks and false alarms, and defends the choice. **Advanced:** recommends different thresholds for different assets or times.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lab are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u3-lab3b) (sign-in required).

The data files, the script that makes them and the expected-output key are on the [instructor site](https://instructor.parallax-labs.org/apsec/lab-03b-threshold/) (sign-in required).
