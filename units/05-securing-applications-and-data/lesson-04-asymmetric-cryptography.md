# Lesson 5.4 · Asymmetric Cryptography

| | |
|---|---|
| **Unit** | 5 · Securing Applications and Data |
| **Duration** | 5 periods |
| **CB topic** | 5.4 — LO 5.4.A, 5.4.B, 5.4.C |
| **Skills** | 2.A, 2.B, 2.D, 4.A |
| **AI targets** | None |
| **AI type** | None |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- determine which key to use when sending or receiving encrypted data: encrypt with the receiver's public key; only the receiver's private key decrypts (5.4.A)
- explain why key length affects security: an n-bit key has 2ⁿ possible keys, guessing takes about half on average, recommended lengths rise over time, and lengths compare only within one algorithm (5.4.B)
- apply asymmetric encryption (RSA) with OpenSSL to generate a key pair and encrypt and decrypt a file (5.4.C)

## Materials

- Linux lab VMs with OpenSSL; padlock-and-key props for Day 1
- Partner pairs for key exchange

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | The key-sharing problem (5.4.A) | Padlock demo: hand out open padlocks (public keys), keep the keys (private). Who can lock? Who can open? |
| 2 | Key length (5.4.B) | Compute 2ⁿ for several lengths; average guesses; why recommendations grow; why comparing RSA and AES lengths directly is misleading. |
| 3–4 | RSA with OpenSSL (5.4.C) | Generate a key pair, share only the public key with a partner, exchange encrypted made-up messages, and decrypt. What happens if you try to decrypt with the wrong key? What if a private key leaks (EK 5.4.A.3)? |
| 5 | Review | Digital signatures and certificates in one picture (EK 5.4.C.1). AP Classroom Topic 5.4 questions. Scenario 5B extends this. |

## Assessment

Key-exchange evidence and a short explanation of which key does what (formative).

## Accessibility and print

Command cards; the padlock model works without devices.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u5-4) (sign-in required).

Private keys stay in each student's lab account and are deleted at the end of the unit.
