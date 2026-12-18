# Lab 3A · AI Reviews Our Firewall

| | |
|---|---|
| **Unit** | 3 · Securing Networks |
| **Duration** | 2 periods (after Lesson 3.4) |
| **CB topics / skills** | 1.5 (EK 1.5.A.1), 3.4 (LO 3.4.B–3.4.D); skills 2.B, 2.D, 3.D |
| **AI targets** | [SEC-4](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-4--use-ai-in-cyber-defense-cb) — **assessed** ([rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-4--use-ai-in-cyber-defense)) |
| **AI type** | Chat assistant (district-provisioned) with the teacher's made-up rule set, **or** the local model on the lab server |
| **No-AI alternative** | A printed AI review of the same rule set. Students still verify every finding. |

## Goal

Students have AI review a firewall rule set, verify every finding on lab equipment, and record each one as confirmed, rejected or needs evidence. They explain why a person must review AI security findings.

## Attack-lab safety

- **Authorization:** testing happens only on the team's lab MikroTik router or RouterOS VM, with the teacher's rule set loaded.
- **Isolation:** the isolated lab network, with the Internet gateway off. Test traffic goes only between lab VMs.
- **Data:** the rule set the teacher gives you is made up (lab addresses only). Your own team's exported configuration doesn't go to an outside AI tool. Use the local model for that.

## Setup (teacher)

**Answer key:** sample answers and rubric-level samples for this lab are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u3-lab3a) (sign-in required).

Prepare a made-up RouterOS firewall rule set for a small lab network (a server segment, a staff segment, a guest segment) with **5 planted issues:**

1. An "allow everything from anywhere" rule above the specific rules (it shadows them)
2. Management access (SSH/Winbox) open to the guest segment
3. A deny rule for guest-to-server traffic placed **after** a broad allow, so it never matches
4. A rule allowing an old, insecure service that isn't needed
5. No final default-deny rule on the forward chain

Also include 1–2 rules that are fine but look odd, to tempt false findings. Load the rule set into a RouterOS VM snapshot for each team.

## Steps (student)

1. **Read it yourself first (Day 1):** translate each rule into plain English. Note anything you think is wrong.
2. **AI review:** ask the AI to review the rule set for security problems and suggest fixes.
3. **Verify each finding:** on the RouterOS VM, test it. Send test traffic between lab VMs (for example, try SSH from the guest VM; check the rule counters with `/ip firewall filter print stats`). Record it in the [finding-verification log](../../../handouts/finding-verification-log.md) as **confirmed**, **rejected** (a false finding) or **needs evidence**.
4. **Fix (Day 2):** apply only the confirmed fixes, in a sensible order, and retest.
5. **Score the AI:** how many of the 5 planted issues did it find? How many false findings did it make? Did you find anything it missed?
6. **Explain:** why does the CED say a security technician must check AI recommendations before applying them (EK 1.5.A.1)?

## Assessment

Score with the **SEC-4 rubric**. **Proficient:** uses AI to review the rules; verifies every finding and records it as confirmed, rejected or needing evidence; explains why human review is required. **Advanced:** measures how accurate the AI's findings were and recommends when to trust it.
