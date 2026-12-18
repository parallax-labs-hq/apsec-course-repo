# Lesson 5.3 · Protecting Stored Data with Cryptography

| | |
|---|---|
| **Unit** | 5 · Securing Applications and Data |
| **Duration** | 5 periods |
| **CB topic** | 5.3 — LO 5.3.A, 5.3.B |
| **Skills** | 2.A, 2.B, 2.D |
| **AI targets** | None |
| **AI type** | None |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- explain how encryption protects files: plaintext, key, ciphertext, keyspace, symmetric vs. asymmetric, block vs. stream ciphers (5.3.A)
- apply symmetric encryption (AES) to encrypt and decrypt a file with OpenSSL (5.3.B)

## Materials

- Linux lab VMs with OpenSSL; made-up text files
- Paper cipher wheels for Day 1

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Vocabulary (5.3.A.1–5.3.A.2) | Caesar cipher on paper: plaintext, key, ciphertext. Why is a 26-key cipher weak? |
| 2 | Keyspace (5.3.A.3–5.3.A.5) | Count keyspaces and estimate brute-force time; block vs. stream ciphers. |
| 3–4 | AES with OpenSSL (5.3.B) | Encrypt and decrypt a made-up file with AES using a password; inspect the ciphertext; try a wrong password; compare file sizes. Where does AES protect students every day (Wi-Fi, HTTPS, disk encryption)? |
| 5 | Review | AP Classroom Topic 5.3 questions. |

## Assessment

The encrypt/decrypt evidence and keyspace calculations (formative).

## Accessibility and print

A command reference card. The keyspace activity works with a calculator.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u5-3) (sign-in required).

Students use made-up files and class-practice passwords only, never a real password.
