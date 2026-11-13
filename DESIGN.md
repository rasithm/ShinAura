# DESIGN.md — ShinAura design tokens (source of truth)

Replaces the Tanishq-extracted file. The old extraction (blue accents, 6 font names, duplicate motion values) is archived and must not be used.

## Palette (two primaries, one accent)
| Token | Hex | Use |
|---|---|---|
| --color-maroon | #6B1E2E | Primary: headings, primary buttons, prices-free emphasis, focus ring |
| --color-gold | #B8864B | Primary: monogram, dividers, hover underline, active nav, badges |
| --color-ink | #3A2A22 | Body text (warm dark brown from the business card) |
| --color-muted | #7A6A60 | Secondary text, captions |
| --color-white | #FFFFFF | Default page and card background |
| --color-cream | #F7EFE6 | Soft section background, empty states |
| --color-silk | image: assets/brand/silk-bg.jpg | Hero, footer, landing section backgrounds only |
| --color-green | #1F4D3A | Accent only: small labels ("Custom"), success chips, confirm states. Never a large fill. |
| --color-border | #E6D8CC | Card borders, dividers |
| --color-danger | #A4262C | Errors and destructive actions only |

Contrast: maroon on white and ink on white pass WCAG AA. Gold text on white is for large text or icons only; use ink for small text.

## Typography
- Headings: Cormorant Garamond (600, 700). Fallback: Georgia, serif.
- Body and UI: Montserrat (400, 500, 600). Fallback: Arial, sans-serif.
- Script (decorative only, max 2 words per view): Dancing Script.
- Scale (px / line-height): xs 12/16, sm 14/20, base 16/24, lg 18/26, xl 22/28, 2xl 28/34, 3xl 36/42, hero 56/60.
- Weights: 400, 500, 600, 700 only.

## Spacing (4px grid)
4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80. No other values.

## Radius
Cards 12px. Buttons and chips 999px (pill). Inputs 8px. Images inside cards 12px top corners only.

## Elevation
- card: 0 4px 14px rgba(58,42,34,0.08)
- card-hover: 0 14px 28px rgba(107,30,46,0.14)
- sheet/menu: 0 18px 40px rgba(0,0,0,0.12)

## Motion
- Hover lift/zoom: 250–300ms ease-out.
- Second image fade on hover: 300ms.
- Carousel auto-advance: every 3.5s, pauses on hover and focus, respects prefers-reduced-motion (no auto-advance when reduced).
- Page transitions: none beyond a 150ms fade.

## Background rules
- Default page background: white.
- Silk background: hero, footer, and section bands on the landing page only.
- Product image tiles: the product's own tint (from the product `tint` field) or a neutral #F4F1EE. Never white, so product colours stay accurate.
- Admin portal: white and cream only (no silk), for data readability.

## Components visual rules
- Buttons: primary = maroon fill, white text. Secondary = gold outline, gold text (large) or ink (small). Ghost = ink text, underline on hover.
- Chips and filters: white with border, active = maroon fill.
- Labels/badges: "Custom" uses green accent; "New" uses gold; "Only a few left" is not used (no stock urgency).
- Focus ring: 2px gold outline with 2px offset, visible on every interactive element.
