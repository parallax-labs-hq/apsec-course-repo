# CLAUDE.md — AP Cybersecurity course repo (k0b41t/apsec-course-repo)

This repo follows the rules in the AI Education guide's [`CLAUDE.md`](https://github.com/k0b41t/ai-edu/blob/main/CLAUDE.md): the owner decides, Claude drafts; commits go straight to `main` with no branches or pull requests; outline before drafting; ask on judgment calls; nothing is deleted without approval (superseded material goes to `archive/`).

## Course-specific rules

- **What vs. how.** This repo holds how the course is taught. AI targets, rationale and rubrics live in `k0b41t/ai-edu`; lessons link to them by target ID (SEC-1 to SEC-7) and never copy them.
- **Templates.** Every unit, lesson, lab and project starts from `course-guide/templates/`. Each unit README opens with grade band, duration, learning objectives, materials and standards alignment.
- **College Board.** Cite topic, learning objective and skill codes from the AP Cybersecurity CED (effective fall 2026). Name College Board resources by topic; don't copy them. Never store or host College Board PDFs, documents or screenshots in this repo or on the student site: link to the public College Board page instead. If there's no public link, it isn't meant for students.
- **Attack-lab safety.** Every hands-on lab states its authorization, isolation and consent rules (see `course-guide/attack-lab-safety.md`). Attack techniques are taught only against lab systems the class owns. Lessons explain how attacks work and how to detect and stop them. They don't give step-by-step instructions for attacking real systems.
- **Lab platform.** MikroTik equipment, an isolated virtual lab (Linux and RouterOS VMs, target containers), a local open-weight model on a lab server; Raspberry Pis for small projects. Hardware and software can be named; AI tools cannot.
- **AI.** Name AI by type, never by product. Students use only district-approved, district-provisioned tools. Every AI activity has a no-AI alternative and written safeguards. No real person's voice, face or identity is cloned or imitated.
- **Keep the maps current.** When a lesson is added or moved, update `course-guide/standards-map.md`.

## Student site (ap-cybersecurity.parallax-labs.org)

- `site-src/build.mjs` builds the student site from this repo's Markdown into `site/`, which Spacefast publishes (Space "AP Cybersecurity", output directory `site`). **Rebuild and commit `site/` whenever course Markdown or the vela labs list changes:** `cd site-src`, `npm install`, `npm run build`.
- `site-src/course.json` holds this course's settings; `build.mjs` is shared with the other course repos, so copy fixes between them unchanged.
- Student-facing only. Any `## ` section whose heading contains "teacher" is left off the site, and so are the expected-output sections listed in `hideSections`. Answer keys belong on the instructor site, not here.
- Lesson plans are not on the student site; links to them point at the AI Education curriculum (parallax-labs.org/ai-edu/ap-cybersecurity-course/).
- Vela labs for this course come from vela `docs/labs/labs.json` entries with `"course": "apcyb"`.
