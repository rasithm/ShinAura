# 10 — Acceptance checklist (definition of done)

Read when: finishing a milestone or preparing QA. Tick items with evidence (test name or screenshot path).

## Global
- [ ] No price, grams (public), GST, making, wastage or payment text on any public page (automated grep test).
- [ ] No hard-coded owner number; value read from config.
- [ ] Design tokens only (no raw hex in components except DESIGN.md mapping).
- [ ] Works at 390px, 768px, 1440px; no horizontal scroll.
- [ ] Keyboard: every control reachable; focus visible; Escape closes menus and modals.
- [ ] Reduced motion disables auto-carousels.
- [ ] Lighthouse (mobile) accessibility ≥ 95, best practices ≥ 95 on landing and product.

## Buy flow
- [ ] Signed out Buy → login → returns to same product page.
- [ ] Signed in, incomplete profile Buy → profile page with missing fields.
- [ ] Signed in, complete profile Buy → enquiry created → WhatsApp URL contains design code, links, profile fields.
- [ ] Likes and Card pages require login; redirect works.
- [ ] Out-of-stock design shows "Enquire for similar" and no Buy.

## Customisation
- [ ] Grams required for gold/silver/platinum; validation message shown.
- [ ] Text saved as CustomRequest; test asserts no image field and no upload call.
- [ ] Multipart to /custom-requests returns 415.
- [ ] Admin list shows grams prominently and priority High first by default.

## Auth and profile
- [ ] Cookie is HttpOnly, Secure in production, SameSite=Lax.
- [ ] Logout revokes session; reused token rejected.
- [ ] Disabled user cannot log in and existing sessions are rejected.
- [ ] Login rate limit enforced (test with 6 attempts).
- [ ] Aadhaar optional: profile complete without it; upload accepts image/PDF only; access URL expires.

## Admin
- [ ] Non-admin gets 403 on every /admin API.
- [ ] Users filters and search work; enable/disable audited.
- [ ] Products: visible/invisible and stock toggles update public listing.
- [ ] Create product requires primary image; invalid files rejected.
- [ ] Delete product removes Cloudinary assets (test with mock).
- [ ] Settings toggle for order count changes public display.

## Media
- [ ] Images served as WebP/AVIF via transforms.
- [ ] Landing video card hidden when no video exists.

## Release
- [ ] npm run build passes (client and server).
- [ ] All tests pass (unit, API, Playwright flows).
- [ ] Human approval recorded before any deploy.
