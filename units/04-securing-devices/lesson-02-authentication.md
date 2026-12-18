# Lesson 4.2 · Authentication

| | |
|---|---|
| **Unit** | 4 · Securing Devices |
| **Duration** | 7 periods |
| **CB topic** | 4.2 — LO 4.2.A, 4.2.B, 4.2.C, 4.2.D |
| **Skills** | 1.A, 1.B, 2.A, 2.D |
| **AI targets** | None |
| **AI type** | None |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- explain why passwords are stored as hashes: fixed-length, repeatable outputs; collision and pre-image resistance; deprecated functions (MD5, SHA-1); and unique random salts (4.2.A)
- explain how password attacks exploit vulnerabilities: online vs. offline attacks, password reuse, spraying, credential stuffing, brute force and dictionary attacks, rainbow tables against unsalted hashes (4.2.B)
- determine the type of authentication used: knowledge, possession, biometric and location factors; MFA as two or more different factors (4.2.C)
- configure login settings to make a device more secure: complexity, minimum length, maximum age (noting that some standards discourage forced periodic changes), history, lockout (4.2.D)

## Materials

- The [hashing demo](labs/hashing-demo.md) (made-up passwords only)
- A Linux or Windows lab VM where students configure local password and lockout policy
- Authentication factor scenario cards

## Attack-lab safety

- **Authorization:** the hashing demo uses made-up passwords for made-up users. Students don't run password-cracking tools against any account, file or system, and **never** use a real password in class.
- **Isolation:** policy configuration happens only on the assigned lab VM, restored from a snapshot afterward.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Hashes (4.2.A) | Run part 1 of the hashing demo. Hash a made-up file with `sha256sum` or `Get-FileHash`, change one character, and compare. Why MD5 and SHA-1 are deprecated. |
| 2 | Salt (4.2.A) | Parts 2–3 of the demo: identical passwords, identical unsalted hashes; salts break precomputed tables. |
| 3 | Attacks (4.2.B) | Online vs. offline; spraying, stuffing, reuse; dictionary vs. brute force; rainbow tables. Why offline attacks bypass lockouts. Discuss these as concepts, with no tools run. |
| 4 | Factors (4.2.C) | Classify 12 login methods by factor; which are real MFA (two different factors) and which aren't (two passwords)? |
| 5–6 | Login settings (4.2.D) | On the lab VM, configure a local password policy (length, complexity, history) and an account lockout policy to match a written company policy. Verify with a test account. Discuss the guidance on forced periodic changes. |
| 7 | Review | AP Classroom Topic 4.2 questions. |

## Assessment

The demo explanations, factor classifications and the configured policy with verification (formative). Scenario 4B extends this.

## Accessibility and print

The demo output is printed. Policy steps come as a checklist.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u4-2) (sign-in required).

Emphasize defenses: long unique passphrases, password managers, MFA, salted slow hashes, and lockouts against online attacks.
