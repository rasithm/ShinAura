# Global Layout & Shell Specification — Tanishq Reference Site

- **Reference URL:** `https://www.tanishq.co.in/`
- **Source Inspection Evidence:** Raw Chromium DOM dump and visual asset references.
- **Audited Target:** Desktop (1440px) & Mobile viewports.

---

## 1. Global Layout Architecture

```mermaid
graph TD
    A[Global Top Announcement Strip] --> B[Master Header Bar]
    B --> C[Mega Navigation Menu Bar]
    C --> D[Active Route Content Area]
    D --> E[Trust / Tata Value Proposition Banner]
    E --> F[Newsletter & App Download Strip]
    F --> G[Global Multi-Column Footer]
    G --> H[Copyright & Regulatory Disclosures]
```

---

## 2. Global Header Specification

### A. Top Utility & Announcement Strip
- **Purpose:** Highlights seasonal campaigns (e.g. "Festive offer is live!"), store switches ("Go To USA Website"), and customer service links.
- **Observed Height:** ~36px - 40px.
- **Background Color:** Deep burgundy / maroon (`#6b1d2f` or similar luxury wine tone) or warm muted charcoal depending on active festive campaign.
- **Text Styling:** White / light cream text, 12px - 13px, font weight: 500, letter spacing: 0.5px.
- **Key Elements:**
  - Left / Center: Campaign promotional announcement banner link (`/shop/gold-coin?lang=en_IN`).
  - Right: "Go To USA Website" button / external link, "Natural Diamonds" portal link, "Find a Store" link with pin icon.

### B. Master Header Bar
- **Observed Positioning:** Sticky top (`position: sticky; top: 0; z-index: 1000;`).
- **Background Color:** Pure white (`#ffffff`) or subtle off-white cream.
- **Box Shadow / Border:** Subtle lower border (`border-b: 1px solid #f0ece9`) or soft drop-shadow (`box-shadow: 0 2px 8px rgba(0,0,0,0.06)` on scroll).
- **Height:**
  - Desktop: ~72px - 80px.
  - Mobile: ~56px - 60px.
- **Layout Distribution (Desktop 1440px):**
  - **Left Section:**
    - Mobile: Hamburger toggle (`data-action="toggle-nav"`).
    - Desktop: Brand Logo (Tanishq vector/image logo with hallmark subtext "A TATA PRODUCT").
  - **Center Section:**
    - Prominent Search Bar: Rounded container (`border-radius: 9999px` or `8px`), search icon, placeholder text ("Search for Gold Jewellery, Diamond Rings, etc."), voice search / camera icon where supported.
  - **Right Section (Utility Actions):**
    - **Stores:** Pin icon with "Stores" label.
    - **Wishlist:** Heart icon with count badge (`/wishlist`).
    - **Account / Profile:** User silhouette icon with "Login / Sign Up".
    - **Cart / Bag:** Shopping bag icon with dynamic numeric badge (e.g., `[0]` count).

---

## 3. Mega Navigation Menu

- **Desktop Placement:** Immediately beneath the Master Header Bar, centered or left-aligned within a max-width container (`max-w-[1440px]`).
- **Trigger:** Pointer hover (`mouseenter`) on desktop; accordion click on mobile.
- **Primary Categories Observed:**
  1. **All Jewellery** (`/shop/jewellery?lang=en_IN`)
  2. **Earrings** (`/shop/earring?lang=en_IN`)
  3. **Finger Rings** (`/shop/finger-rings?lang=en_IN`)
  4. **Pendants** (`/shop/pendants?lang=en_IN`)
  5. **Mangalsutra** (`/shop/mangalsutra?lang=en_IN`)
  6. **Chains** (`/shop/chains?lang=en_IN`)
  7. **Nose Pins** (`/shop/nosepins?lang=en_IN`)
  8. **Necklaces & Sets** (`/shop/necklaces?lang=en_IN`, `/shop/necklace-set?lang=en_IN`)
  9. **Bangles & Bracelets** (`/shop/bangles?lang=en_IN`, `/shop/bracelets?lang=en_IN`)
  10. **Gold Coins** (`/shop/gold-coin?lang=en_IN`)
  11. **Collections** (Rivaah, Mia by Tanishq, Festive)
- **Mega Menu Panel Layout:**
  - **Columns 1 to 3:** Subcategories grouped by type (e.g. Studs, Drops, Hoops, Jhumkas, Chandbalis for Earrings).
  - **Column 4:** "Shop by Price" facets (`<25K`, `25K-50K`, `50K-1L`, `1L & Above`).
  - **Column 5:** "Shop by Occasion" facets (`Office Wear`, `Daily Wear`, `Traditional Wear`, `Party Wear`).
  - **Right Column / Featured Callout:** High-resolution promotional lifestyle banner with CTA button ("Explore Collection").

---

## 4. Global Footer Specification

- **Background:** Deep rich charcoal / brown (`#1c1615` or `#231f20`) with gold/bronze accent dividers.
- **Section 1: Tata Trust & Brand Assurance Banner**
  - "100% Certified Jewellery"
  - "Guaranteed Purity with Karatmeter"
  - "Easy 15-Day Exchange / Return"
  - "Secure Insured Shipping across India"
- **Section 2: Multi-Column Link Directory**
  - **Column 1: Customer Service** (Help & FAQs, Track Order, Return Policy, Book an Appointment, Contact Us)
  - **Column 2: About Tanishq** (The Tata Heritage, World of Tanishq, Careers, Sustainability, Corporate Gifting)
  - **Column 3: Shopping Guide** (Gold Rate Today, Jewellery Care Guide, Find a Store, Size Guide, Digital Gold)
  - **Column 4: Connect With Us & App Download** (Mobile app download badges for Google Play and Apple App Store, Social media icons: Facebook, Instagram, YouTube, X/Twitter, Pinterest)
- **Section 3: Bottom Legal & Copyright Bar**
  - Terms & Conditions | Privacy Policy | Disclaimer
  - "© 2026 Titan Company Limited. All Rights Reserved."

---

## 5. Global Floating Elements & Overlays

- **Chat / WhatsApp Concierge:** Floating circular icon at bottom-right (`position: fixed; bottom: 24px; right: 24px; z-index: 999;`).
- **Store Appointment Banner:** Bottom slide-in or floating widget promoting virtual consultations.
- **Back to Top:** Appears dynamically after scrolling past ~600px; smooth scrolls window to top.

