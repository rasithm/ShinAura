# 01 — Requirements (merged, Revisions 1–3 + latest decisions)

Read when: checking scope. Decisions live in planning/00-decisions.md; this file lists what must be built.

## R1 Public browsing (no login)
- R1.1 Landing, home and category pages, product pages, Custom page, About, Contact, Care guide, Ring size guide, Terms, Privacy, Delivery and returns.
- R1.2 No prices, grams (public), GST, making, wastage, payment or totals.
- R1.3 Search (text), camera button (goes to Custom page), mic (optional voice search).
- R1.4 Filters and sort as in docs/08-pages.md section 3.
- R1.5 Designs with visibility = invisible never appear publicly.
- R1.6 Out-of-stock designs: show with "Out of stock" badge and "Enquire for similar" instead of Buy (default; confirm with owner).

## R2 Accounts
- R2.1 Register: full name, email (verified), phone (verified), password (strong), address, pincode. Aadhaar optional later.
- R2.2 Login: email or phone plus password. Logout. Forgot password via OTP.
- R2.3 Profile page: view and edit details; optional Aadhaar upload; shows profile completion status.
- R2.4 Profile complete = name, verified email, verified phone, address, pincode.
- R2.5 Disabled accounts (admin) cannot log in and see a clear message.

## R3 Buy and enquiry
- R3.1 Buy/Enquire button on product page, Likes page and Card page.
- R3.2 Gating: signed-out → login (return to same product); signed-in incomplete → profile; complete → WhatsApp.
- R3.3 WhatsApp message contains: design code and name, product link, image links (primary + hover + gallery), customer name, phone, email, address, pincode, and a line asking for cost and timeline.
- R3.4 Each Buy writes an Enquiry record (user, design, time, channel = whatsapp).
- R3.5 Card page can hold several designs; Buy per item, and "Buy all" opens one WhatsApp message listing all designs (confirm O-question if needed).

## R4 Likes and Card
- R4.1 Likes: heart toggles; list page shows all liked designs in card layout.
- R4.2 Card: add from product page or Likes; remove; Buy per item.
- R4.3 Both pages require login; signed-out users are redirected to login then returned.

## R5 Customisation
- R5.1 Form fields: name, phone, email (optional if signed in, prefilled), jewellery type, occasion, description, desired grams (number, required when metal is gold/silver/platinum), target date, budget range (optional free text), reference image (required before submit).
- R5.2 Submit: text fields saved to database as a CustomRequest (no image stored). Then WhatsApp opens with the text summary and the image attached by the user in WhatsApp.
- R5.3 Requires login (prefill from profile).
- R5.4 Admin sees CustomRequest list with grams shown prominently and a priority flag (High/Normal/Low) and time.

## R6 Admin portal
- R6.1 Admin login (role admin). Dashboard with left navigation cards and right-side content cards: Users, Products, Create product, Customisation requests, Settings.
- R6.2 Users: search, filters (status, profile complete, Aadhaar uploaded, date), enable/disable login, detail view, Aadhaar view (logged).
- R6.3 Products: search, filters (category, stock, visibility, metal, stone, occasion, gender, type, updated), counts (likes, enquiries), visible/invisible toggle, stock toggle, edit, delete with confirmation.
- R6.4 Create product: all product fields, primary image required, hover and gallery optional, validation, preview, save as draft or publish.
- R6.5 Customisation requests: search, filter by priority and date, status (New, Contacted, Done), view text.
- R6.6 Settings: order count display on/off, count source (Enquiry count or manual), owner WhatsApp number (read-only from config), landing media.

## R7 Landing and media
- R7.1 Landing: hero (silk), category cards, moving card carousel (right-to-left, auto), How We Work, Silver band, Custom band, optional landing video card, footer (business-card design).
- R7.2 Landing media (images and optional video) are stored in assets/landing-media and Cloudinary folder `shinaura/landing`, managed by the owner, not through product upload.
- R7.3 Dummy images are used until real photos are supplied.

## R8 Non-functional
- R8.1 Responsive: 390px, 768px, 1440px.
- R8.2 Accessibility: WCAG 2.2 AA contrast, keyboard navigation, focus visible, alt text, reduced motion.
- R8.3 Performance: images served as WebP/AVIF at needed size, lazy loading below the fold, carousel pauses off-screen.
- R8.4 Security per docs/09-security.md.
