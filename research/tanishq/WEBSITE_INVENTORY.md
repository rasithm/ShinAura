# Website Inventory — Tanishq Reference Site

- **Reference URL:** `https://www.tanishq.co.in/`
- **Total Discovered Unique URLs:** 244 (Extracted from public header, mega menus, promotional banners, and footer)
- **Primary Backend Clue:** Salesforce Commerce Cloud (`/on/demandware.store/`, `/on/demandware.static/`) fronted by Cloudflare CDN/Security.
- **Audited Discovery Source:** Live Chromium DOM dump of `https://www.tanishq.co.in/`.

---

## 1. Discovered Page Inventory

| ID | Page Name | URL | Page Type | Discovery Source | Research Status | Priority |
|:---|:---|:---|:---|:---|:---|:---|
| **HOME-001** | Tanishq Homepage | `https://www.tanishq.co.in` | Homepage | Root Entry | **Inspected** (DOM Dump + Screenshot) | Critical |
| **CART-001** | Shopping Cart | `https://www.tanishq.co.in/cart?lang=en_IN` | Shopping Cart | Header Action Icon | Discovered (In Review) | High |
| **LOCATOR-001** | Store Locator Portal | `https://stores.tanishq.co.in/` | Store Locator | Utility Navigation | Discovered | Medium |
| **CMS-001** | Help & FAQs | `https://www.tanishq.co.in/help-faqs.html` | Informational / CMS | Utility Bar | Discovered | Medium |
| **COLLECTION-001** | Natural Diamonds Hub | `https://www.tanishq.co.in/natural-diamonds?lang=en_IN` | Campaign / Collection Landing | Top Utility Bar | Discovered | High |
| **COLLECTION-002** | Diwali Jewellery Special | `https://www.tanishq.co.in/shop/diwali-jewellery?lang=en_IN` | Campaign / Collection Landing | Mega Menu Promo | Discovered | High |

### Representative Product Listing Pages (PLP)

| ID | Page Name | URL | Page Type | Discovery Source | Research Status | Priority |
|:---|:---|:---|:---|:---|:---|:---|
| **PLP-001** | All Jewellery Catalog | `https://www.tanishq.co.in/shop/jewellery?lang=en_IN` | Product Listing Page | Mega Menu Root | Discovered (Representative) | Critical |
| **PLP-002** | Earrings Collection | `https://www.tanishq.co.in/shop/earring?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-003** | Pendants Collection | `https://www.tanishq.co.in/shop/pendants?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-004** | Finger Rings Collection | `https://www.tanishq.co.in/shop/finger-rings?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-005** | Mangalsutra Collection | `https://www.tanishq.co.in/shop/mangalsutra?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-006** | Chains Collection | `https://www.tanishq.co.in/shop/chains?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-007** | Nose Pins Collection | `https://www.tanishq.co.in/shop/nosepins?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-008** | Necklaces Collection | `https://www.tanishq.co.in/shop/necklaces?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-009** | Necklace Sets | `https://www.tanishq.co.in/shop/necklace-set?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-010** | Bangles Collection | `https://www.tanishq.co.in/shop/bangles?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-011** | Bracelets Collection | `https://www.tanishq.co.in/shop/bracelets?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-012** | Gold Coins Catalog | `https://www.tanishq.co.in/shop/gold-coin?lang=en_IN` | Product Listing Page | Category Navigation | Discovered | High |
| **PLP-013** | Filter: Price <25K | `https://www.tanishq.co.in/shop/jewellery?lang=en_IN&pmin=0&pmax=25000` | Product Listing Page (Filtered) | Mega Menu Price Facet | Discovered | Medium |
| **PLP-014** | Filter: Price 25K-50K | `https://www.tanishq.co.in/shop/jewellery?lang=en_IN&pmin=25000&pmax=50000` | Product Listing Page (Filtered) | Mega Menu Price Facet | Discovered | Medium |
| **PLP-015** | Filter: Price 50K-1L | `https://www.tanishq.co.in/shop/jewellery?lang=en_IN&pmin=50000&pmax=100000` | Product Listing Page (Filtered) | Mega Menu Price Facet | Discovered | Medium |
| **PLP-016** | Filter: Occasion: Office Wear | `https://www.tanishq.co.in/shop/jewellery?lang=en_IN&prefn1=occasion&prefv1=Office%20Wear` | Product Listing Page (Filtered) | Mega Menu Occasion Facet | Discovered | Medium |
| **PLP-017** | Filter: Occasion: Daily/Casual | `https://www.tanishq.co.in/shop/jewellery?lang=en_IN&prefn1=occasion&prefv1=Casual%20Wear` | Product Listing Page (Filtered) | Mega Menu Occasion Facet | Discovered | Medium |
| **PLP-018** | Filter: Gender: Women | `https://www.tanishq.co.in/shop/womens-jewellery?lang=en_IN` | Product Listing Page (Filtered) | Mega Menu Gender Facet | Discovered | Medium |

### Representative Product Detail Pages (PDP)

| ID | Page Name | URL | Page Type | Discovery Source | Research Status | Priority |
|:---|:---|:---|:---|:---|:---|:---|
| **PDP-001** | Classic Gold Ring / Bestseller | Observed in featured carousel product tiles | Product Detail Page | Homepage Carousel | In Inspection | Critical |
| **PDP-002** | Diamond Stud Earrings | Observed in trending collections | Product Detail Page | PLP / Category Feed | In Inspection | High |
| **PDP-003** | Heritage Bridal Necklace | Observed in wedding/rivaah section | Product Detail Page | Campaign Gallery | In Inspection | High |

---

## 2. Inventory Summary by Archetype

| Archetype Code | Template Description | Total Discovered Routes | Typical Routing Pattern |
|:---|:---|:---:|:---|
| **HOME** | Homepage & Brand Showcase | 1 | `/` |
| **PLP** | Product Listing & Faceted Catalog | 166 | `/shop/<category>?pmin=..&prefn1=..` |
| **PDP** | Product Detail & Specification Page | 3+ (Dynamic) | `/product/<slug>-<sku>.html` |
| **COLLECTION**| Curated Campaign & Editorial Landing | 2 | `/natural-diamonds`, `/shop/diwali-*` |
| **CART** | Bag, Item Breakdown & Estimate | 1 | `/cart?lang=en_IN` |
| **SEARCH** | Search Results & Autocomplete Overlay | Dynamic | `/search?q=<query>` |
| **LOCATOR** | Store Locator Geo Directory | 2 | `stores.tanishq.co.in` |
| **CMS** | Legal, Privacy, Help & FAQ | 5+ | `/help-faqs.html`, `/about-us` |
| **NAV** | Subcategory & Gender Navigation Routers | 64 | `/shop/<gender>-jewellery` |

*(Full raw listing of all 244 URLs is preserved in `docs/research/tanishq/raw_dumps/categorized_pages.json`).*

