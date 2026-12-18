# Lesson 5.2 · Managerial Controls and Access Controls

| | |
|---|---|
| **Unit** | 5 · Securing Applications and Data |
| **Duration** | 7 periods |
| **CB topic** | 5.2 — LO 5.2.A, 5.2.B, 5.2.C, 5.2.D |
| **Skills** | 2.A, 2.B, 2.C, 2.D |
| **AI targets** | [SEC-6](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-6--law-policy-and-recommending-ai-for-security-ext) applied (data laws and the data students may give an AI tool) |
| **AI type** | None |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- explain how a data's state (at rest, in transit, in use) and classification affect its protection, including regulated data such as PII, PHI and payment card data (5.2.A)
- identify managerial controls: cryptography policy and web application security policy (5.2.B)
- determine an access control model: role-based, rule-based, discretionary, mandatory (including Bell-LaPadula), and least privilege (5.2.C)
- configure Linux access controls with `ls -l`, `getfacl` and `chmod` (numeric and symbolic) (5.2.D)

## Materials

- A Linux lab VM with made-up users, groups and folders
- Data classification cards; access-model scenario cards

## Attack-lab safety

Configuration only on the assigned lab VM, restored from a snapshot afterward. Files contain made-up data.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | States and classification (5.2.A) | Sort data cards by state and classification. Which laws govern student records, health data and card numbers? Connect to the course AI rule: regulated or personal data never goes into an outside AI tool. |
| 2 | Policies (5.2.B) | Draft a one-page cryptography policy and a web application security policy for a made-up company. |
| 3 | Access models (5.2.C) | Scenario cards: which model fits a hospital, a military archive, a shared class folder, an after-hours lockout? Bell-LaPadula "no read up, no write down." |
| 4 | Least privilege | Revisit Lesson 4.1's admin-rights case and the AI app in Lab 5's preview: what's the least access each needs? |
| 5–6 | Linux permissions (5.2.D) | `ls -l` and `getfacl` on the lab VM; set permissions with `chmod` numeric (`750`) and symbolic (`g+r`, `o-rwx`) to match a written access plan. Verify by switching to test users. |
| 7 | Review | AP Classroom Topic 5.2 questions. Scenario 5A builds on Days 5–6. |

## Assessment

The access-model choices with reasons and the verified permission plan (formative).

## Accessibility and print

A numeric/symbolic `chmod` reference card is provided. Permission plans can be done on paper first.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u5-2) (sign-in required).

Give each student a different access plan so verification can't be copied.
