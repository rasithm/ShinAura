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
