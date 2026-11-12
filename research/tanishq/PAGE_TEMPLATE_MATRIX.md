# Page Template Matrix — Tanishq Reference Site

- **Reference URL:** `https://www.tanishq.co.in/`
- **Scope:** Classification of observed routes by layout hierarchy, structural components, data requirements, and responsive paradigms.

---

## 1. Master Template Matrix

| Template ID | Template Name | Primary Observed Routes | Key Structural Components | Dynamic Data Requirements | Responsive Adaptation |
|:---|:---|:---|:---|:---|:---|
| **T-HOME** | Homepage & Brand Showcase | `/` | Announcement Strip, Brand Header, Mega Navigation, Hero Swiper Carousel, Category Circles, Curated Campaign Banners, Product Recommendations Carousel, Social Proof/Trust Badges, Footer Accordion/Links | Hero banners, trending products carousel, dynamic category thumbnails, promotional badges | Hero images swap to mobile aspect ratio; category circles become horizontal scroll; nav collapses to hamburger |
| **T-PLP** | Product Listing Page (Catalog) | `/shop/jewellery`, `/shop/earring`, `/shop/finger-rings`, etc. | Breadcrumbs, Category Title & Meta Count, Active Filter Chips, Sticky Filter Sidebar (Desktop), Sort Dropdown, Responsive Product Grid (2 to 4 cols), Load More / Pagination, SEO Content Block | Product items (ID, Title, Images, Price, Discount, Metal, Weight, Badges), Filter Facets (Metal, Price Range, Occasion, Stone, Gender), Sort Options | Desktop: Left sidebar filter; Mobile: Bottom slide-up filter drawer + floating filter/sort bar; 2-col product grid on mobile |
| **T-PDP** | Product Detail Page (Specs) | `/product/<slug>-<sku>.html` | Breadcrumbs, Media Gallery (Thumbnails + Main Zoom/Swipe), Title & SKU, Live Price Breakdown (Gold rate + making charges + diamond), Weight & Purity Specs, Size/Variant Selector, Pincode Delivery Estimator, Add to Cart / Buy Now CTAs, Accordions (Details, Certificate, Returns), Similar Products Carousel | Full product payload (SKU, Title, Metal Karat, Gross/Net Weight, Diamond Carat/Clarity, Making charges, Dynamic Stock, Certified Lab Badges) | Desktop: 2-column layout (sticky right details panel); Mobile: Single column, sticky bottom CTA bar (Add to Cart / Buy Now) |
| **T-COLLECTION** | Editorial / Campaign Landing | `/natural-diamonds`, `/shop/diwali-jewellery` | Full-width Hero Video/Banner, Editorial Storytelling Blocks, Lookbook Media Grid, Embedded Product Showcase Carousel, Craftsmanship Story | Campaign assets, rich media streams, curated product list | Visual-first typography scaling; horizontal media scroll on touch devices |
| **T-CART** | Shopping Bag & Order Summary | `/cart?lang=en_IN` | Stepper Header (Bag -> Address -> Payment), Cart Item Cards (Image, Title, Size, Metal, Price, Quantity Selector, Remove/Wishlist), Delivery Estimator Input, Order Value Breakdown, Trust Badges, Sticky Checkout CTA | Cart state (Items, Quantities, Discounts, Promo Codes, Taxes, Estimated Delivery Dates) | Desktop: 2-column layout; Mobile: Stacked view with sticky bottom checkout bar |
| **T-SEARCH** | Search Overlay & Results | `/search?q=...` | Live Search Input, Instant Suggestions Dropdown, Recent Searches, Popular Keywords, Product Suggestion Cards, Full Results Grid | Query-based autocomplete index, search result facet aggregations | Full-screen modal on mobile; dropdown overlay on desktop |
| **T-LOCATOR** | Store Locator Geo Portal | `stores.tanishq.co.in` | Search by City/Pincode/Current Location, Interactive Map (Google Maps / MapMyIndia), Store Cards (Address, Timings, Contact, Appointment Booking CTA) | Store database, GPS coordinates, store services/amenities | Desktop: Split view (list left, map right); Mobile: Tabbed toggle between List and Map view |
| **T-CMS** | Informational, Help & Policies | `/help-faqs.html`, `/about-us` | Sidebar Navigation, Breadcrumbs, Rich Text Content, Collapsible Accordions (FAQ categories), Contact Cards | Static markdown / rich text content | Single-column readable reading width (max-w-4xl) |

---

## 2. Shared vs. Page-Specific Component Distribution

| Component Group | Component Name | Used in Templates | Placement / Behavior |
|:---|:---|:---|:---|
| **Global Shell** | Announcement Strip | `T-HOME`, `T-PLP`, `T-COLLECTION`, `T-CMS` | Fixed top: Promotional notices, US store switcher link |
| **Global Shell** | Master Header | `T-HOME`, `T-PLP`, `T-COLLECTION`, `T-CMS` | Sticky top with logo, search box, store locator, wishlist, cart |
| **Global Shell** | Mega Navigation Menu | `T-HOME`, `T-PLP`, `T-COLLECTION` | Multi-column categorized dropdown on hover (Desktop) |
| **Global Shell** | Global Footer | All templates except minimal checkout | Comprehensive sitemap, social links, Tata trust badge, copyright |
| **Catalog** | Product Card | `T-HOME`, `T-PLP`, `T-PDP` (similar), `T-SEARCH` | Image ratio (~1:1 or 4:5), Wishlist heart, Title, Price, Discount |
| **Catalog** | Filter Facet Group | `T-PLP`, `T-SEARCH` | Accordion list with multi-select checkboxes and price sliders |
| **Commerce** | Price Breakdown Modal | `T-PDP`, `T-CART` | Itemizes Gold Value, Diamond Value, Making Charges, GST |
| **Commerce** | Pincode Serviceability Box | `T-PDP`, `T-CART` | Input field with "Check" button; displays estimated delivery dates |
| **Checkout Shell**| Minimal Checkout Header | `T-CART` (Proceed to Checkout) | Focused distraction-free header with trust badges and logo only |

