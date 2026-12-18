# Lesson 4.1 · Device Vulnerabilities and Attacks

| | |
|---|---|
| **Unit** | 4 · Securing Devices |
| **Duration** | 6 periods |
| **CB topic** | 4.1 — LO 4.1.A, 4.1.B, 4.1.C, 4.1.D |
| **Skills** | 1.A, 1.B, 1.C, 1.D |
| **AI targets** | [SEC-2](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-2--recognize-ai-enabled-attacks-cb) applied (AI-assisted malware, from Topic 1.4) |
| **AI type** | None |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- identify types of computing devices: servers, personal computers, handheld devices, embedded computers, IoT devices (4.1.A)
- identify malware types: viruses, worms, trojans (including RATs), ransomware, spyware, keyloggers, logic bombs, rootkits, fileless malware (4.1.B)
- explain how adversaries exploit device vulnerabilities: unpatched software, weak authentication, missing BIOS/UEFI passwords, autorun, open ports, missing or misconfigured firewalls, no anti-malware (4.1.C)
- assess and document device risk as high, moderate or low, by the device's criticality and data (4.1.D)

## Materials

- Device cards; malware case files (made-up incidents)
- A target VM in the virtual lab with deliberate weaknesses (unpatched service, open ports, autorun enabled) for a guided inspection

## Attack-lab safety

- **Authorization:** students **inspect** the lab target VM's configuration and list its weaknesses. No real malware is used anywhere in the course. Malware is studied through case files and descriptions only.
- **Isolation:** the target VM is on the internal-only virtual network.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Devices (4.1.A) | Sort device cards, and discuss why embedded and IoT devices are hard to secure. |
| 2 | Malware (4.1.B) | Case files: name each malware type from its behavior. Discuss AI-assisted malware writing (EK 1.4.A.6) and why it raises the volume of attacks without changing the defenses that work. |
| 3–4 | Vulnerabilities (4.1.C) | Guided inspection of the lab target VM: list its open ports, update status, autorun setting, firewall state and anti-malware state. Match each finding to the attack it enables. |
| 5 | Risk (4.1.D) | Rate each finding high, moderate or low, using the CED examples as anchors, and document it. |
| 6 | Review | AP Classroom Topic 4.1 questions. |

## Assessment

Malware identifications and the target VM risk table (formative).

## Accessibility and print

Case files and cards are printable. The inspection steps come as a written checklist.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u4-1) (sign-in required).

Snapshot the target VM. Students' inspection commands are read-only. Any "fixing" waits for Lesson 4.3.
