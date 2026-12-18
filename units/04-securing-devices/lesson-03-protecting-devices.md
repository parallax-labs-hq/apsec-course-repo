# Lesson 4.3 · Protecting Devices

| | |
|---|---|
| **Unit** | 4 · Securing Devices |
| **Duration** | 6 periods |
| **CB topic** | 4.3 — LO 4.3.A, 4.3.B, 4.3.C, 4.3.D |
| **Skills** | 2.A, 2.B, 2.C, 2.D |
| **AI targets** | [SEC-4](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-4--use-ai-in-cyber-defense-cb) applied |
| **AI type** | Chat assistant or the local model (Day 5) |
| **No-AI alternative** | A printed AI suggestion for the same host firewall requirements |

## Objectives

Students will be able to:

- identify managerial controls for device security: acceptable use, password and software installation policies (4.3.A)
- explain how anti-malware software makes a device more secure: scheduled scans, signature databases, quarantine and removal (4.3.B)
- explain why keeping the OS and software updated improves security (updates and patches fix known flaws) (4.3.C)
- configure a host-based firewall: ordered rules, inbound and outbound filtering, closing unneeded ports and services (4.3.D)

## Materials

- The lab target VM from Lesson 4.1 (Linux), plus a Windows VM if available
- The industry-standard antivirus test file (a harmless test string that anti-malware tools are designed to detect), provided by the teacher on the lab VM only
- [Finding-verification log](../../handouts/finding-verification-log.md)

## Attack-lab safety

- **Authorization:** harden only your assigned lab VM. The antivirus test file is harmless and stays in the lab.
- **Isolation:** the internal-only virtual network.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Policies (4.3.A) | Write an acceptable use policy and a software installation policy for a made-up office. |
| 2 | Anti-malware (4.3.B) | How signature scanning works. Demo: the scanner flags the harmless test file on the lab VM. What signature-only detection can't catch (connect to fileless malware, EK 4.1.B.3). |
| 3 | Updates (4.3.C) | Check the target VM's update status, apply updates from the lab's local mirror if available, and document the patch level before and after. |
| 4 | Host firewall (4.3.D) | Configure the Linux host firewall (for example, `ufw`): default deny inbound, allow only the needed service, block outbound FTP. Verify from another lab VM. |
| 5 | AI-suggested rules (SEC-4) | Ask the AI for host firewall rules that meet a written requirement (no lab details beyond the requirement). Log each suggestion as confirmed, rejected or needs evidence, after testing on the VM. |
| 6 | Review | Re-inspect the Lesson 4.1 findings: which are fixed? AP Classroom Topic 4.3 questions. |

## Assessment

The policies, the patch record, the host firewall configuration and the verification log (formative; SEC-4 evidence).

## Accessibility and print

Checklists and policy templates are printable.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u4-3) (sign-in required).

Restore the target VM snapshot after each class.
