# ShinAura Roadmap

## Phase Overview

- [ ] **Phase 1: Project Foundation & Design System Scaffolding**
  - Setup Vite + React + TypeScript + Tailwind CSS project structure.
  - Configure Tailwind color palette matching the extracted design tokens (`--primary: #00A1E0`, `#832729`, `#300708`, background neutrals).
  - Configure Google Fonts (`Fraunces` / serif for headings, clean sans-serif for UI).
  - Implement base UI components (Button, Badge, Modal, Drawer, Breadcrumb, Rating).
  - Setup mock data repository for products, categories, and certifications.

- [ ] **Phase 2: Global Navigation, Header & Luxury Landing Page**
  - Implement responsive Header / Navbar with category megamenu, search, wishlist & cart counters.
  - Build Landing Page hero slider / festive banners.
  - Build Category showcase grid (Gold, Diamond, Solitaire, Daily Wear, Wedding).
  - Build Trust highlights (BIS Hallmark, Certified Diamonds, Easy Exchange).
  - Build Curated Bestsellers carousel and Customer Review testimonials.
  - Implement comprehensive luxury e-commerce footer.

- [ ] **Phase 3: Catalog & Collection Pages (Gold & Diamond Browsing)**
  - Implement reusable Collection / Catalog layout with filter sidebar and sorting bar.
  - Implement Gold Collection view with karat (22KT/18KT), weight, and price range filters.
  - Implement Diamond Collection view with carat, diamond cut/clarity, and metal tone filters.
  - Implement interactive Product Card with hover image switch, wishlist toggle, and quick specs.

- [ ] **Phase 4: Product Detail Page (PDP) & Rich Jewellery Specifications**
  - Build interactive multi-angle image gallery with thumbnail preview.
  - Build Product Information module: title, SKU, price with breakdown tooltip (Gold rate + Making + Stones + GST).
  - Implement Ring/Bangle size selector with size measurement guide dialog.
  - Implement Pincode delivery eligibility & ETA checker.
  - Implement Product specifications accordion (Metal details, Diamond specs, Certification details).

- [ ] **Phase 5: Cart, Wishlist & Mock Checkout Workflow**
  - Setup client-side Cart & Wishlist state management with LocalStorage persistence.
  - Build slide-over Cart drawer and dedicated Cart view.
  - Add promo code / coupon validation with live discount recalculation.
  - Build step-by-step mock Checkout flow (Shipping Address -> Delivery Method -> Payment Summary -> Order Success).

- [ ] **Phase 6: Polish, Responsive Testing & Final Verification**
  - Verify mobile and tablet responsiveness across all views.
  - Conduct visual audit against design tokens and UX consistency.
  - Verify production build with Vite (`npm run build`).

