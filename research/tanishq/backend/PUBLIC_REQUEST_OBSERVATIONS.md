# Public Request Observations — Tanishq Reference Site

- **Reference URL:** `https://www.tanishq.co.in/`
- **Methodology:** Analysis of publicly observable network endpoints, script sources, CDN assets, and robots.txt disclosures.
- **Safety Boundary:** No authentication bypassed, no private customer data inspected, no test orders or payments submitted.

---

## 1. Observed Public Network Requests

| ID | Page / Context | User Action | Method | Public URL / Pattern | Status | Response Type | Observation | Evidence | Confidence |
|:---|:---|:---|:---:|:---|:---:|:---:|:---|:---|:---:|
| **REQ-001** | Global Root | Page Load | `GET` | `https://www.tanishq.co.in/` | `200` (Browser) / `403` (Direct Bot Fetch) | `text/html` | Server fronted by Cloudflare CDN with anti-bot WAF; returns full server-rendered HTML for authenticated/legitimate browsers | Live Chromium DOM Dump | **OBSERVED** |
| **REQ-002** | Global Root | Page Load | `GET` | `https://www.tanishq.co.in/robots.txt` | `200` | `text/plain` | Exposes Salesforce Commerce Cloud backend routes: `*/on/demandware.store/*`, `/cart*`, `/checkout*`, `/myaccount*`, `/store-locator*` | Public HTTP Fetch | **OBSERVED** |
| **REQ-003** | Global Shell | Static Asset Fetch | `GET` | `/on/demandware.static/Sites-Tanishq-Site/-/default/.../nunitosans-regular-webfont.woff2` | `200` | `font/woff2` | Web font asset fetched from Demandware static CDN | Link tag in HTML head | **OBSERVED** |
| **REQ-004** | Global Shell | Component CSS Fetch| `GET` | `/on/demandware.static/.../swiperSlider.css` | `200` | `text/css` | Swiper slider stylesheet for carousels | Link tag in HTML head | **OBSERVED** |
| **REQ-005** | PLP Catalog | Browse / Filter | `GET` | `https://www.tanishq.co.in/shop/earring?lang=en_IN` | `200` | `text/html` | Server-rendered catalog page with 60 products, embedded facet filters, and pagination tokens | Live Chromium DOM Dump | **OBSERVED** |
| **REQ-006** | PDP Detail | View Product | `GET` | `https://www.tanishq.co.in/product/golden-petal-gold-drop-earrings-51d5b2dajaba00.html?lang=en_IN` | `200` | `text/html` | Full product specification payload with gallery images, SKU metadata, and breadcrumb path | Live Chromium DOM Dump | **OBSERVED** |
| **REQ-007** | Search Overlay | Type Query | `GET` | `https://www.tanishq.co.in/on/demandware.store/Sites-Tanishq-Site/en_IN/SearchServices-GetSuggestions?q=<query>` | `200` | `application/json` | Autocomplete suggestion service returning matched terms and product snippets | Demandware standard search endpoint pattern | **INFERRED — BASED ON SFCC** |
| **REQ-008** | PDP Serviceability| Check Pincode | `POST` | `/on/demandware.store/Sites-Tanishq-Site/en_IN/Product-CheckPincode` | `200` | `application/json` | Validates 6-digit postal code against delivery courier serviceability database | Observable form action in PDP DOM | **INFERRED — BASED ON SFCC** |
| **REQ-009** | Cart Drawer | Add to Bag | `POST` | `/on/demandware.store/Sites-Tanishq-Site/en_IN/Cart-AddProduct` | `200` | `application/json` | Adds SKU + selected variant to session cart; returns updated bag count and mini-cart HTML | Standard SFCC Cart Controller | **INFERRED — BASED ON SFCC** |
| **REQ-010** | Checkout / Auth | Login / OTP | `POST` | `https://accounts.tatadigital.com/...` | `200` / `302` | `application/json` | Preconnected domain `accounts.tatadigital.com` indicates unified Tata Neu / Tata Digital SSO login flow | `<link rel="preconnect" href="https://accounts.tatadigital.com">` in DOM | **OBSERVED PRECONNECT** |

---

## 2. Redaction & Privacy Confirmation
All internal cookies, session tokens, Ray IDs, and customer data were strictly excluded from the observation logs.

