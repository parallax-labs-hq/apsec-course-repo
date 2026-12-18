# Lesson 5.5 · Protecting Applications

| | |
|---|---|
| **Unit** | 5 · Securing Applications and Data |
| **Duration** | 4 periods (then [Lab 5](labs/lab-05-prompt-injection.md), 3 periods) |
| **CB topic** | 5.5 — LO 5.5.A, 5.5.B |
| **Skills** | 2.A, 2.B, 2.C |
| **AI targets** | [SEC-3](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-3--attacks-on-ai-systems-and-controls-cb--ext) developed |
| **AI type** | None in the lesson; Lab 5 uses the local model or the mock app |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- identify the secure by design and secure by default principles: security in every phase, ownership of customer security outcomes, transparency and accountability, leadership that prioritizes security, and protections turned on out of the box (5.5.A)
- explain how input sanitization protects applications by validating input and removing or rejecting dangerous characters, against SQL injection, XSS and directory traversal (5.5.B)
- explain why input filtering alone can't fully protect an AI app, and which other controls apply (SEC-3)

## Materials

- The practice web app from Lesson 5.1, with a "fixed" version that validates input
- Product cards (a smart doorbell, a school app, an AI helpdesk app) for secure-by-default review

## Attack-lab safety

The same as Lesson 5.1: practice app container only, internal-only network, reset after class.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Secure by design and by default (5.5.A) | Review the product cards: which security features ship turned off? Rewrite each product's defaults. |
| 2–3 | Input sanitization (5.5.B) | Re-run Lesson 5.1's harmless test inputs against the fixed practice app. For each, identify the validation that blocked it. Write allow-list rules for three input fields. |
| 4 | Why AI apps are harder | In a normal app, code and data can be kept separate (parameterized queries). In an AI app, instructions and data arrive as the same kind of text, so filters can't fully separate them. Introduce least privilege for AI tools and human approval. |

## Assessment

The default rewrites and the allow-list rules (formative). SEC-3 is assessed in Lab 5.

## Accessibility and print

Cards and rule templates are printable.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u5-5) (sign-in required).

Point out that secure by default for an AI app means its tools start with the smallest permissions, which students will see work in Lab 5.
