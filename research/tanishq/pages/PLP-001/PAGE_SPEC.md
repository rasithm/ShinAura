# Page Specification — PLP-001 (Product Listing Page)

- **Page ID:** `PLP-001`
- **Page Title:** Buy Earrings Online | Latest Gold & Diamond Earring Designs | Tanishq
- **URL:** `https://www.tanishq.co.in/shop/earring?lang=en_IN`
- **Template:** `T-PLP`
- **Research Status:** **INSPECTED & VERIFIED**
- **Evidence:** Chromium Full DOM Dump (`plp_dump.html`, 1.77MB), Rendered Desktop Screenshot (`PLP-001-desktop-full.png`), 60 Unique PDP URLs Extracted

---

## 1. Visual Hierarchy & Section Order (Top to Bottom)

1. **Section 01: Global Header & Announcement Strip** (Identical to `HOME-001`)
2. **Section 02: Dynamic Breadcrumbs Bar**
   - Path: `Home > All Jewellery > Earrings`
   - Active link styles with subtle separators (`/` or `>`)
3. **Section 03: Category Banner & SEO Headline Block**
   - Title: "Earrings" (Display font, bold)
   - Product Count: e.g. "Showing 1,420 Designs"
   - Compact editorial summary describing the craftsmanship of studs, drops, and hoops
4. **Section 04: Subcategory Filter Pills (Horizontal Scroll Strip)**
   - Quick pills: "Studs", "Drop Earrings", "Hoops", "Jhumkas", "Chandbalis", "Sui Dhaga"
5. **Section 05: Primary Catalog Layout (2-Column Desktop Split)**
   - **Left Column (Filters Sidebar):** Width ~`280px` - `300px`, sticky/collapsible accordions
     - *Price:* Range facets (`<25K`, `25K-50K`, `50K-1L`, `>1L`) + Dual Slider
     - *Metal:* 22KT Gold, 18KT Gold, 14KT Gold, Rose Gold, Platinum
     - *Gemstone / Diamond:* Diamond, Pearl, Ruby, Emerald, Plain Gold
     - *Occasion:* Daily Wear, Work Wear, Festive, Wedding
     - *Gender:* Women, Kids, Men
     - *Earring Type:* Stud, Drop, Hoop, Huggie, Ear Cuff
   - **Right Column (Product Grid & Toolbar):**
     - **Toolbar Bar:** Active Filter Chips with "Clear All", Layout Switcher (3-col / 4-col view), Sort Dropdown ("Popularity", "Price: Low to High", "Price: High to Low", "New Arrivals")
     - **Product Grid:** 3 to 4 columns on desktop (1440px), 2 columns on mobile (390px)
     - **Card Elements:**
       - High-res product thumbnail with hover alternate angle
       - Wishlist heart toggle button
       - Product Title: e.g., "Golden Petal Gold Drop Earrings"
       - SKU identifier: `51d5b2dajaba00`
       - Purity badge: "22KT Yellow Gold"
       - Price: `₹34,520` (Bold) with original price and discount if applicable
6. **Section 06: Pagination & "Load More" Control**
   - Progress bar showing e.g., "Displaying 24 of 1,420 items"
   - High-contrast "View More Products" button
7. **Section 07: Category SEO & FAQ Accordion Block**
   - In-depth content explaining gold purity standards, Hallmark certification, return policies
8. **Section 08: Global Footer** (Identical to `HOME-001`)

