# Asset Inventory — Tanishq Reference Site

- **Reference URL:** `https://www.tanishq.co.in/`
- **Audit Target:** Global and Page-Level Assets, Fonts, Media, and Attribution Guidance.

---

## 1. Typography Assets

| Asset Name | Source Path / URL | Format | Font Family Name | License / Replacement Guidance |
|:---|:---|:---:|:---|:---|
| **Nunito Sans Regular** | `/on/demandware.static/Sites-Tanishq-Site/-/default/dwb84e28a8/fonts/nunitosans-regular-webfont.woff2` | WOFF2 | `"Nunito Sans"` / `"nunito_sansregular"` | Open Font License (Google Fonts). Use Next.js font loader (`next/font/google`). |
| **Nunito Sans Bold** | Declared in stylesheet `@font-face` rules | WOFF2 | `"nunito_sansbold"` | Open Font License. Use Next.js font loader (`weight: '700'`). |
| **Cinzel / Serif Display**| Hero editorial banner styling | WOFF2 | `"Cinzel"` / `"Playfair Display"` | Open Font License. Replace with standard serif display from Google Fonts. |

---

## 2. Brand Identity Assets

| Asset Name | Source Location | Format | Observed Dimensions | Replacement Guidance for Cloned Application |
|:---|:---|:---:|:---:|:---|
| **Tanishq Master Logo** | `/on/demandware.static/.../images/logo.svg` | SVG | ~180 × 42 px | **PROPRIETARY / TRADEMARKED.** Do not reuse Tanishq logo in a public clone. Replace with original project brand vector (e.g. "LuxeJewels / Aurum"). |
| **Tata Trust Sub-mark** | "A TATA PRODUCT" sub-brand mark | SVG | ~120 × 14 px | **PROPRIETARY.** Replace with custom brand tagline (e.g. "Certified Luxury Jewellery"). |
| **Favicon** | `/favicon.ico` | ICO | 32 × 32 px | Replace with custom project favicon in `src/app/favicon.ico`. |

---

## 3. Global Vector Icons (SVGs)

| Icon Identifier | Usage Context | Format | Observed Dimensions | Recommended Lucide-React Equivalent |
|:---|:---|:---:|:---:|:---|
| `icon-search` | Omnibar search input | SVG | 20 × 20 px | `<Search className="w-5 h-5 text-stone-600" />` |
| `icon-store` | Store locator pin | SVG | 20 × 20 px | `<MapPin className="w-5 h-5 text-stone-600" />` |
| `icon-wishlist` | Header & product cards | SVG | 22 × 22 px | `<Heart className="w-5 h-5" />` |
| `icon-account` | Login / profile trigger | SVG | 22 × 22 px | `<User className="w-5 h-5 text-stone-600" />` |
| `icon-cart` | Shopping bag | SVG | 22 × 22 px | `<ShoppingBag className="w-5 h-5" />` |
| `icon-chevron-down` | Filter accordions / dropdowns | SVG | 16 × 16 px | `<ChevronDown className="w-4 h-4" />` |
| `icon-close` | Modal / filter drawer close | SVG | 20 × 20 px | `<X className="w-5 h-5" />` |
| `icon-shield-check` | 100% Certified trust badge | SVG | 36 × 36 px | `<ShieldCheck className="w-9 h-9 text-[#d4a359]" />` |
| `icon-scale` | Purity guaranteed with Karatmeter | SVG | 36 × 36 px | `<Scale className="w-9 h-9 text-[#d4a359]" />` |
| `icon-refresh` | 15-day exchange policy | SVG | 36 × 36 px | `<RefreshCw className="w-9 h-9 text-[#d4a359]" />` |
| `icon-truck` | Insured delivery nationwide | SVG | 36 × 36 px | `<Truck className="w-9 h-9 text-[#d4a359]" />` |

---

## 4. Photography & Media Assets Guidance

- **Product Photography:** Tanishq's product shots (e.g. `51D5B2DAJABA00_1.jpg`) are proprietary commercial assets. For an independent reference implementation, use royalty-free jewelry photography (e.g. Unsplash Jewelry Collection or AI-generated luxury renders) placed under `public/images/products/`.
- **Hero & Campaign Banners:** Observed dimensions are `1920x600` (desktop) and `750x900` (mobile). Replace with authorized campaign imagery.

