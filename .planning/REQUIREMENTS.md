# ShinAura Requirements

## Functional Requirements

### 1. Storefront & Home Experience (Landing Page)
- **REQ-HOME-01:** Responsive luxury navigation bar with brand logo, multi-level category navigation (Gold, Diamond, Solitaires, Gifts), search bar, wishlist counter, and cart icon.
- **REQ-HOME-02:** Hero showcase carousel promoting key festive/wedding collections with direct CTA links.
- **REQ-HOME-03:** Category exploration grid (Earrings, Rings, Necklaces, Bangles, Mangalsutra, Men's Jewellery).
- **REQ-HOME-04:** Trust and credibility section emphasizing BIS Hallmark, IGI/GIA Certification, 100% Exchange & Return policy.
- **REQ-HOME-05:** Bestsellers & New Arrivals horizontal scroll / responsive card display with quick wishlist toggle.
- **REQ-HOME-06:** Comprehensive e-commerce footer including store locator, customer care links, newsletter sign-up, and payment badges.

### 2. Collection & Catalog Browsing
- **REQ-CAT-01:** Gold collection page with category hero, sort options (Price Low-to-High, High-to-Low, Popularity, Newest), and multi-facet filtering (Purity: 18K/22K, Weight range, Price range).
- **REQ-CAT-02:** Diamond collection page with diamond-specific filter facets (Clarity: VVS, VS, SI; Color grade: D-F, G-H; Setting type).
- **REQ-CAT-03:** Product cards featuring primary image, hover secondary angle preview, discount tag, product title, metal type, live price, and quick "Add to Wishlist".

### 3. Product Detail Page (PDP)
- **REQ-PDP-01:** High-res image gallery with thumbnail navigation and interactive zoom.
- **REQ-PDP-02:** Detailed product specifications: Gross weight, Net metal weight, Diamond carat total, Purity (e.g. 22KT Yellow Gold), and certification.
- **REQ-PDP-03:** Transparent price breakdown modal/tooltip (Metal value + Diamond/Gemstone value + Making charges + GST).
- **REQ-PDP-04:** Ring/Bangle size selector with interactive size guide helper.
- **REQ-PDP-05:** Pincode delivery estimator with instant estimated delivery date feedback.
- **REQ-PDP-06:** Action buttons for "Add to Cart" and instant "Buy Now".

### 4. Cart & Wishlist Management
- **REQ-CART-01:** Slide-over / modal Cart drawer accessible from any page showing line items, selected sizes, quantities, and subtotal.
- **REQ-CART-02:** Wishlist view allowing one-click moving of items between wishlist and cart.
- **REQ-CART-03:** Coupon code application with instant order total recalculation.
- **REQ-CART-04:** Mock checkout process with address entry, delivery option selection, and mock payment gateway confirmation.

## Non-Functional Requirements
- **NFR-PERF-01:** Blazing fast client-side navigation using React Router and Vite's optimized build.
- **NFR-UI-01:** Strict adherence to extracted design tokens (`DESIGN.md` and `SKILL.md`) for color hierarchy, spacing, and typography.
- **NFR-RESP-01:** 100% mobile, tablet, and desktop responsive layout.

