# 00 — Decisions (locked from the conversation)

Read when: checking whether a requirement is already decided.

## Locked
| # | Decision |
|---|---|
| D1 | Showcase + enquiry site. No prices, grams (public), GST, making, wastage, payment or cart totals anywhere public. |
| D2 | Categories: Gold, Diamond, Polki, Gemstone, Silver, Custom. Silver and Custom are full categories. Custom also has its own page. |
| D3 | Buy flow: signed-out user goes to login/register, then returns to the SAME product page (not the card page), then clicks Buy again. |
| D4 | Signed-in user with incomplete profile goes to the profile page before any WhatsApp order. |
| D5 | Signed-in user with complete profile: open WhatsApp with design details, images/links, and profile details. |
| D6 | Likes (heart) = browsing wish list. Card page = buying list. Same card layout, different buttons (Likes: remove/heart; Card: Buy, Remove). |
| D7 | Product fields: design code, name, category, metal, stone type, occasion, gender, product type, description, care notes, customisation flag, stock status (in/out), visibility (visible/invisible), primary image (required), hover image (optional), gallery images up to 6 (optional, product page only). |
| D8 | Admin can edit or delete any field and any image. Deleted images are removed from Cloudinary. |
| D9 | Customisation page: form + image upload. Image goes to WhatsApp only. Text fields (including desired grams) are stored in the database and shown to admin on a Customisation Requests page with time. |
| D10 | Customisation grams is a required-when-applicable numeric field. Admin treats grams as high priority: shown first in the admin table and card, with a "High" priority flag admin can set. |
| D11 | Aadhaar: optional upload on the profile page only. Never required. Admin can view it from the user detail page (access logged). |
| D12 | Email and phone verification required before a profile counts as complete. |
| D13 | Owner WhatsApp number: placeholder until real number is given; one config value. |
| D14 | Colours: maroon + gold primary. Deep green accent only for small labels and success states. White default background; beige silk on landing hero, footer and some bands. |
| D15 | Footer mirrors the business card (monogram, tagline, contact lines, category line). Tanishq footer is reference only. |
| D16 | Landing video card: one global video for landing only, stored in assets/landing-media (not a product upload). Landing images are managed separately, not through the product upload form. |
| D17 | Stack: React + TS + Vite + Tailwind; Express + TS; MongoDB Atlas + Mongoose; JWT in HTTP-only cookie + server session record; Cloudinary; zod; helmet; rate limiting. |
| D18 | Frontend first. Design system (DESIGN.md) drives UI. |
| D19 | Admin dashboard: left navigation of small cards; right side shows cards: Users, Products, Create product, Customisation requests, Settings. |
| D20 | Product card shows primary image; on hover the hover image fades in (if present). Product page image carousel auto-moves right to left only when there is more than one image. |
| D21 | Landing moving-card carousel moves right to left automatically; loop count is driven by the number of cards. |
| D22 | Order count badge: shown on public pages only when admin enables it (setting). |
| D23 | Sort options on listings: Newest, Name A–Z, Most liked, Most enquired (when count enabled). No price sort. |
| D24 | Filters: category, metal, stone, occasion, gender, product type, stock status. No price filter. |
| D25 | Mic (voice search) is optional; implement with the browser Web Speech API if it works in the target browser, otherwise hide it. |

## Open (do not guess; ask owner)
| # | Question | Default used until answered |
|---|---|---|
| O1 | Owner WhatsApp number | RESOLVED: 919344533082 (+91 93445 33082), one value in root .env |
| O2 | OTP provider for phone | PARTLY RESOLVED: email OTP via SMTP (confirmed). Phone OTP provider not chosen: dev stub (logs code in development only) until chosen |
| O3 | Tagline: "Your Dream Jewellery, Our Creation" or "Where elegance meets you" | Use "Your Dream Jewellery, Our Creation" on the landing hero; card tagline on footer |
| O4 | Instagram handle: @shinaura_gems or "Shin Aura Gems and Jewellery" | @shinaura_gems (config value) |
| O5 | Meaning of "grams high priority": (a) admin table sorts grams-filled requests first, or (b) a visible High flag, or both | Both (a) and (b) |
| O6 | Founder name on footer | Not shown until confirmed |
| O7 | Hosting for frontend and API | Undecided (not needed until M11) |
| O8 | Should customers see a confirmation after WhatsApp opens | Yes: "Enquiry sent to WhatsApp" toast + record in Enquiries |

## Superseded (do not implement)
- Price, grams and GST on product pages and cards (replaced by D1).
- Cart with totals and checkout (replaced by D6 card page).
- Aadhaar required at registration (replaced by D11).
- Storing customisation images (replaced by D9).
- PostgreSQL / Next.js backend proposals in old research (replaced by D17).
- Old AGENT.MD and old planning files (replaced by this set).

## Master brief overrides (take precedence over earlier decisions)

- D26. Showcase and enquiry site. NO price, grams, GST, making, wastage or payment text, filter or sort on any public page. Cost is "on enquiry".

- D27. Customisation requests store TEXT ONLY (including desired grams). The reference image goes to WhatsApp only; never stored in MongoDB or Cloudinary.

- D28. Aadhaar: optional image/PDF upload on the profile page only; Cloudinary authenticated; admin views are signed (5 minutes) and audited.

- D29. Owner WhatsApp number from .env (OWNER_WHATSAPP_NUMBER), served by GET /api/v1/config. Never hard-coded. Secrets live only in .env: never print, log or commit values.

- D30. Public key for designs is designCode (e.g. SA-G-001) in every route and link.

- D31. Buy flow: signed out -> /signin?returnTo=/product/<code> -> back to the SAME product page -> Buy again. Signed in, profile incomplete -> /profile (missing fields highlighted). Complete -> server creates enquiry records and returns a wa.me URL -> open in a new tab + toast. Profile complete = full name, verified email, verified phone, address, pincode. returnTo must start with "/" and not "//"; otherwise it becomes "/".

- D32. Likes = browsing list. Card = buying list (Buy per item, "Buy all", max 20 designs per message). Both require login.

- D33. WhatsApp text is built on the server: greeting line; per design: "<name> (<code>)", product URL, up to 3 image URLs; then name, phone, email, address, pincode; then "Please share the cost and timeline for these designs. Thank you."

- D34. Out of stock: card stays visible, "Out of stock" badge, softened image, button "Enquire for similar" (same category, in stock). Invisible or draft designs are 404 for the public.

- D35. Order count badge appears only when the admin setting is on (default source: unique users per design who enquired).

- D36. Designs use soft delete. Admin deleting removes Cloudinary assets of the design.

- D37. Phone OTP provider is not chosen: adapter interface; in development the code is logged and returned; in production the phone step returns 503 with a clear message. Email OTP uses SMTP (Brevo) from .env through nodemailer.

- D38. CSRF: every POST/PATCH/PUT/DELETE must carry Origin equal to CLIENT_ORIGIN and header X-Requested-With: ShinAura. Cookie sa_session: HttpOnly, Secure in production, SameSite=Lax.

- D39. Passwords: bcryptjs cost 12; 8+ chars with upper, lower, digit, symbol; not containing name or email. Login limit 5 per 15 minutes per IP and per identifier; generic error text.

- D40. Colours: maroon #6B1E2E and gold #B8864B are the dominant pair. White default background; beige silk (assets/brand/silk-bg.jpg) only on hero, footer and 2-3 bands. Product image tiles keep the product tint (never a white box). Green #1F4D3A for small accents only. You may add creative accents in the same family (rose gold, champagne, deep plum, warm bronze, soft ivory) for small details only; record each in DESIGN.md (name, hex, use, contrast) and mirror it in tailwind.config.js. No colour outside DESIGN.md appears in code.

- D41. Fonts: Cormorant Garamond (headings), Montserrat (UI/body), Dancing Script (max two words per view). Text contrast WCAG AA. Respect prefers-reduced-motion.

- D42. Images: use the existing demo set in src/client/public/images/demo/ (26 WebP + manifest) for every slot. Logo: src/client/public/images/demo/brand/shinaura-monogram.webp and shinaura-wordmark.webp (business card in assets/brand/business-card.pdf). Never wait for photos. The owner replaces images later; keep file names stable and every image behind one helper so replacement needs no code change.

- D43. Seed script (idempotent, npm run seed in src/server): creates the admin account (email from ADMIN_SEED_EMAIL, password from ADMIN_SEED_PASSWORD in .env; ask only if absent), settings, landing content, and about 24 demo designs across gold, diamond, polki, gemstone, silver using the demo images as local URLs, so the whole site works with no manual data entry.

- D44. Only signed-in customers see the custom request weight field. The required reference image is previewed on-device and attached by the customer in WhatsApp.
