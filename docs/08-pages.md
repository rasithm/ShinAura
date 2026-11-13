# 08 — Pages (layout, sections, states)

Read when: building a specific page. Read only the section for that page.

## 1. Landing (/)
Sections in order:
1. Promo strip (maroon, one line, closable): "Customised, not stocked — made just for you".
2. Hero (silk background): headline "Your Dream Jewellery, Our Creation"; subline; primary CTA "Start a custom design" (→ /custom); secondary "Browse designs" (→ /shop/all). Hero image or dummy placeholder.
3. Shop by category: five tiles (Gold, Diamond, Polki, Gemstone, Silver) + Custom tile. Hover zoom on image.
4. Moving card carousel: title "Latest designs". MovingCards with featured designs (count-driven). RTL auto. Link "View all".
5. Optional video card (only if landing video exists in landing-media): a single card with muted looped video, play/pause, caption from config. Hidden if no video.
6. How We Work: five numbered steps (Share your idea → Design & quote → Confirmation & advance → Crafting → Delivery). Note: quote is via WhatsApp; no prices shown.
7. Why customisation: four check items.
8. Silver band (cream background): short text + "Explore silver" CTA.
9. Custom band: "Your vision, our design" + CTA to /custom.
10. Footer (business-card design).
States: loading skeletons for carousel; error shows retry; no-data shows placeholders.

## 2. Listing (/shop/:category or /shop/all)
- Breadcrumb. Title (category name) + count "N designs". Count only if settings allow; else no count shown (count of results still shown as "N designs").
- FilterBar (sticky on desktop). Grid of DesignCards. Pagination: "Load more" button (not infinite scroll) with page size 24.
- Empty: "No designs match these filters." + Clear filters.
- Silver and Custom: Custom has no grid; /custom is the page (category tile links there).
- Share URL with filters.

## 3. Search results (/search?q=)
- Heading "Results for “…”". Same grid. Suggestions dropdown in header.

## 4. Product page (/product/:code)
- Breadcrumb (Home / Category / Design name).
- Left: ProductGallery (primary, gallery; hover image not shown here unless it is part of the gallery). Thumbnails on desktop.
- Right: name (heading), design code, category chip, description, a details accordion: Metal (metal, stone), Occasion and gender, Product type, Care notes, Customisation (yes/no). Note: "Cost is calculated on enquiry, based on your design, size and materials."
- Actions: BuyButton (primary), Like (secondary, heart), Add to card (secondary), Share (ghost, copies link).
- Stock: if out of stock, replace BuyButton with "Enquire for similar" (goes to listing of the same category).
- Below: "Similar designs" (up to 8 DesignCards) and "You may also like" (recently viewed, optional, from local storage of design codes only).
- Sticky mobile bar with Buy button (appears after the Buy button scrolls out of view).
- States: loading skeleton; not found (404 page); invisible design → 404.

## 5. Likes (/likes) — login required
- Heading "Your likes". Grid/list of liked designs. Remove via heart. Buy per item. Empty state: "No likes yet. Browse designs and tap the heart."

## 6. Card (/card) — login required
- Heading "Your card". List items: thumbnail, name, code, Buy, Remove. Footer: "Buy all (N)" button (one WhatsApp message). Empty state: "Your card is empty. Add designs to buy them together."

## 7. Login / Register (/signin, /signup, or one page with tabs)
- Tabs: Sign in | Register. returnTo parameter preserved.
- Sign in: identifier (email or phone), password, show/hide password, "Forgot password?" link, submit.
- Register: name, email, send email code; phone, send phone code; password (strength meter, rules shown), confirm password; address; pincode. Step indicator: 1 details, 2 verify, 3 done.
- Error messages inline; generic message for wrong login (no account enumeration).

## 8. Profile (/profile) — login required
- Checklist card (missing items). Personal details form. Address and pincode. Optional Aadhaar card: upload (image or PDF, 5 MB), status "Uploaded (last 4: ••••1234)" after upload, remove button. Note: "Optional. Used only to verify your identity for custom orders." (Confirm wording with owner.)
- After completion banner: "Profile complete. You can now buy on WhatsApp." and button "Back to design" when returnTo exists.

## 9. Custom (/custom) — login required
- Hero line: "Share your idea. We design, quote and craft it."
- CustomForm (see docs/07-components.md). Grams field is required for gold/silver/platinum; hidden for custom metals that need no grams (rare; default required).
- Note: "Your reference image is sent through WhatsApp, not stored on our site."
- Success: summary card, "Open WhatsApp" button, "Copy summary".

## 10. Static pages
- About (founder message, home-based model, process), Contact (WhatsApp, phone, email, Instagram, address on request), Care guide, Ring size guide, Delivery and returns, Terms, Privacy. Text comes from markdown files in content/ (owner can edit).

## 11. Admin pages (/admin/...)
- /admin/login; /admin (dashboard with left cards); /admin/users; /admin/users/:id; /admin/products; /admin/products/new; /admin/products/:id/edit; /admin/custom-requests; /admin/settings. Full rules in docs/03-admin-flow.md.

## 12. Errors
- 404 page: "This page is not here." + button to Home.
- 500 page: "Something went wrong. Try again." + Home button.
