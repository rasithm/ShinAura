# Proposed API Specification — Independent Implementation Blueprint

> [!NOTE]
> All endpoints defined below represent a **PROPOSED** REST API contract designed for an independent Next.js / Node.js backend.

---

## 1. Catalog & Navigation Endpoints

### `GET /api/categories`
- **Purpose:** Fetches the full multi-tier category navigation tree for the header and mega menu.
- **Auth:** Public
- **Response:** `200 OK`
```json
{
  "categories": [
    {
      "id": "cat_earrings",
      "slug": "earring",
      "name": "Earrings",
      "subcategories": [
        { "id": "sub_studs", "slug": "studs", "name": "Stud Earrings" },
        { "id": "sub_drops", "slug": "drops", "name": "Drop Earrings" }
      ],
      "featuredBanner": {
        "title": "Summer Drops",
        "imageUrl": "/images/banners/earrings-promo.webp",
        "link": "/shop/earring?collection=summer"
      }
    }
  ]
}
```

### `GET /api/products`
- **Purpose:** Fetches faceted and paginated product listings for PLPs and Search.
- **Query Params:**
  - `category` (string, optional)
  - `pmin` / `pmax` (number, price filter)
  - `metal` (string: `22KT`, `18KT`, `14KT`, `platinum`)
  - `occasion` (string)
  - `sort` (`popularity` | `price_asc` | `price_desc` | `newest`)
  - `page` (number, default: 1)
  - `limit` (number, default: 24)
- **Response:** `200 OK` with `{ products, total, totalPages, availableFilters }`.

### `GET /api/products/:slug`
- **Purpose:** Retrieves complete specification and pricing breakdown for a single product PDP.
- **Auth:** Public
- **Response:** `200 OK` (See `JewelryProductDetail` schema in `CONTENT_SCHEMA.md`).

---

## 2. Commerce & Utility Endpoints

### `POST /api/delivery/check`
- **Purpose:** Checks serviceability and estimated delivery lead time for an Indian pincode.
- **Request Body:**
```json
{
  "pincode": "560001",
  "productSku": "51D5B2DAJABA00"
}
```
- **Response:** `200 OK`
```json
{
  "pincode": "560001",
  "city": "Bengaluru",
  "state": "Karnataka",
  "isServiceable": true,
  "estimatedDeliveryDate": "2026-11-07T00:00:00Z",
  "estimatedDays": 4,
  "codAvailable": true
}
```

### `GET /api/cart`
- **Purpose:** Retrieves the current session or user cart with live price recalculations.
- **Headers:** `Cookie: cart_session=...` or `Authorization: Bearer ...`

### `POST /api/cart/items`
- **Purpose:** Adds an item to the shopping bag.
- **Request Body:**
```json
{
  "productSku": "51D5B2DAJABA00",
  "quantity": 1,
  "variantId": "var_south_screw_01"
}
```

### `DELETE /api/cart/items/:itemId`
- **Purpose:** Removes an item from the cart.

---

## 3. Store Locator Endpoints

### `GET /api/stores`
- **Purpose:** Queries store locations by city, state, or lat/lng radius.
- **Query Params:** `city`, `pincode`, `lat`, `lng`, `radiusKm`
- **Response:** `200 OK` with list of matching stores, addresses, and working hours.

