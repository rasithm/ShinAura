# Responsive Specification — Tanishq Reference Site

- **Reference URL:** `https://www.tanishq.co.in/`
- **Scope:** Layout adaptation across 5 standard device viewports.

---

## 1. Master Viewport Breakpoint Matrix

| Breakpoint Key | Min Width | Max Width | Target Devices | Header Behavior | Catalog Grid | PDP Layout | Nav Presentation |
|:---|:---:|:---:|:---|:---|:---:|:---:|:---|
| **`xs` (Mobile Small)** | `320px` | `375px` | iPhone SE, Galaxy A-series | Compact 56px header; search is an icon overlay | 2 columns (150px cards, tight 8px gap) | Single column, sticky bottom CTA bar | Fullscreen slide drawer |
| **`sm` (Mobile Standard)** | `376px` | `640px` | iPhone 14/15/16, Pixel 8 | 56px header; search bar full-width or toggle | 2 columns (170px cards, 12px gap) | Single column, swipe carousel gallery | Fullscreen slide drawer |
| **`md` (Tablet Portrait)**| `641px` | `768px` | iPad Mini, iPad 10.2" | Header shows logo, search, icons; nav in menu | 3 columns (210px cards, 16px gap) | Stacked layout; gallery top, purchase below | Collapsible drawer menu |
| **`lg` (Tablet Land / Laptop)**| `769px` | `1024px` | iPad Pro, Small laptops | Standard header with inline search; top nav bar | 3 columns (230px cards, 20px gap) | Split 2-column layout begins | Horizontal nav with dropdowns |
| **`xl` (Desktop Standard)**| `1025px` | `1440px` | Standard monitors, MacBook Pro | Full desktop header + mega menu bar (1440px max) | 4 columns (260px cards, 24px gap) | 55% gallery (left) / 45% sticky buy panel (right) | Multi-column Mega Menu on hover |
| **`2xl` (Wide Desktop)** | `1441px`+ | - | 27" 4K displays, iMac | Centered 1440px container with auto side margins | 4 columns (max-width capped) | Max-width container capped to preserve line lengths | Mega Menu aligned to container bounds |

---

## 2. Key Component Responsive Adaptations

### A. Header & Navigation
- **Desktop (>=1025px):**
  - Utility top strip visible (announcement, store switcher, phone).
  - Main header contains Brand Logo, prominent central search omnibar, and 4 icon actions (Stores, Wishlist, Account, Cart).
  - Secondary navigation row with hover-activated mega menu.
- **Mobile (<768px):**
  - Utility strip condensed or hidden.
  - Hamburger menu icon on far left.
  - Logo centered or left-aligned.
  - Search transforms into a dedicated search bar below the header or a magnifying glass tap icon.
  - Account, Wishlist, and Cart icons stay pinned on the right.

### B. Product Listing Page (PLP)
- **Desktop (>=1025px):**
  - Left sidebar (width: 280px) contains all filter facet accordions (Price slider, Karat, Metal, Gemstone, Occasion).
  - Right area hosts active filter chips, sort dropdown, and a 4-column product card grid.
- **Mobile (<768px):**
  - Sidebar is completely hidden.
  - Replaced by a floating bottom bar with two equal halves: `Sort` and `Filter (N)`.
  - Tapping `Filter` opens a 90% height slide-up bottom sheet with accordion groups and a sticky bottom "Apply Filters" CTA button.
  - Grid displays 2 cards per row with compact metadata (price, title clamped to 1 line, wishlist heart).

### C. Product Detail Page (PDP)
- **Desktop (>=1025px):**
  - Split 2-column layout: Left column hosts the vertical thumbnail carousel and large zoom viewer; right column hosts sticky buy details (price, pincode checker, size selector, Add to Bag / Buy Now).
- **Mobile (<768px):**
  - Single continuous scroll column.
  - Gallery becomes a touch-friendly horizontal swipe carousel with pagination dots.
  - Purchase details follow immediately below.
  - A persistent sticky action bar pins to the bottom of the viewport containing the product price and "Add to Bag" button.

