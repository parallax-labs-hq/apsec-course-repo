# Lab 1 · Spot the AI-Enabled Attack

| | |
|---|---|
| **Unit** | 1 · Introduction to Security |
| **Duration** | 2 periods (after Lesson 1.5) |
| **CB topics / skills** | 1.1, 1.4 (LO 1.4.A, 1.4.B); Scenario 1D; skills 1.A, 1.B, 2.A, 2.B |
| **AI targets** | [SEC-2](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-2--recognize-ai-enabled-attacks-cb) — **assessed** ([rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-2--recognize-ai-enabled-attacks)) |
| **AI type** | None for students. A teacher-prepared evidence packet. |
| **No-AI alternative** | Not needed (no student AI use) |

## Goal

Students review a set of messages, recordings and events from a fictional company, flag likely AI-enabled attacks with specific reasons, and write a protection plan that doesn't depend on spotting the fake.

## Attack-lab safety

- **Authorization:** analysis only. Nothing is sent, called or attacked.
- **Isolation:** the evidence packet stays in the class folder.
- **Consent:** every voice and image is synthetic (fictional people, teacher-made) or a public example already labeled as fake. No real person's identity is used.

## Setup (teacher)

**Answer key:** sample answers and rubric-level samples for this lab are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u1-lab1) (sign-in required).

Prepare an evidence packet for a fictional company, *Harbor Supply Co.*, with 10–12 items:

- 4 emails: 2 AI-written phishing messages (perfect grammar, personalized from the company's public profile), 1 ordinary phishing message, 1 legitimate message
- 2 voice messages: 1 synthetic "CEO" asking finance for an urgent wire transfer; 1 real-sounding but legitimate request that follows the normal approval process
- 1 video-call transcript in which "IT support" asks for an MFA code
- A log showing many attempts against a chatbot to reveal its hidden instructions (prompt extraction)
- A report that the company's FAQ bot is repeating a false return policy (possible data poisoning)
- 1–2 harmless items (a newsletter, a real vendor invoice)

## Steps (student)

**Day 1 · Analyze**

1. For each item: is it a likely attack? If so, is it AI-enabled, and which kind (EK 1.4.A)?
2. Give **specific reasons that don't rely on "it sounds fake":** the request breaks normal process; urgency or secrecy; a channel that doesn't match; personal details an attacker could have gathered through AI reconnaissance; a request for a code.
3. Rate each item's risk (likelihood and impact).

**Day 2 · Protect**

4. Write Harbor Supply's protection plan (EK 1.4.B), with protections that work **even when the fake is perfect:** call-back verification on known numbers, code words for high-stakes requests, MFA and never sharing codes, approval rules for payments, staff training, and limits on what the company's chatbot can reveal or say.
5. **Reflect:** why must a protection plan for AI-enabled attacks not depend on people detecting the fake?

## Record

| Item | Attack? (Y/N) | AI-enabled type | Specific reasons | Risk |
|---|---|---|---|---|

## Assessment

Score with the **SEC-2 rubric**. **Proficient:** flags AI-enabled attacks with specific reasons and plans protections that don't depend on spotting the fake (verification callbacks, code words, training). **Advanced:** designs awareness training or a policy others could use, and tests it.
