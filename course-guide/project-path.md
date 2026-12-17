# Project path: AP Cybersecurity as a fully project-based course

Every day of the course is a lab, a project or a campaign a team can run from this
repository and the Vela docs, with no lecture needed. The Vela work runs as
16 campaigns, each one to two weeks long with two to four missions on one
range setup (parallax, 2026-12-15). Lessons in each unit
stay as reading and reference: a campaign's Briefing points to them. The path
covers the full pacing (about 159 days plus exam review and buffer), so a
team of 5 to 8 students can learn the whole course together, in order.

> **Status: DRAFT (2026-12-15).** Every campaign still needs a dry run on
> real gear. The 43 single-topic labs the campaigns came from are kept as
> review material in [vela docs/labs/apcyb/archive](https://github.com/parallax-labs-hq/vela/tree/main/docs/labs/apcyb/archive).

## How a team works

| Role | Does | Rotates |
|---|---|---|
| **Range lead** | Gets the range ready from the setup guides and the campaign's "Range setup" table, runs range plays, resets after each mission | Every mission |
| **Red cell** (up to 4) | Plays the attacker, only from sen-RT1, only inside the campaign's scope | Every unit |
| **Blue cell** (up to 4) | Defends, configures and investigates; the SOC in Vela | Every unit |
| **Scribe** | Keeps the team's evidence log and the AI-use log | Every mission |

A team of 8 splits 4v4 for red and blue missions; a team of 5 runs one red
operator and four defenders. Everyone answers the Briefing and the
Mission questions, and everyone writes their own Debrief.

**Supervision.** A team can set up and run every lab itself, but two
things always need a supervising adult: the sign-off for LIVE monitoring,
and being in the room whenever sen-RT1 runs (the
[attack-lab safety rules](attack-lab-safety.md) and Vela's
[classroom use](https://github.com/parallax-labs-hq/vela/blob/main/docs/classroom-use.md)).
Every student signs the lab agreement before the first hands-on lab.

**Before Unit 1.** The team's station is built and checked with the
[station builds](https://github.com/parallax-labs-hq/vela/blob/main/docs/station-builds.md)
guides (a team that took AP Networking already has one), and everyone has
done [Lab 1: Hello, Vela!](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/lab-01-hello-vela.md).

## Unit 1 · Introduction to Security (16 days)

| Days | Campaign or course item | What the team does | Mode |
|---|---|---|---|
| 1 to 6 | [Campaign 1: Open the SOC](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-01-open-the-soc.md) | Launch the team's security operations center: rules and roles, who attacks and why, and triage at machine speed with an AI helper (missions: Rules of engagement, Threat brief, Machine speed) | TEST + LIVE |
| 7 to 12 | [Campaign 2: Snapgram's bad week](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-02-snapgrams-bad-week.md) | One week of attacks on Snapgram staff: a phishing lure, password guessing and an evil-twin Wi-Fi network, each found in Vela and stopped (missions: Phish in the queue, Who's guessing?, Twin networks) | LIVE |
| 13 to 14 | [AI lab: Spot the AI-enabled attack](../units/01-introduction-to-security/labs/lab-01-spot-the-ai-enabled-attack.md) | Course lab (SEC-2): tell AI-made messages and recordings from real ones and plan verification |  |
| 15 to 16 | Unit 1 check and after-action review | AP Classroom progress check, then the team's after-action review of Unit 1 |  |

## Unit 2 · Securing Spaces (24 days)

| Days | Campaign or course item | What the team does | Mode |
|---|---|---|---|
| 1 to 7 | [Campaign 3: Kill chain and risk](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-03-kill-chain-and-risk.md) | Replay a full attack step by step, then turn what it reached into a risk register with layered controls (missions: Anatomy of an attack, Risk register) | TEST + LIVE |
| 8 to 18 | [Campaign 4: Secure the building](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-04-secure-the-building.md) | Test the lab room's physical security with a consented drill and a planted drop box, build detective controls, then investigate a week of badge logs (missions: Tailgate drill, The drop box, Guard the room, Badge trail) | TEST + LIVE |
| 19 to 22 | [Project: Scenario 2A, Securing Xtensr Labs](../units/02-securing-spaces/projects/scenario-2a-securing-xtensr-labs.md) | The unit project (SEC-1): physical risk report with and without AI |  |
| 23 to 24 | Unit 2 check and after-action review | AP Classroom progress check, then the team's after-action review |  |

## Unit 3 · Securing Networks (34 days)

| Days | Campaign or course item | What the team does | Mode |
|---|---|---|---|
| 1 to 9 | [Campaign 5: Attacks on the wire](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-05-attacks-on-the-wire.md) | Scan the network, poison its address tables, answer with a rogue DHCP and DNS server and flood a switch, catching and stopping each one (missions: Scan before they do, On the path, Wrong answers, Flood tank) | LIVE |
| 10 to 16 | [Campaign 6: Harden the network](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-06-harden-the-network.md) | Write the network policies, then secure the Wi-Fi and build a VPN for remote work, auditing every device against the policy (missions: Write the policy, Shelter Wi-Fi, Remote door) | LIVE |
| 17 to 25 | [Campaign 7: Segment and detect](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-07-segment-and-detect.md) | Split the network into VLANs, write ordered firewall rules for a clinic, then write signature and anomaly detections for what gets through (missions: Three LANs, one hull, Two firewalls for the clinic, Signature or anomaly) | LIVE |
| 26 to 27 | [AI lab: AI reviews our firewall](../units/03-securing-networks/labs/lab-03a-ai-reviews-our-firewall.md) | Course lab (SEC-4): an AI reviews your rule set and you verify every finding |  |
| 28 to 29 | [AI lab: Set the threshold](../units/03-securing-networks/labs/lab-03b-set-the-threshold.md) | Course lab (SEC-5): tune an AI detector's threshold and weigh missed attacks against false alarms |  |
| 30 to 33 | [Project: Scenario 3A, 3B or 3C](../units/03-securing-networks/projects/scenario-3-network-security-choice.md) | The unit project: a full design for one client, built on your labs, with law and policy |  |
| 34 | Unit 3 check | AP Classroom progress check |  |

## Unit 4 · Securing Devices (30 days)

| Days | Campaign or course item | What the team does | Mode |
|---|---|---|---|
| 1 to 8 | [Campaign 8: Know your devices](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-08-know-your-devices.md) | Inventory every device and rate its risk, classify malware by behavior with harmless stand-ins, then assess and harden an IoT controller (missions: Device inventory, Malware zoo, The connected tractor) | LIVE |
| 9 to 14 | [Campaign 9: Patch and harden](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-09-patch-and-harden.md) | Find and patch outdated software through the lab's own package shelf, then audit and harden a Linux host, proving each step with the red cell's scans (missions: Patch day, Harden the host) | LIVE |
| 15 to 20 | [Campaign 10: Prove who you are](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-10-prove-who-you-are.md) | Set password and lockout policy from a written policy, let the red cell crack and guess, then add a second factor and watch a stolen password fail (missions: Lock the door, Second factor) | LIVE |
| 21 to 25 | [Campaign 11: Watch the endpoints](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-11-watch-the-endpoints.md) | Choose and measure detection for three different devices, then investigate a compromised machine from the inside (missions: Endpoint watch, Read the logs) | LIVE + ANIMUS |
| 26 to 29 | [Project: Scenario 4A, 4B or 4C, with free-response practice](../units/04-securing-devices/projects/scenario-4-device-security-choice.md) | The unit project and practice for the exam's Device Security Analysis question |  |
| 30 | Unit 4 check | AP Classroom progress check |  |

## Unit 5 · Securing Applications and Data (40 days)

| Days | Campaign or course item | What the team does | Mode |
|---|---|---|---|
| 1 to 8 | [Campaign 12: Data at rest](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-12-data-at-rest.md) | Read a lost drive, encrypt files and a whole drive, race tiny keys to see why real keys are long, then set least-privilege file permissions with a honeypot file (missions: Lost laptop, Key length race, Need to know) | TEST + LIVE |
| 9 to 14 | [Campaign 13: Trust on the wire](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-13-trust-on-the-wire.md) | Exchange keys and encrypted files and catch a tampered file by its hash, then run a lab certificate authority and spot an on-path attacker's fake certificate (missions: Sealed messages, Certificates) | LIVE |
| 15 to 23 | [Campaign 14: Secure the store](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-14-secure-the-store.md) | Audit WorstBuy's web store for broken access control, attack and fix injection flaws, then fix a small app the right way and hand it to the red cell (missions: Store audit, Clean the inputs, Secure by design sprint) | LIVE |
| 24 to 32 | [Campaign 15: Catch and respond](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-15-catch-and-respond.md) | Set honeypots and hash checks and time them against the red cell, hunt a week of web logs, then run the response to a store breach end to end (missions: Breach response, Tripwires, Log hunt) | LIVE + TEST |
| 33 to 35 | [AI lab: Prompt injection and layered controls](../units/05-securing-applications-and-data/labs/lab-05-prompt-injection.md) | Course lab (SEC-3): attack and defend an AI helpdesk app in the sandbox |  |
| 36 to 39 | [Project: Scenario 5A or 5B](../units/05-securing-applications-and-data/projects/scenario-5-data-security-choice.md) | The unit project: access controls or key exchange for a client, with risk |  |
| 40 | Unit 5 check | AP Classroom progress check |  |

## Unit 6 · After the Exam (15 days)

| Days | Campaign or course item | What the team does | Mode |
|---|---|---|---|
| 1 to 3 | [Project: Law, policy and AI in security work](../units/06-after-the-exam/lesson-01-law-policy-and-ai.md) | Apply privacy law, acceptable use and authorization limits to AI in security work |  |
| 4 to 7 | [Project: Recommend AI for security](../units/06-after-the-exam/lesson-02-ai-security-recommendation.md) | Recommend an AI security tool or policy for an organization (SEC-6) |  |
| 8 to 11 | [Project: AI and cybersecurity careers](../units/06-after-the-exam/lesson-03-ai-and-cybersecurity-careers.md) | Map work roles and plan your next steps (SEC-7) |  |
| 12 to 15 | [Campaign 16: Red vs Blue: Defend Snapgram](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/project-16-red-vs-blue.md) | Capstone: harden and defend a whole station against a time-boxed red team and score detection coverage (missions: Red vs Blue: Defend Snapgram) | LIVE |

## After Unit 5: exam review (about 10 days)

Teams review by teaching: each member writes practice questions for one
unit from the team's own evidence logs, the team runs AP Classroom
practice, and every member answers two Device Security Analysis
free-response practice questions using a device from the campaigns.
