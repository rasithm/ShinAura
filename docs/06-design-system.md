# 06 — Design system (how to apply DESIGN.md)

Read when: building any UI. Values live in root DESIGN.md. Do not copy values from here; reference tokens.

## Tailwind mapping
- Put DESIGN.md tokens in tailwind.config (colors, fontFamily, fontSize, spacing, borderRadius, boxShadow, transitionDuration).
- Use semantic names in components: bg-page, text-heading, btn-primary, card, chip. Avoid raw hex in JSX.

## Layout
- Container: max-width 1280px, side padding 16px (mobile) / 32px (desktop).
- Grid for cards: 1 column < 480px, 2 columns 480–767px, 3 columns 768–1023px, 4 columns ≥ 1024px. Gap 20px (mobile) / 24px (desktop).
- Product page: two columns ≥ 1024px (gallery left, details right); stacked below.
- Admin: left nav 240px (collapses to top tabs < 900px); content cards in a 2-column grid ≥ 1280px.

## Card style (product card)
- White card, 12px radius, card shadow, border 1px var(--color-border).
- Image tile: 4:5 ratio, product tint background (or #F4F1EE), object-fit: contain for jewellery on white-ish tints, cover only for lifestyle images.
- Below image: category label (gold, 12px uppercase, letter-spacing 0.12em), name (Cormorant, 20px), metal · stone (muted 14px).
- Footer row: Like (heart button) and "View design" text link. No price. No grams.
- Hover (pointer devices only): card lifts 4px, shadow card-hover, hover image fades in over primary.
- Out of stock: badge "Out of stock" top-left, image slightly desaturated (filter: saturate(0.6)).

## Buttons
- Primary: bg maroon, text white, pill, height 48px, padding 0 24px. Hover: darken 8%. Disabled: 40% opacity, no pointer.
- Secondary: 1.5px gold border, text ink. Hover: gold fill 8%.
- Icon button: 40px circle, focus ring visible.

## Forms
- Labels above inputs (14px, ink). Helper text muted. Error text danger with icon.
- Input height 48px, border border color, radius 8px, focus border gold + ring.
- Group related fields in cards with headings. Required fields marked with *, not color alone.

## Feedback
- Toast bottom centre, ink background, white text, auto-dismiss 4s, role=status.
- Skeleton loaders for lists (same card shape). Empty state: cream panel, one line, one action.

## Imagery rules
- Use real images only when provided; placeholders from assets/placeholders with the same ratio.
- Every image has alt text. Decorative images use alt="".
- Serve WebP/AVIF via Cloudinary transforms (f_auto, q_auto, w_<needed>).

## Motion rules
- Respect prefers-reduced-motion: disable auto-carousels and transforms; keep opacity changes only.
- Carousel: pause on hover, focus, and when tab hidden. Arrow buttons and dot indicators always visible.
