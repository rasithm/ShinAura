# 11 — Skills and tools

Read when: setting up the agent environment or choosing a skill for a task.

## What is installed
The ShinAura project skills directory is standardised at `.agent/skills/`. All 13 skills are physically installed, discoverable, and contain their respective `SKILL.md`:

1. `.agent/skills/impeccable/` — Primary UI/UX craft engine (design-system compliance, review, layout, typography, accessibility, responsive polish).
   - Setup per session: run `.agent/skills/impeccable/scripts/impeccable context` (or `impeccable.cmd context` on Windows).
   - Before UI edits, consult `.agent/skills/impeccable/reference/craft-floor.md`.
2. `.agent/skills/animate/` — Animation decision framework (timing, easing, exit/interruption).
3. `.agent/skills/apple-design/` — Apple HIG motion, spring physics, and depth (used strictly within `DESIGN.md` tokens).
4. `.agent/skills/break-ui/` — Stress-testing interfaces with extreme edge-case data.
5. `.agent/skills/design-taste-frontend/` — High-taste frontend layout and section balance.
6. `.agent/skills/emil-design-eng/` — UI micro-interactions, subtle transitions, and carousel mechanics.
7. `.agent/skills/mobile-native/` — Touch gestures, mobile viewports, and mobile-first responsive polish.
8. `.agent/skills/pick-ui-library/` — Component library selection and pattern guidance.
9. `.agent/skills/prototype/` — Interactive prototyping patterns.
10. `.agent/skills/redesign-existing-projects/` — Upgrading UI quality while preserving business logic.
11. `.agent/skills/review-animations/` — Critique and motion auditing.
12. `.agent/skills/security-audit/` — Security reviews for auth (JWT cookies), CSRF/CORS, input validation, and admin routes (Milestones M5, M8, M9, M10).
13. `.agent/skills/ui-ux-pro-max/` — Comprehensive UI intelligence, design palettes, and guidelines.

## Tools (MCP servers)
| Tool | Purpose | Setup |
|---|---|---|
| GSD (`@opengsd/gsd-core`, gsd-mcp-server) | Project and milestone tracking | Run via npx as configured |
| Context7 (remote, mcp.context7.com) | Current library docs (React, Mongoose, Express) | Use the remote server URL |
| Chrome DevTools (`chrome-devtools-mcp@latest`) | Visual checks and console errors | Start Chrome with remote debugging: `--remote-debugging-port=9222`, then use `--browser-url=http://127.0.0.1:9222` |

## Skill Use Per Task
| Task | Use |
|---|---|
| Any UI component or page | impeccable (context, craft-floor), DESIGN.md |
| Carousel, hover, transitions | impeccable animate guidance, emil-design-eng, review-animations |
| Mobile behaviour | mobile-native, impeccable adapt |
| Edge-case stress testing | break-ui |
| Auth, cookies, uploads, admin | security-audit before merge |
| Final UI review | impeccable critique or audit commands |

## Precedence & Token Rules
- Project specification files (`PRODUCT.md`, `DESIGN.md`, `docs/`, `planning/`) take strict precedence over any skill recommendation.
- Never adopt external colors, fonts, or styling that contradicts `DESIGN.md`.
