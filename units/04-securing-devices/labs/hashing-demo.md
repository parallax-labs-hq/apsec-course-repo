# Hashing Demo: Why Passwords Are Stored as Salted Hashes

A short Python script for [Lesson 4.2](../lesson-02-authentication.md). It runs offline with Python 3 and no extra packages, and it uses **only made-up passwords for made-up users**.

It shows that a hash is a fixed-length, repeatable fingerprint (EK 4.2.A.1–4.2.A.3). Unsalted, identical passwords give identical hashes, and a precomputed table of common-password hashes (the idea behind rainbow tables, EK 4.2.B.7) finds them instantly. With a unique random salt per user (EK 4.2.A.6), the same table finds nothing.

```python
"""hash_demo.py: why passwords are stored as salted hashes (Lesson 4.2).

Uses ONLY made-up passwords for made-up users. It shows:
  1. A hash is a fixed-length fingerprint, and the same input gives the same hash.
  2. Unsalted: identical passwords give identical hashes, and a precomputed
     table (like a rainbow table) of common-password hashes finds them instantly.
  3. Salted: each user gets a random salt, so identical passwords give different
     hashes and the precomputed table no longer matches anything.

Run:  python hash_demo.py
"""
import hashlib
import secrets

USERS = {  # made-up accounts and made-up passwords
    "avery": "sunshine1",
    "blake": "Tr0mb0ne!Kite-Harbor-42",
    "casey": "sunshine1",
    "devon": "password123",
}
COMMON = ["123456", "password123", "sunshine1", "qwerty", "letmein"]  # a tiny "common passwords" list


def sha256(text):
    return hashlib.sha256(text.encode()).hexdigest()


print("1) Fixed length and repeatable")
for word in ["a", "sunshine1", "a much longer passphrase with many words"]:
    print(f"   {word!r:45} -> {sha256(word)[:16]}... ({len(sha256(word))} hex chars)")

print("\n2) Unsalted storage")
unsalted = {user: sha256(pw) for user, pw in USERS.items()}
table = {sha256(pw): pw for pw in COMMON}  # precomputed once, reused forever
for user, h in unsalted.items():
    found = table.get(h)
    print(f"   {user:6} {h[:16]}...  lookup: {'FOUND ' + repr(found) if found else 'not in table'}")

print("\n3) Salted storage (a random salt per user)")
salted = {}
for user, pw in USERS.items():
    salt = secrets.token_hex(8)
    salted[user] = (salt, sha256(salt + pw))
for user, (salt, h) in salted.items():
    found = table.get(h)
    print(f"   {user:6} salt={salt} {h[:16]}...  lookup: {'FOUND' if found else 'not in table'}")

print("\nNotice: avery and casey share a password. Unsalted, their hashes match;")
print("salted, they don't. The long, unusual passphrase was never in the table either way.")
```

## What students should see

Unsalted, *avery* and *casey* have the same hash (they share a password), and the common-password table finds 3 of the 4 accounts. Salted, all four hashes are different and the table finds none. The long, unusual passphrase is never found. (The salts are random, so the salted hashes change on every run. That's expected.)

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lab are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u4-hash) (sign-in required).

- SHA-256 is used here because it's easy to see. Real systems store passwords with **slow, salted password-hashing functions** designed to make offline guessing expensive. Mention this so students don't think plain SHA-256 is enough.
- Students don't run password-cracking tools against any real account or system. The "table" is five made-up common passwords.
- Compare hashes with `sha256sum` (Linux) or `Get-FileHash` (PowerShell) on a made-up text file. The same tools come back for file integrity in Lesson 5.6.
