# Route Map — Tanishq Reference Site to Local Next.js App

- **Reference URL:** `https://www.tanishq.co.in/`
- **Target Implementation Framework:** Next.js 16 (App Router) + shadcn/ui + Tailwind CSS v4
- **Conventions:** Per `AGENTS.md`, source routes map to `src/app/`, components to `src/components/sites/tanishq/`, assets to `public/sites/tanishq/`, and documentation to `docs/research/tanishq/`.

---

## 1. Route Mapping Table

| Source Reference URL | Proposed Next.js App Route | Template ID | Destination Page Component | Status / Priority |
|:---|:---|:---:|:---|:---:|
| `https://www.tanishq.co.in/` | `/` | `T-HOME` | `src/app/page.tsx` | Critical |
| `https://www.tanishq.co.in/shop/jewellery?lang=en_IN` | `/shop/jewellery` | `T-PLP` | `src/app/shop/[category]/page.tsx` | Critical |
| `https://www.tanishq.co.in/shop/earring?lang=en_IN` | `/shop/earring` | `T-PLP` | `src/app/shop/[category]/page.tsx` | Critical |
| `https://www.tanishq.co.in/shop/finger-rings?lang=en_IN` | `/shop/finger-rings` | `T-PLP` | `src/app/shop/[category]/page.tsx` | High |
| `https://www.tanishq.co.in/shop/pendants?lang=en_IN` | `/shop/pendants` | `T-PLP` | `src/app/shop/[category]/page.tsx` | High |
| `https://www.tanishq.co.in/shop/mangalsutra?lang=en_IN`| `/shop/mangalsutra` | `T-PLP` | `src/app/shop/[category]/page.tsx` | High |
| `https://www.tanishq.co.in/shop/chains?lang=en_IN` | `/shop/chains` | `T-PLP` | `src/app/shop/[category]/page.tsx` | High |
| `https://www.tanishq.co.in/shop/gold-coin?lang=en_IN` | `/shop/gold-coin` | `T-PLP` | `src/app/shop/[category]/page.tsx` | High |
| `https://www.tanishq.co.in/product/<slug>-<sku>.html` | `/product/[slug]` | `T-PDP` | `src/app/product/[slug]/page.tsx` | Critical |
| `https://www.tanishq.co.in/cart?lang=en_IN` | `/cart` | `T-CART` | `src/app/cart/page.tsx` | High |
| `https://www.tanishq.co.in/wishlist` | `/wishlist` | `T-CART` | `src/app/wishlist/page.tsx` | High |
| `https://www.tanishq.co.in/search?q=<query>` | `/search` | `T-SEARCH`| `src/app/search/page.tsx` | High |
| `https://stores.tanishq.co.in/` | `/stores` | `T-LOCATOR`| `src/app/stores/page.tsx` | Medium |
| `https://www.tanishq.co.in/help-faqs.html` | `/help-faqs` | `T-CMS` | `src/app/help-faqs/page.tsx` | Medium |
| `https://www.tanishq.co.in/about-us` | `/about-us` | `T-CMS` | `src/app/about-us/page.tsx` | Medium |

---

## 2. Dynamic Query Parameter Conventions

The Next.js catalog route `src/app/shop/[category]/page.tsx` reproduces the query parameter conventions discovered on the live site:

- **Price Range:** `?pmin=0&pmax=25000`
- **Metal Purity:** `?prefn1=metal&prefv1=22KT`
- **Occasion:** `?prefn1=occasion&prefv1=Office%20Wear`
- **Sort Rule:** `?srule=price-low-to-high` (options: `popularity`, `price-low-to-high`, `price-high-to-low`, `new-arrivals`)
- **Pagination:** `?page=2`

