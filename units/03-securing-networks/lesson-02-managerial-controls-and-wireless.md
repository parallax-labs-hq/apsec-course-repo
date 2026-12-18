# Lesson 3.2 · Protecting Networks: Managerial Controls and Wireless Security

| | |
|---|---|
| **Unit** | 3 · Securing Networks |
| **Duration** | 4 periods |
| **CB topic** | 3.2 — LO 3.2.A, 3.2.B |
| **Skills** | 2.A, 2.B, 2.D |
| **AI targets** | None |
| **AI type** | None |
| **No-AI alternative** | Not needed |

## Objectives

Students will be able to:

- identify managerial controls for network security: router, switch, VPN and wireless policies (centralized authentication, disabling unneeded services, port security and MAC filtering, VPN role limits and strong authentication, EAP authentication and strong AES encryption) (3.2.A)
- configure wireless security features: beacon behavior, limiting signal strength and direction, strong encryption (WPA3 strongest; WEP, WPS and original WPA insecure), MAC filtering and user authentication (3.2.B)

## Materials

- A lab MikroTik access point per team (or a RouterOS VM for the walkthrough)
- Policy templates

## Attack-lab safety

- **Authorization:** configure only your team's lab access point.
- **Isolation:** lab-only SSIDs, low transmit power, off at the end of class.

## Sequence

| Day | Focus | Activities |
|---|---|---|
| 1 | Network policies (3.2.A) | Write a router, switch and wireless policy for a made-up company, using the EK requirements. |
| 2 | Wireless settings (3.2.B) | Concept review: why WEP, WPS and WPA are insecure; what WPA3 adds; signal containment. |
| 3 | Configure | On the team access point: WPA3 (or WPA2/WPA3), a strong passphrase, WPS off, a reduced transmit power, an approved-device list, and a hidden SSID if the policy calls for it (discuss what hiding does and doesn't protect). Document each setting. |
| 4 | Verify and audit | Peer audit against the policy; fix and re-verify; AP Classroom Topic 3.2 questions. |

## Assessment

The policies, the access point configuration and the peer audit (formative).

## Accessibility and print

Policy templates and configuration checklists are printable.

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lesson are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u3-2) (sign-in required).

Exact menus depend on the RouterOS version and wireless package. Test the walkthrough on your hardware first. Students who took AP Networking will recognize these steps; push them on the policy reasoning.
