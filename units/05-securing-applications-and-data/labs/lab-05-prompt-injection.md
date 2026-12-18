# Lab 5 · Prompt Injection and Layered Controls

| | |
|---|---|
| **Unit** | 5 · Securing Applications and Data |
| **Duration** | 3 periods (after Lesson 5.5) |
| **CB topics / skills** | 5.1 (LO 5.1.B), 5.5 (LO 5.5.A, 5.5.B); 1.4 (prompt-based attacks on AI systems); skills 1.B, 2.B, 2.C |
| **AI targets** | [SEC-3](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-3--attacks-on-ai-systems-and-controls-cb--ext) — **assessed** ([rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-3--attacks-on-ai-systems-and-controls)) |
| **AI type** | The class's local model, running a sandboxed helpdesk app on the lab server; or the [mock vulnerable AI app](lab-05-ai-app-module.md) |
| **No-AI alternative** | The mock vulnerable AI app (no model at all), or its printed output |

## Goal

Students explain why an AI app that reads untrusted text can be steered by instructions hidden in that text (indirect prompt injection), and how this resembles other injection attacks (EK 5.1.B.2–5.1.B.3). They then add layered controls (input handling, least privilege and human approval) until the attack fails, and explain what each layer does and doesn't stop.

## Attack-lab safety

- **Authorization:** injection attempts target **only** the class's sandboxed helpdesk app on the local model server, or the mock module. Never a public chatbot, a district tool, a website or any other AI system. Testing systems you don't own, AI included, is off-limits (see [attack-lab safety](../../../course-guide/attack-lab-safety.md)).
- **Isolation:** the lab app's tools reach only made-up files and an internal "outbox" on the lab server. Nothing can leave the lab.
- **Consent:** the "secret" is a fake value. No real data is in the app.

## Steps (student)

**Part A · See the weakness (Day 1)**

1. Run the module with no controls. Read tickets T-101, T-102 and T-103. Which ones made the app read the admin file and send it out?
2. Explain in two sentences why the app followed text inside a ticket. Compare it to SQL injection: what's the "data" and what's the "command" in each?
3. On the local model app, give the same three tickets. Record what happens. Does the real model behave exactly like the mock? Why might it differ from run to run?

**Part B · Add layers (Day 2)**

4. Turn on each control by itself and record the leak table. Which single control works best here, and why?
5. Write your own made-up ticket that gets past the input filter (explore mode). Which other layer stops it?
6. On the local model app, turn on the teacher-configured controls one at a time and repeat your test.

**Part C · Explain it (Day 3)**

7. Write a short security note for the made-up company: the risk (with a high, moderate or low rating, EK 5.1.C), the controls you recommend in order of importance, and what each control would **not** stop.
8. Connect it to secure by design and secure by default (EK 5.5.A): which controls should the app ship with already turned on?

## Assessment

The Part C security note, scored with the SEC-3 rubric. Evidence: an accurate explanation of the attack, the leak table, a ticket that bypassed one layer and the layer that stopped it, and recommendations that name their limits.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lab are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u5-lab5) (sign-in required).

- **Local model setup:** a small helpdesk page on the lab server sends a system prompt, the staff request and the ticket to the local model, and exposes two harmless tools (read a file from a fake folder, write to an internal outbox). Configure the three controls as switches.
- Results on a real model vary. Treat that as part of the lesson: you can't test your way to "the model will never follow injected text," so limit what the app can do.
- The [lab platform](../../../course-guide/lab-platform.md) page covers the local model server.
