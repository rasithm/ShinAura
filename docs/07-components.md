# 07 — Components (specs)

Read when: creating a reusable component. Each component lists props, states and rules. Build each once and reuse.

## Header
- Left: logo (monogram + wordmark). Centre: search input with suggestions; camera icon (→ Custom page); mic icon (voice search, hidden if unsupported). Right: Custom (diamond icon), Find us (store icon), Likes (heart with count), Profile (avatar icon), Card (bag icon with count).
- Mega menu (desktop, hover and keyboard focus): Gold, Diamond, Polki, Gemstone, Silver, Custom. Each panel: sub-category links, occasion links, one promo card. No price links.
- Profile hover/focus panel: signed out → Sign in, Sign up. Signed in → My profile, Likes, Card, Log out. Opens on hover (desktop) and on click (touch).
- Mobile: logo + search icon + menu button; full-screen menu sheet with accordion categories.
- States: default, hover, focus-visible, open, search focused, mic listening (pulse, label "Listening…"), disabled icons when count is zero (still clickable).

## Footer (business-card design)
- Background: silk image with ink overlay 60% for contrast (or as DESIGN.md allows).
- Content: monogram; tagline; category line "CUSTOM JEWELLERY • DIAMONDS • GOLD • SILVER" (letter-spaced, small caps); contact lines with icons: phone, email, website, Instagram; links (Care guide, Ring size, Delivery and returns, Terms, Privacy, Contact).
- Values come from config (phone is the placeholder until owner gives the real number).
- Mobile: single column, centred.

## Design card (DesignCard)
- Props: design (summary), showOrderCount, liked, onLike, onAddToCard (optional), variant ('grid' | 'list').
- States: default, hover (second image), focus-visible, liked, out-of-stock, loading (skeleton), error (retry).
- Keyboard: Enter opens the design; Space toggles like when the heart is focused.

## Product gallery (ProductGallery)
- Props: images (primary, hover ignored here, gallery), alt text.
- If one image: static. If more than one: auto carousel right-to-left every 4s, pause on hover/focus, arrows, dots, swipe on touch, thumbnails below on desktop.
- Zoom on click (desktop) using a modal with Escape to close.

## Card-strip / moving carousel (MovingCards)
- Props: items, direction ('rtl' default), speed, autoplay, pauseOnHover.
- Loops by duplicating items; the loop length equals item count × card width.
- Count-driven: if items < 4, no auto-motion (static row with arrows). If items ≥ 4, auto motion.
- Reduced motion: static with arrows.

## Hero banner (HeroCarousel)
- Props: slides (image, headline, cta, silk overlay). Auto-advance 5s, dots, arrows, pause on hover.
- One CTA per slide (rule: one primary CTA per view).

## Filter bar (FilterBar)
- Chips for active filters (removable), "Filters" button opening a panel (desktop: right drawer; mobile: bottom sheet). Sort dropdown on the right (Newest, Name A–Z, Most liked, Most enquired when count is on).
- Panel sections: Metal, Stone, Occasion, Gender, Product type, Stock. Apply and Clear all buttons. Filters reflected in URL query.

## Buy button (BuyButton)
- Props: designCode, state (from auth + profile). Label: "Buy on WhatsApp" (signed in + complete), "Sign in to buy" (signed out), "Complete profile to buy" (incomplete).
- Click: performs gating from docs/02-user-flow.md Journey B. Disabled while request is in flight; shows spinner.

## Likes and Card list items
- Same DesignCard with variant 'list': heart remove (Likes) or Buy + Remove (Card).

## Profile checklist (ProfileChecklist)
- Shows items: name, email verified, phone verified, address, pincode. Each item shows a check or a fix link. Aadhaar card optional with clear "Optional" tag.

## Customisation form (CustomForm)
- Sections: Contact (prefilled), Jewellery (type, metal, occasion), Weight (grams, required for gold/silver/platinum; helper "Approximate desired weight in grams"), Design (description, target date, budget note), Reference image (preview; instruction to attach the same image in WhatsApp).
- On submit: validation summary at top; success state shows "Open WhatsApp" button if popup blocked, and "Copy summary".

## Admin components
- AdminNav (left cards with icon and count), DataTable (sort, pagination 20/page, sticky header, row actions menu), FilterPanel, StatusToggle (Visible/Invisible, In/Out of stock), ConfirmDialog (destructive actions), ImageUploader (drag/drop, previews, primary/hover/gallery slots, delete image), PriorityBadge (High = maroon, Normal = muted, Low = border).

## Shared
- Button, IconButton, Chip, Card, Badge (New = gold, Custom = green accent, Out of stock = danger outline), Toast, Skeleton, EmptyState, ErrorState, Modal, Input, Select, Textarea, FileInput, Toggle, Tabs, Pagination.
