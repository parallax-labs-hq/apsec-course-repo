# AP Cybersecurity — Course Repository

**Students:** everything for the course is on the student site, <https://ap-cybersecurity.parallax-labs.org>.

The full AP Cybersecurity course for the Digital Technology pathway (AP CSP → AP Networking → AP Cybersecurity): units, lessons, labs, projects and handouts.

| | |
|---|---|
| **Course** | AP Cybersecurity (College Board, AP Career Kickstart), Course and Exam Description effective fall 2026 |
| **First taught (this repo)** | 2027–28 school year |
| **Grade band** | 9–12 (usually taken in grade 11 or 12; the pathway's completer course) |
| **Length** | Full year, about 175 instructional days |
| **Prerequisites** | In this pathway: AP CSP and AP Networking, or AP CSP plus the teacher's approval after the [AP Networking skip check](https://github.com/k0b41t/apnet-course-repo/blob/main/course-guide/skip-check.md) |
| **Lab platform** | MikroTik routers, switches and access points; an isolated virtual lab (Linux and RouterOS virtual machines and target containers); a local open-weight model on a lab server; Raspberry Pis for small projects. See [lab platform](course-guide/lab-platform.md). |
| **Safety** | Every hands-on lab follows the [attack-lab safety rules](course-guide/attack-lab-safety.md): authorization, isolation, consent |
| **AI tools** | District-approved, district-provisioned tools only, named by type (see [AI in this course](course-guide/ai-in-this-course.md)) |
| **License** | MIT (see `LICENSE`) |

## How this repo fits with the AI Education guide

This repo holds **how the course is taught**. The [AI Education guide](https://ai-ed.omegabluecs.com/) (repo [`k0b41t/ai-edu`](https://github.com/k0b41t/ai-edu)) holds **what is taught, why, and how it is assessed**: the CTE graduate profile, the AP Cybersecurity AI targets (SEC-1 to SEC-7), their rationale and their rubrics. Lessons link to the targets; they never copy them.

| Target | What students can do | Rubric |
|---|---|---|
| [SEC-1](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-1--analyze-risk-with-and-without-ai-cb) | Analyze risk with and without AI | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-1--analyze-risk-with-and-without-ai) |
| [SEC-2](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-2--recognize-ai-enabled-attacks-cb) | Recognize AI-enabled attacks | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-2--recognize-ai-enabled-attacks) |
| [SEC-3](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-3--attacks-on-ai-systems-and-controls-cb--ext) | Explain attacks on AI systems, and apply controls | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-3--attacks-on-ai-systems-and-controls) |
| [SEC-4](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-4--use-ai-in-cyber-defense-cb) | Use AI in cyber defense | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-4--use-ai-in-cyber-defense) |
| [SEC-5](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-5--ai-threat-detection-and-alert-thresholds-cb) | Explain AI threat detection and set alert thresholds | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-5--ai-threat-detection-and-alert-thresholds) |
| [SEC-6](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-6--law-policy-and-recommending-ai-for-security-ext) | Apply law and policy, and recommend AI for security | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-6--law-policy-and-recommending-ai-for-security) |
| [SEC-7](https://ai-ed.omegabluecs.com/cte-ap-cybersecurity/#sec-7--ai-and-cybersecurity-careers-ext) | Explain AI and cybersecurity careers, and plan next steps | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-cybersecurity/#sec-7--ai-and-cybersecurity-careers) |

## Course map

| Unit | Title (College Board) | Days | Status |
|---|---|---|---|
| 1 | [Introduction to Security](units/01-introduction-to-security/) | ~16 | Approved |
| 2 | [Securing Spaces](units/02-securing-spaces/) | ~24 | Approved |
| 3 | [Securing Networks](units/03-securing-networks/) | ~34 | Approved |
| 4 | [Securing Devices](units/04-securing-devices/) | ~30 | Approved |
| 5 | [Securing Applications and Data](units/05-securing-applications-and-data/) | ~40 | Approved |
| — | Exam review and AP Exam (May) | ~10 | — |
| 6 | [After the Exam (pathway extension)](units/06-after-the-exam/) | ~15 | Approved |

Calendar: [pacing](course-guide/pacing.md). Where every College Board topic and AI target is taught: [standards map](course-guide/standards-map.md).

## Repo layout

```
README.md                  this file
CLAUDE.md                  rules for editing this repo
course-guide/
  pacing.md                year calendar
  standards-map.md         College Board topics, LOs and AI targets → lessons
  cb-resources.md          College Board resources, unit scenarios, exam format
  ai-in-this-course.md     AI types, access and safeguards
  attack-lab-safety.md     authorization, isolation, consent; lab agreement
  lab-platform.md          the isolated cyber lab
  lab-company.md           Snapgram and WorstBuy, the made-up lab companies
  templates/               unit, lesson, lab and project templates
handouts/                  course-wide: risk report, AI-use log, finding-verification log
units/NN-name/
  README.md, lesson-NN-name.md, labs/, projects/, handouts/
```

## Framework note

Topic, learning objective and skill codes come from the College Board's *AP Cybersecurity Course and Exam Description* (effective fall 2026). College Board materials are used as published; lessons name them and don't copy them.

*Last verified: 2026-12-06.*
