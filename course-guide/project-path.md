# Project path: AP Cybersecurity as a fully project-based course

Every day of the course is a lab or a project a team can run from this
repository and the Vela docs, with no lecture needed. Lessons in each unit
stay as reading and reference: a lab's Briefing points to them. The path
covers the full pacing (about 159 days plus exam review and buffer), so a
team of 5 to 8 students can learn the whole course together, in order.

> **Status: DRAFT (2026-12-15).** Labs marked *new* are written as drafts
> on the same day; every lab still needs a dry run on real gear.

## How a team works

| Role | Does | Rotates |
|---|---|---|
| **Range lead** | Gets the range ready from the setup guides and the lab's "Range setup" table, runs range plays, resets after the lab | Every lab |
| **Red cell** (up to 4) | Plays the attacker, only from sen-RT1, only inside the lab's scope | Every unit |
| **Blue cell** (up to 4) | Defends, configures and investigates; the SOC in Vela | Every unit |
| **Scribe** | Keeps the team's evidence log and the AI-use log | Every lab |

A team of 8 splits 4v4 for red and blue labs; a team of 5 runs one red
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

| Days | Lab or project | What the team does | Mode |
|---|---|---|---|
| 1 to 2 | [Lab 1: Rules of engagement](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-01-rules-of-engagement.md) *(new)* | Course launch as a project: form the team, assign roles, learn the law and ethics of security work, sign the lab agreement and tour a running station | TEST |
| 3 to 4 | [Lab 2: Phish in the queue](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-02-phish-in-the-queue.md) | Triage reported messages, then find in Vela which endpoint followed the lure | LIVE |
| 5 to 6 | [Lab 3: Who's guessing?](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-03-whos-guessing.md) | Watch a password-guessing attack, read the login evidence, then beat it with passphrases | LIVE |
| 7 to 8 | [Lab 4: Twin networks](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-04-twin-networks.md) | Spot an evil twin in a Wi-Fi survey and see what an eavesdropper reads with and without encryption | LIVE |
| 9 to 10 | [Lab 5: Threat brief](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-05-threat-brief.md) *(new)* | Profile the adversaries behind three made-up campaigns by skill and motive, from evidence | TEST |
| 11 to 12 | [AI lab: Spot the AI-enabled attack](../units/01-introduction-to-security/labs/lab-01-spot-the-ai-enabled-attack.md) | Course lab (SEC-2): tell AI-made messages and recordings from real ones and plan verification |  |
| 13 to 14 | [Lab 6: Machine speed](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-06-machine-speed.md) | Triage an automated attack by hand, then with an AI triage helper, verifying every call | LIVE |
| 15 to 16 | Unit 1 check and after-action review | AP Classroom progress check, then the team's after-action review of Unit 1 |  |

## Unit 2 · Securing Spaces (24 days)

| Days | Lab or project | What the team does | Mode |
|---|---|---|---|
| 1 to 3 | [Lab 7: Anatomy of an attack](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-07-anatomy-of-an-attack.md) *(new)* | Replay a full attack in Vela and map every step to the phases of a cyberattack and the tactics behind it | TEST |
| 4 to 7 | [Lab 8: Risk register](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-08-risk-register.md) *(new)* | Inventory the station's assets, rate risks, choose strategies and layer controls in defense in depth | LIVE |
| 8 to 10 | [Lab 9: Tailgate drill](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-09-tailgate-drill.md) *(new)* | Run a consented physical-security drill in the lab room and score which controls caught each attempt | TEST |
| 11 to 12 | [Lab 10: The drop box](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-10-the-drop-box.md) | Walk the lab space for physical weaknesses, then catch a rogue device someone plugged in | LIVE |
| 13 to 15 | [Lab 11: Guard the room](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-11-guard-the-room.md) *(new)* | Build and place detective controls for the lab room and train your peers to spot physical attacks | LIVE |
| 16 to 18 | [Lab 12: Badge trail](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-12-badge-trail.md) *(new)* | Investigate a week of made-up badge, door and camera logs to find tailgating, a cloned card and an after-hours visit | TEST |
| 19 to 22 | [Project: Scenario 2A, Securing Xtensr Labs](../units/02-securing-spaces/projects/scenario-2a-securing-xtensr-labs.md) | The unit project (SEC-1): physical risk report with and without AI |  |
| 23 to 24 | Unit 2 check and after-action review | AP Classroom progress check, then the team's after-action review |  |

## Unit 3 · Securing Networks (34 days)

| Days | Lab or project | What the team does | Mode |
|---|---|---|---|
| 1 to 2 | [Lab 13: Scan before they do](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-13-scan-before-they-do.md) | Run an authorized vulnerability scan, rate each finding and watch the scan from the defender's side | LIVE |
| 3 to 4 | [Lab 14: On the path](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-14-on-the-path.md) | Catch ARP poisoning in the address tables and the capture, then lock it down | LIVE |
| 5 to 6 | [Lab 15: Wrong answers](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-15-wrong-answers.md) *(new)* | Catch a rogue DHCP server and forged DNS answers, then switch on DHCP snooping | LIVE |
| 7 to 9 | [Lab 16: Flood tank](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-16-flood-tank.md) *(new)* | Watch MAC flooding and a broadcast ICMP surge in an isolated tank, then set the limits that stop them | LIVE |
| 10 to 11 | [Lab 17: Write the policy](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-17-write-the-policy.md) *(new)* | Write Snapgram's network device policies, audit the lab gear against them and fix the gaps | LIVE |
| 12 to 14 | [Lab 18: Shelter Wi-Fi](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-18-shelter-wifi.md) | Configure ap-01 securely and place detective controls that catch a misbehaving guest | LIVE |
| 15 to 16 | [Lab 19: Remote door](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-19-remote-door.md) *(new)* | Build a VPN for a remote worker and prove what it protects and what it doesn't | LIVE |
| 17 to 19 | [Lab 20: Three LANs, one hull](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-20-three-lans-one-hull.md) | Split one network into three VLANs and prove the isolation | LIVE |
| 20 to 22 | [Lab 21: Two firewalls for the clinic](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-21-two-firewalls.md) | Write ordered firewall rules from written requirements and test them with the red team | LIVE |
| 23 to 24 | [AI lab: AI reviews our firewall](../units/03-securing-networks/labs/lab-03a-ai-reviews-our-firewall.md) | Course lab (SEC-4): an AI reviews your rule set and you verify every finding |  |
| 25 to 27 | [Lab 22: Signature or anomaly](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-22-signature-or-anomaly.md) *(new)* | Write a signature rule and an anomaly threshold for the same attack and compare what each catches and misses | LIVE |
| 28 to 29 | [AI lab: Set the threshold](../units/03-securing-networks/labs/lab-03b-set-the-threshold.md) | Course lab (SEC-5): tune an AI detector's threshold and weigh missed attacks against false alarms |  |
| 30 to 33 | [Project: Scenario 3A, 3B or 3C](../units/03-securing-networks/projects/scenario-3-network-security-choice.md) | The unit project: a full design for one client, built on your labs, with law and policy |  |
| 34 | Unit 3 check | AP Classroom progress check |  |

## Unit 4 · Securing Devices (30 days)

| Days | Lab or project | What the team does | Mode |
|---|---|---|---|
| 1 to 2 | [Lab 23: Device inventory](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-23-device-inventory.md) *(new)* | Find and classify every device on the station and rate each one's risk by criticality and data | LIVE |
| 3 to 5 | [Lab 24: Malware zoo](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-24-malware-zoo.md) *(new)* | Classify malware by behavior with harmless stand-ins and catch the antivirus test file with scheduled scans | LIVE |
| 6 to 8 | [Lab 25: The connected tractor](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-25-connected-tractor.md) | Assess an IoT controller, harden it and prove the fixes with a rescan | LIVE |
| 9 to 11 | [Lab 26: Patch day](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-26-patch-day.md) *(new)* | Match outdated software to known flaws, patch it through the closed lab's update path and prove the fix | LIVE |
| 12 to 14 | [Lab 27: Harden the host](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-27-harden-the-host.md) *(new)* | Score a Linux endpoint with a hardening audit, close what it finds and score it again | LIVE |
| 15 to 17 | [Lab 28: Lock the door](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-28-lock-the-door.md) | Set password and lockout policy to match a written policy, then let the red team test it | LIVE |
| 18 to 20 | [Lab 29: Second factor](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-29-second-factor.md) *(new)* | Add a one-time-code second factor to sign-in and watch a stolen password stop working | LIVE |
| 21 to 23 | [Lab 30: Endpoint watch](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-30-endpoint-watch.md) *(new)* | Choose detection for three different devices and measure speed, false alarms and blind spots | ANIMUS |
| 24 to 25 | [Lab 31: Read the logs](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-31-read-the-logs.md) | Investigate a compromised machine from the inside and report the indicators | ANIMUS |
| 26 to 29 | [Project: Scenario 4A, 4B or 4C, with free-response practice](../units/04-securing-devices/projects/scenario-4-device-security-choice.md) | The unit project and practice for the exam's Device Security Analysis question |  |
| 30 | Unit 4 check | AP Classroom progress check |  |

## Unit 5 · Securing Applications and Data (40 days)

| Days | Lab or project | What the team does | Mode |
|---|---|---|---|
| 1 to 3 | [Lab 32: Lost laptop](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-32-lost-laptop.md) *(new)* | Read everything on an unencrypted drive, then encrypt files and a whole drive and try again | TEST |
| 4 to 5 | [Lab 33: Key length race](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-33-key-length-race.md) *(new)* | Brute-force tiny keys, time them, and work out why real keys are long | TEST |
| 6 to 8 | [Lab 34: Need to know](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-34-need-to-know.md) | Set Linux permissions and ACLs for made-up staff, then catch access to a honeypot file | LIVE |
| 9 to 11 | [Lab 35: Breach response](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-35-breach-response.md) *(new)* | Run the response to a made-up store breach: scope the regulated data, contain it and write the notifications | LIVE |
| 12 to 14 | [Lab 36: Sealed messages](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-36-sealed-messages.md) | Exchange keys and encrypted files across the lab network and catch a tampered file by its hash | LIVE |
| 15 to 17 | [Lab 37: Certificates](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-37-certificates.md) *(new)* | Run a lab certificate authority, put the store on HTTPS and see what an on-path attacker's fake certificate looks like | LIVE |
| 18 to 20 | [Lab 38: Store audit](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-38-store-audit.md) *(new)* | Audit Parallax Supply Co. for broken access control and exposed data, then write its security policies | LIVE |
| 21 to 23 | [Lab 39: Clean the inputs](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-39-clean-the-inputs.md) | Find SQL injection, XSS and traversal in web logs, then switch on input handling and attack again | LIVE |
| 24 to 26 | [Lab 40: Secure by design sprint](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-40-secure-by-design-sprint.md) *(new)* | Fix a small vulnerable web app the right way, then hand it to the red team | LIVE |
| 27 to 29 | [AI lab: Prompt injection and layered controls](../units/05-securing-applications-and-data/labs/lab-05-prompt-injection.md) | Course lab (SEC-3): attack and defend an AI helpdesk app in the sandbox |  |
| 30 to 32 | [Lab 41: Tripwires](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-41-tripwires.md) *(new)* | Deploy a honeypot and file-integrity checks, then measure how fast each catches the red team | LIVE |
| 33 to 35 | [Lab 42: Log hunt](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-42-log-hunt.md) *(new)* | Hunt a week of made-up web logs for injection, traversal and overflow attempts and write the detections | TEST |
| 36 to 39 | [Project: Scenario 5A or 5B](../units/05-securing-applications-and-data/projects/scenario-5-data-security-choice.md) | The unit project: access controls or key exchange for a client, with risk |  |
| 40 | Unit 5 check | AP Classroom progress check |  |

## Unit 6 · After the Exam (15 days)

| Days | Lab or project | What the team does | Mode |
|---|---|---|---|
| 1 to 3 | [Project: Law, policy and AI in security work](../units/06-after-the-exam/lesson-01-law-policy-and-ai.md) | Apply privacy law, acceptable use and authorization limits to AI in security work |  |
| 4 to 7 | [Project: Recommend AI for security](../units/06-after-the-exam/lesson-02-ai-security-recommendation.md) | Recommend an AI security tool or policy for an organization (SEC-6) |  |
| 8 to 11 | [Project: AI and cybersecurity careers](../units/06-after-the-exam/lesson-03-ai-and-cybersecurity-careers.md) | Map work roles and plan your next steps (SEC-7) |  |
| 12 to 15 | [Lab 43: Red vs Blue: Defend Snapgram](https://github.com/parallax-labs-hq/vela/blob/main/docs/labs/apcyb/lab-43-red-vs-blue.md) | Capstone: harden and defend a whole station against a time-boxed red team and score detection coverage | LIVE |

## After Unit 5: exam review (about 10 days)

Teams review by teaching: each member writes practice questions for one
unit from the team's own evidence logs, the team runs AP Classroom
practice, and every member answers two Device Security Analysis
free-response practice questions using a device from the labs.
