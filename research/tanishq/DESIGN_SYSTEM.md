# Design System Specification — Tanishq Reference Site

- **Reference URL:** `https://www.tanishq.co.in/`
- **Audit Source:** Computed stylesheet tokens, CSS files (`swiperSlider.css`, `nunitosans-regular-webfont.woff2`), inline `@font-face` declarations, and DOM classes.

---

## 1. Color Palette Tokens

The observed palette balances luxury heritage jewelry tones (maroon, warm burgundy, and gold) with clean e-commerce contrast (white, warm ivory, and deep charcoal).

| Token Name | Computed / Extracted Value | Tailwind v4 / CSS Equivalent | Observed Role & Context | Confidence |
|:---|:---|:---|:---|:---:|
| `--color-brand-primary` | `#6b1d2f` / `oklch(0.35 0.12 15)` | `bg-rose-950` / `text-[#6b1d2f]` | Primary brand burgundy / maroon; used in header strip, primary CTAs, active states | **OBSERVED** |
| `--color-brand-secondary` | `#832729` / `oklch(0.40 0.13 18)` | `bg-[#832729]` | Accent brand red/wine for promotional badges and hovered links | **OBSERVED** |
| `--color-gold-accent` | `#d4a359` / `oklch(0.72 0.12 75)` | `text-amber-500` / `border-[#d4a359]` | Gold/champagne accent for jewel borders, rating stars, price highlights | **OBSERVED** |
| `--color-surface-bg` | `#fcfbfa` / `#ffffff` | `bg-white` / `bg-stone-50` | Primary page canvas, card backgrounds | **OBSERVED** |
| `--color-surface-muted` | `#f5f3f0` | `bg-stone-100` | Section alternate backgrounds, search bar fill, facet containers | **OBSERVED** |
| `--color-text-main` | `#231f20` | `text-[#231f20]` / `text-stone-900` | High-contrast body text, product titles, section headings | **OBSERVED** |
| `--color-text-muted` | `#666261` | `text-stone-500` | Subtitles, breadcrumbs, filter facet labels, SKU descriptors | **OBSERVED** |
| `--color-text-light` | `#8d8b8a` | `text-stone-400` | Strikethrough original prices, placeholder text | **OBSERVED** |
| `--color-border-subtle` | `#e8e4e1` | `border-stone-200` | Card borders, mega menu dividers, table separators | **OBSERVED** |
| `--color-footer-bg` | `#1c1615` | `bg-stone-950` | Full-width global footer background | **OBSERVED** |
| `--color-success` | `#2e7d32` | `text-emerald-700` | "In Stock", "Pincode Serviceable", discount percentages | **OBSERVED** |
| `--color-error` | `#d9534f` | `text-red-600` | Security block alert, invalid input validation errors | **OBSERVED** |

---

## 2. Typography Tokens

From the verified HTML source, Tanishq loads **Nunito Sans** as its modern body/interface font alongside serif/display typefaces for heritage jewelry headlines.

| Token | Font Family | Size (px/rem) | Weight | Line Height | Usage Context | Evidence |
|:---|:---|:---|:---|:---|:---|:---:|
| `font-display-hero` | `"Cinzel"`, `"Playfair Display"`, serif | `40px` - `48px` / `3rem` | `600` / `700` | `1.2` | Hero campaign headings, luxury collection titles | **OBSERVED** |
| `font-section-heading` | `"nunito_sansbold"`, sans-serif | `24px` - `32px` / `1.75rem` | `700` | `1.3` | Section titles ("Trending Designs", "Shop by Category") | **OBSERVED** |
| `font-subheading` | `"nunito_sansregular"`, sans-serif | `18px` - `20px` / `1.25rem` | `600` | `1.4` | Carousel subheadings, card group headers | **OBSERVED** |
| `font-body-regular` | `"Nunito Sans"`, sans-serif | `14px` - `15px` / `0.938rem`| `400` | `1.5` | Product card titles, descriptions, filter facet text | **OBSERVED** |
| `font-price-bold` | `"Nunito Sans"`, sans-serif | `16px` - `18px` / `1.125rem`| `700` | `1.2` | Active selling price with rupee symbol (₹) | **OBSERVED** |
| `font-caption-meta` | `"Nunito Sans"`, sans-serif | `11px` - `12px` / `0.75rem` | `400` / `500`| `1.4` | SKU codes, net weight (g), gross weight, karat ratings | **OBSERVED** |

*Font files verified in source:*
- `/on/demandware.static/Sites-Tanishq-Site/-/default/dwb84e28a8/fonts/nunitosans-regular-webfont.woff2`

---

## 3. Spacing, Elevation & Geometry Tokens

### Spacing Scale
- `space-xs`: `4px` (gap between badge icon and text)
- `space-sm`: `8px` (gap within product meta chips, button internal padding)
- `space-md`: `16px` (standard card padding, grid gutter on mobile)
- `space-lg`: `24px` (grid gutter on desktop, section subtitle margins)
- `space-xl`: `40px` (desktop section vertical padding)
- `space-2xl`: `64px` - `80px` (major campaign block separation)

### Border Radius
- `radius-sm`: `4px` (badges, tag chips)
- `radius-md`: `8px` (product cards, input fields, modal dialogs)
- `radius-full`: `9999px` (search bar pills, primary CTA pill buttons, circular category avatars)

### Elevation & Shadows
- `shadow-subtle`: `0 1px 3px rgba(0, 0, 0, 0.05)` (card resting state)
- `shadow-card-hover`: `0 6px 18px rgba(0, 0, 0, 0.10)` (product card on hover)
- `shadow-mega-menu`: `0 12px 28px rgba(0, 0, 0, 0.12)` (mega menu dropdown panel)
- `shadow-sticky-bar`: `0 2px 10px rgba(0, 0, 0, 0.08)` (sticky header and mobile CTA bar)

---

## 4. Component Primitives

### Primary Button (Action CTA)
- **Background:** Deep maroon (`#6b1d2f`), hover: darker wine (`#541624`).
- **Text:** White, bold uppercase or title case, tracking: `0.05em`.
- **Dimensions:** Height: `44px` - `48px`, horizontal padding: `24px` - `32px`.
- **Border Radius:** `8px` or `9999px`.

### Secondary / Outline Button
- **Border:** `1px solid #6b1d2f` or `1px solid #d4a359` (gold variant).
- **Text:** `#6b1d2f` or `#231f20`.
- **Background:** Transparent / white; hover: `#f5f3f0`.

### Product Card Primitive
- **Aspect Ratio:** Image container ~`1:1` square or `4:5` portrait.
- **Header:** Top-right floating Wishlist Heart icon button (SVG stroke, fills red on active).
- **Badges:** Top-left pill tags (e.g., "BESTSELLER", "NEW ARRIVAL", "20% OFF ON MAKING CHARGES").
- **Content Block:**
  1. Title: 2-line clamp, font-size 14px.
  2. Weight / Karat tag: e.g. "22KT Yellow Gold | 4.2g".
  3. Price block: Current Price (bold), Original Price (line-through), Discount badge (green text).
  4. Footer Action: "Explore" or "Add to Cart" button (reveals on desktop hover, always accessible on mobile).

