# Proposed Database Schema — Independent Implementation Blueprint

> [!NOTE]
> Normalized relational database schema designed for PostgreSQL using Prisma ORM / SQL DDL.

---

## 1. Entity Relationship (ER) Diagram

```mermaid
erDiagram
    CATEGORY ||--o{ SUBCATEGORY : contains
    CATEGORY ||--o{ PRODUCT : categorizes
    PRODUCT ||--|{ PRODUCT_VARIANT : has
    PRODUCT ||--|{ PRODUCT_IMAGE : displays
    PRODUCT ||--o{ PRODUCT_GEMSTONE : includes
    DAILY_GOLD_RATE ||--o{ PRODUCT : values

    USER ||--o{ CART : owns
    CART ||--|{ CART_ITEM : contains
    PRODUCT_VARIANT ||--o{ CART_ITEM : referenced_by

    USER ||--o{ WISHLIST_ITEM : saves
    PRODUCT ||--o{ WISHLIST_ITEM : targets

    USER ||--o{ USER_ADDRESS : maintains
    PINCODE_DIRECTORY ||--o{ USER_ADDRESS : validates
```

---

## 2. Core PostgreSQL Tables & Schemas

### A. Gold Bullion Rates Table
```sql
CREATE TABLE daily_gold_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rate_date DATE NOT NULL UNIQUE DEFAULT CURRENT_DATE,
    rate_24kt_per_gram NUMERIC(10, 2) NOT NULL,
    rate_22kt_per_gram NUMERIC(10, 2) NOT NULL,
    rate_18kt_per_gram NUMERIC(10, 2) NOT NULL,
    rate_14kt_per_gram NUMERIC(10, 2) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### B. Categories Table
```sql
CREATE TABLE categories (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    slug VARCHAR(128) UNIQUE NOT NULL,
    description TEXT,
    parent_id VARCHAR(64) REFERENCES categories(id) ON DELETE SET NULL,
    banner_image_url TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### C. Products Table
```sql
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sku VARCHAR(64) UNIQUE NOT NULL,
    slug VARCHAR(256) UNIQUE NOT NULL,
    title VARCHAR(256) NOT NULL,
    description TEXT NOT NULL,
    category_id VARCHAR(64) REFERENCES categories(id) ON DELETE CASCADE,
    metal_type VARCHAR(32) NOT NULL, -- 'Yellow Gold', 'Rose Gold', 'White Gold', 'Platinum'
    metal_purity VARCHAR(16) NOT NULL, -- '22KT', '18KT', '14KT'
    gross_weight_grams NUMERIC(8, 3) NOT NULL,
    net_weight_grams NUMERIC(8, 3) NOT NULL,
    making_charge_type VARCHAR(16) NOT NULL, -- 'FLAT', 'PERCENTAGE'
    making_charge_value NUMERIC(10, 2) NOT NULL,
    gender VARCHAR(16) NOT NULL DEFAULT 'Women',
    is_bestseller BOOLEAN DEFAULT false,
    is_new_arrival BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_purity ON products(metal_purity);
CREATE INDEX idx_products_sku ON products(sku);
```

### D. Product Variants Table
```sql
CREATE TABLE product_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    variant_type VARCHAR(32) NOT NULL, -- 'RING_SIZE', 'SCREW_TYPE', 'CHAIN_LENGTH'
    variant_value VARCHAR(64) NOT NULL, -- '12', 'South Screw', 'Bombay Screw'
    sku_modifier VARCHAR(32),
    stock_quantity INT NOT NULL DEFAULT 0,
    price_adjustment NUMERIC(10, 2) DEFAULT 0.00
);
```

### E. Shopping Cart & Items
```sql
CREATE TABLE carts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID, -- NULL for guest carts
    guest_session_token VARCHAR(256) UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE cart_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cart_id UUID REFERENCES carts(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    variant_id UUID REFERENCES product_variants(id) ON DELETE SET NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price_at_addition NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

