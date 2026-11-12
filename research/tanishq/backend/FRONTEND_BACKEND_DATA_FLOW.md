# Frontend / Backend Data Flow Specification

- **Scope:** Detailed end-to-end data flow and sequence diagrams for core e-commerce interactions.

---

## 1. Sequence Diagram: Product Catalog Browsing & Facet Filtering

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant PLP as Frontend (PLP Grid)
    participant API as Next.js API (/api/products)
    participant DB as PostgreSQL Database

    User->>PLP: Clicks "22KT" metal checkbox + Price "<25K"
    PLP->>PLP: Update URL to /shop/earring?prefn1=metal&prefv1=22KT&pmax=25000
    PLP->>PLP: Render skeleton cards
    PLP->>API: GET /api/products?category=earring&metal=22KT&pmax=25000
    API->>DB: Query products JOIN daily_gold_rates WHERE metal='22KT' AND dynamic_price <= 25000
    DB-->>API: Return filtered records + facet counts
    API-->>PLP: 200 OK JSON { products, pagination, availableFilters }
    PLP->>PLP: Re-render product cards & update active filter chips
```

---

## 2. Sequence Diagram: Pincode Serviceability Check (PDP)

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant PDP as Frontend (PDP View)
    participant API as Next.js API (/api/delivery/check)
    participant DB as PostgreSQL (Pincode Directory)

    User->>PDP: Enters "560001" & clicks "Check"
    PDP->>PDP: Set button state to loading
    PDP->>API: POST /api/delivery/check { pincode: "560001", sku: "..." }
    API->>DB: SELECT * FROM pincodes WHERE code = '560001'
    DB-->>API: Found { city: "Bengaluru", state: "KA", transit_days: 4, cod: true }
    API-->>PDP: 200 OK { isServiceable: true, estimatedDate: "...", cod: true }
    PDP->>PDP: Display green checkmark & "Delivery by [Date]"
```

---

## 3. Sequence Diagram: Add to Bag with Server-Side Price Verification

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant PDP as Frontend (PDP View)
    participant Drawer as Cart Slide-in Drawer
    participant API as Next.js API (/api/cart/items)
    participant DB as PostgreSQL (Cart & Bullion Tables)

    User->>PDP: Clicks "Add to Bag"
    PDP->>API: POST /api/cart/items { sku: "51D5B2DAJABA00", quantity: 1 }
    API->>DB: Fetch product specs & active gold rate
    API->>API: Calculate verified unit price (Gold + Making + GST)
    API->>DB: UPSERT cart_items (cart_id, product_id, verified_price, qty)
    DB-->>API: Updated cart record
    API-->>PDP: 200 OK { cartTotal, itemCount, items: [...] }
    PDP->>Drawer: Open slide-over with new item & updated subtotal
    PDP->>PDP: Update header bag badge to [1]
```

