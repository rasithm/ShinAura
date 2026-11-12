# Page Asset Inventory — HOME-001 (Homepage)

- **Page ID:** `HOME-001`
- **Audit Target:** Public Media Assets, Vectors, and Fonts directly observed on Homepage.

---

## 1. Core Brand & Typography Assets

| Asset Name | Source URL / Observed Path | Format | Role / Usage | Implementation Guidance |
|:---|:---|:---:|:---|:---|
| **Tanishq Master Logo** | `/on/demandware.static/Sites-Tanishq-Site/-/default/.../images/logo.svg` | SVG / PNG | Header & Footer Brand Identity | Must be replaced with original/authorized brand asset for cloned project. |
| **Nunito Sans Regular Font**| `/on/demandware.static/Sites-Tanishq-Site/-/default/dwb84e28a8/fonts/nunitosans-regular-webfont.woff2` | WOFF2 | Primary UI Body Font | Free open-source Google font; load via `next/font/google`. |
| **Nunito Sans Bold Font** | Declared in inline `@font-face` stylesheet | WOFF2 | Headings, bold prices, tab navigation | Free open-source Google font; load via `next/font/google`. |
| **Swiper Slider Stylesheet** | `/on/demandware.static/Sites-Tanishq-Site/-/en_IN/v1793607725247/css/experience/components/commerceLayouts/swiperSlider.css` | CSS | Carousel layout & transition effects | Replaced cleanly with Embla Carousel / Shadcn Carousel in Next.js. |

---

## 2. Media & UI Assets

| Asset Category | Observed Source Pattern | Dimensions / Ratio | Formats | Replacement Guidance |
|:---|:---|:---:|:---:|:---|
| **Hero Banners** | Demandware static CDN (`/on/demandware.static/...`) | Desktop: `1920x600`, Mobile: `750x900` | WebP / JPEG | High-resolution editorial jewelry banners |
| **Category Icons** | CDN category circles | `160x160` (1:1 circular) | WebP / PNG | High-quality jewelry product isolated renders on white/neutral |
| **Product Thumbnails** | Product media server | `600x600` (1:1 square) | WebP / JPEG | Clean studio shot with neutral studio shadow |
| **Tata Trust Icons** | SVG inline icons & sprite symbols | `32x32` / `48x48` | SVG | Clean line/vector icons (Certification, Scale, Box, Truck) |
| **Payment Badges** | Footer payment partner logos | `40x24` | SVG / PNG | Visa, Mastercard, RuPay, UPI, NetBanking logos |

