# AGENT.md — ShinAura (read first, every session)

Purpose: rules and map for the coding agent. Read this file, then ONLY the files listed under "Read when" for your task. Do not read `research/tanishq/raw_dumps/` or `research/_archive/` (large, stale, not needed).

## 1. What we are building
ShinAura Gems & Jewellery: a customisation-led jewellery showcase. The site shows designs without prices, grams, GST, making or wastage. Buying = sign-in + complete profile, then an automatic WhatsApp message to the owner. Customisation requests store TEXT ONLY in the database (including desired grams); the uploaded image goes only to WhatsApp.

## 2. Locked stack
- Front end: React + TypeScript + Vite + Tailwind CSS.
- Back end: Node.js + Express + TypeScript.
- Database: MongoDB Atlas via Mongoose.
- Auth: JWT stored in HTTP-only, Secure, SameSite cookies, plus a server-side `sessions` record (logout and revocation work).
- Validation: zod on every request body, query and param.
- Security middleware: helmet, cors (allow-listed origin), cookie-parser, express-rate-limit, bcrypt password hashing.
- Images: Cloudinary (upload, auto-resize, WebP/AVIF delivery, delete on product image removal). Aadhaar files use Cloudinary `type: authenticated` (not public).
- Tests: Vitest (unit), Supertest (API), Playwright (flows).

## 3. Non-negotiable rules
1. Never show prices, grams, GST, making, wastage or payment options on public pages.
2. Never store customisation images in the database or Cloudinary. Text fields only.
3. Never expose secrets. Secrets live in `.env` (git-ignored). Use `.env.example` for names only.
4. Every API input is validated with zod. Every admin route checks role = admin.
5. Buy button: signed-out → login page → return to the same product page → Buy again. Signed-in, profile incomplete → profile page. Signed-in, profile complete → WhatsApp.
6. Owner WhatsApp number comes from one config value (`OWNER_WHATSAPP_NUMBER`). Never hard-code it.
7. Use design tokens from `DESIGN.md` only. No new colours outside the palette without asking.
8. Product image area keeps the product colour: no white box behind product photos.
9. Handle loading, empty, error and disabled states on every list and form.
10. Never claim tests passed without running them. Never deploy without human approval. Never overwrite unrelated changes; use feature branches.

## 4. Read when (token-efficient map)
| Task | Read |
|---|---|
| Any task | AGENT.md (this file) |
| Visual/UI work | DESIGN.md, PRODUCT.md, docs/06-design-system.md, docs/07-components.md |
| A page | docs/08-pages.md (the section for that page) + docs/02-user-flow.md |
| Buy / login / profile logic | docs/02-user-flow.md, docs/09-security.md |
| Admin work | docs/03-admin-flow.md |
| Database | docs/04-data-model.md |
| API | docs/05-api-spec.md |
| Requirements check | docs/01-requirements.md, planning/00-decisions.md |
| Build order | planning/01-milestones.md |
| Acceptance / QA | docs/10-acceptance.md |
| Skills and tools | docs/11-skills.md |
| Tanishq reference | research/tanishq/README.md (then only the listed file) |

## 5. Working method
1. Plan first: read the milestone you are on, write a short plan, confirm scope.
2. Frontend: run the impeccable context step (see docs/11-skills.md) once per session, then build components from docs/07-components.md.
3. Verify visually at mobile (390px) and desktop (1440px) before reporting done.
4. Backend: write tests for auth, buy gating and customisation validation first.
5. Report: what changed, files touched, tests run with results, open questions.

## 6. Open items (do not guess; ask)
See planning/00-decisions.md section "Open". Current blockers: real owner WhatsApp number (placeholder in use), OTP provider for email and phone verification.



## Skill Discovery and Usage

- Before starting a task, inspect the available skills inside `.agent/skills/`.
- Read the relevant `SKILL.md` instructions before implementing a task.
- Select skills according to the task requirements. Do not activate every skill for every task.
- Multiple skills may be used when a task genuinely requires them.
- Follow the instructions in the selected skills while maintaining the ShinAura requirements in `AGENT.md`, `PRODUCT.md`, and `DESIGN.md`.
- Do not assume a skill is installed just because it appears in `skills-lock.json`. Verify that its folder and `SKILL.md` exist.
- If a relevant skill is unavailable, continue using the project's existing instructions instead of blocking development.
- Avoid unnecessary skill installation, duplicate instructions, and conflicting design decisions.