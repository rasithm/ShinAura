# 02 — Cleanup of the existing project (do this first, in ShinAura_1 copy)

Read when: migrating the old project into this structure.

## Delete (wrong or unsafe for this project)
- `AGENT.MD` (replaced by `AGENT.md`).
- Old planning files in `research/tanishq/` that describe PostgreSQL/Next.js (`backend/PROPOSED_BACKEND_ARCHITECTURE.md`, `backend/DATABASE_SCHEMA.md`, `backend/API_SPECIFICATION.md`, `backend/ADMIN_PANEL_SPECIFICATION.md`, `backend/SECURITY_SPECIFICATION.md`, `backend/FRONTEND_BACKEND_DATA_FLOW.md`, `backend/DOMAIN_ANALYSIS.md`, `backend/TESTING_STRATEGY.md`).
- `research/tanishq/raw_dumps/` (about 3 MB HTML and JSON; agents must not read it).
- `research/tanishq/pages/PDP-001/pdp_dump.html` and `pages/PLP-001/plp_dump.html` (large raw dumps).
- `inspectInfo/` (old per-page DESIGN.md/SKILL.md; replaced by root DESIGN.md and research/inspector cleaned copy).
- `research/tanishq/audits/`, `IMPLEMENTATION_HANDOFF.md`, `RESEARCH_PROGRESS.md`, `WEBSITE_INVENTORY.md` (superseded).

## Keep (move to `research/tanishq/` per its README)
- `pages/HOME-001/screenshots/HOME-001-desktop-full.png`, `pages/PDP-001/screenshots/PDP-001-desktop-full.png`, `pages/PLP-001/screenshots/PLP-001-desktop-full.png`.
- `pages/*/PAGE_BEHAVIORS.md` and `pages/*/PAGE_SPEC.md` (layout and behaviour notes, no copied text).
- `DESIGN_SYSTEM.md`, `GLOBAL_LAYOUT.md`, `INTERACTION_CATALOG.md`, `RESPONSIVE_SPECIFICATION.md` (reference only; where they conflict with DESIGN.md, DESIGN.md wins).
- `RESEARCH_Gaps.md` (keep as the list of what could not be inspected).

## Remove from the project (security)
- `X.zip` and `Exam-edit.zip` are other projects. Do not copy from them. They contain `.env`, `key.txt` and `.git` history. Rotate any keys inside them.
- `coderabbit/api.txt` contains a key. Rotate it and delete the file from the project.
- Any `.env` in the project is git-ignored and never committed.

## Keep the skill folder
- `.agent/skills/impeccable/` (installed). See docs/11-skills.md.
- `skills-lock.json` lists 8 skills that are not in the folder. See docs/11-skills.md for what to install and what to drop.
