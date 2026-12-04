# 01 — Milestones (build order)

Read when: starting or planning any build step. Each milestone ends with tests and a visual check.

| M | Scope | Done when |
|---|---|---|
| M0 | Setup: Vite + React + TS + Tailwind, Express + TS, Mongo Atlas connection, .env.example, lint, test runners, root DESIGN.md tokens wired into Tailwind config | `npm run build` passes for client and server; health route returns 200 |
| M1 | Design system and shell: header (search, camera, mic, icons), mega menu (hover), footer (business-card design), silk background, buttons, chips, focus styles | Header and footer match docs/07 at 390px and 1440px |
| M2 | Landing page: hero, category cards, moving card carousel (right-to-left, count-driven), How We Work, Silver band, Custom band, optional video card, footer | Landing matches docs/08 section 1; carousel pauses on hover; reduced motion respected |
| M3 | Listing pages (Home, Gold, Diamond, Polki, Gemstone, Silver, Custom redirect to page): cards, hover second image, filters, sort, counts | Filters and sort update the URL and the list; empty state works |
| M4 | Product page: gallery with auto carousel (if >1 image), details without grams/price, suggestions, Buy/Like/Share | Matches docs/08 section 4; Buy gating works in all three states |
| M5 | Auth: register (email + phone verification), login (email or phone + password), logout, session records, rate limits, profile page with optional Aadhaar upload | Auth tests pass; cookies are HTTP-only; disabled user cannot log in |
| M6 | Likes and Card pages (login only), return-after-login behaviour | Like persists per user; Card page Buy triggers WhatsApp rules |
| M7 | WhatsApp handoff: message builder, links, admin enquiry record, toast | Message includes design, links, profile; enquiry recorded |
| M8 | Customisation page: form (includes grams), image to WhatsApp only, text stored, admin list | No image written to DB or Cloudinary (test asserts this) |
| M9 | Admin portal: layout with left cards, Users, Products list (edit, delete, visible/invisible, stock), Create product, Customisation requests, Settings (order count toggle, owner number view) | Admin role required; all actions audited |
| M10 | Cloudinary: upload, resize, delete on removal, signed URLs for Aadhaar | Deleting a product removes its Cloudinary assets |
| M11 | Hardening and QA: security checklist, accessibility pass, performance (images lazy, LCP), Playwright flows | docs/10-acceptance.md all items checked with evidence |
| M12 | Handover: README for owner, deployment checklist (not deployed without approval) | Human approval recorded |

Rules: one milestone at a time. Do not start M(n+1) until M(n) tests pass and the human approves.

## Pre-development checkpoint — 2026-12-04

- Client and server typechecks and builds passed. After the server configuration changes, the backend passed both checks again. The health endpoint returned HTTP 200 with the expected JSON and a connected database. Allowed and unrelated browser origins were checked.
- MongoDB Atlas passed ping and isolated document creation, read, update, deletion and absence verification. Cloudinary passed authentication, upload, retrieval, WebP transformation, deletion and test-namespace cleanup. Both services passed authenticated connectivity checks after credential rotation.
- Brevo authenticated over STARTTLS and accepted a message through the canonical server SMTP configuration. The owner confirmed inbox receipt for the earlier test. Receipt of the post-migration message is pending.
- Pre-development verification is complete. See planning/02-cleanup.md for manual follow-up. M1 awaits owner approval.
