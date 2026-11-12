# Backend Domain Analysis — Tanishq Reference Site

- **Scope:** Breakdown of observable business domains, required data inputs, relationships, validation rules, and observed limitations.
- **Classification Status:** Derived from observed public e-commerce behavior and standard jewelry retail domain constraints.

---

## 1. Domain Breakdown

### 1. Catalog & Taxonomy Domain
- **Observed Behavior:** Multi-tiered hierarchy: Department -> Category (e.g. Earrings) -> Subcategory (e.g. Drop Earrings) -> Collection (e.g. Rivaah).
- **Required Data:** Category slug, title, banner image, metadata, parent/child relational pointers.
- **Constraints:** Must support deep facet aggregations (price, karat, weight, gemstone, occasion).

### 2. Jewelry Pricing & Metal Rate Domain (Specialized)
- **Observed Behavior:** Unlike standard e-commerce, Indian fine jewelry uses dynamic multi-component pricing:
  $$\text{Final Price} = (\text{Gold Rate/Gram} \times \text{Net Weight}) + \text{Diamond/Gem Value} + \text{Making Charges} + 3\% \text{ GST}$$
- **Observed Details:** "View Price Breakup" modal explicitly exposes this calculation to build customer trust.
- **Validation:** Server-side recalculation is strictly required to prevent client-side price tampering.

### 3. Product Variant & Inventory Domain
- **Observed Behavior:** Products vary by ring size (e.g., 10 to 22), earring clasp type (South screw, Bombay screw), and metal color (Yellow, Rose, White gold).
- **Relationships:** Product (Parent SKU) 1:N ProductVariants (Child SKUs with unique stock counters).

### 4. Pincode & Delivery Serviceability Domain
- **Observed Behavior:** A 6-digit Indian PIN code checker on the PDP determines delivery eligibility, estimated transit time (e.g. 3-5 days), and COD availability.
- **Domain Entity:** `PincodeServiceability` mapping 6-digit PIN to Courier Hubs, transit lead days, and cash-on-delivery flags.

### 5. Cart & Wishlist Domain
- **Observed Behavior:**
  - Guest cart persisted via session/cookie; merges with user account cart upon login.
  - Wishlist persists across devices when authenticated; supports guest wishlist locally.

### 6. Store Locator Geo Domain
- **Observed Behavior:** Multi-store directory with GPS coordinates, address, phone contact, appointment scheduling options, and in-store services (Karatmeter purity check, bridal lounge).

### 7. Tata Neu / SSO Authentication Domain
- **Observed Evidence:** Domain preconnects to `accounts.tatadigital.com`.
- **Classification:** **AUTHENTICATION REQUIRED — NOT INSPECTED**. The internal customer login uses an OTP/phone-based SSO flow managed across Tata e-commerce entities.

