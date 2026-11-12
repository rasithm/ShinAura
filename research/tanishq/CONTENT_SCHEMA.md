# Content & Data Schemas — Tanishq Reference Site

- **Reference URL:** `https://www.tanishq.co.in/`
- **Scope:** TypeScript interfaces and domain data schemas derived directly from observed public page payloads.

---

## 1. Domain Entities & Schemas

```typescript
// ==========================================
// 1. Category & Navigation Taxonomy
// ==========================================

export interface NavSubcategory {
  id: string;
  name: string;
  slug: string;
  href: string;
  productCount?: number;
}

export interface NavCategoryGroup {
  id: string;
  name: string;
  slug: string;
  href: string;
  subcategories: NavSubcategory[];
  priceFacets: Array<{
    label: string;
    minPrice: number;
    maxPrice?: number;
    href: string;
  }>;
  occasionFacets: Array<{
    label: string;
    value: string;
    href: string;
  }>;
  featuredPromo?: {
    title: string;
    description: string;
    imageUrl: string;
    ctaLabel: string;
    targetHref: string;
  };
}

// ==========================================
// 2. Jewelry Product Model
// ==========================================

export interface JewelryProduct {
  id: string;
  sku: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  categoryId: string;
  categoryName: string;
  
  // Pricing Structure
  price: {
    currency: 'INR';
    sellingPrice: number; // Final payable price including taxes
    mrp: number;          // Maximum retail price before discount
    discountPercent?: number;
    breakup: {
      goldRatePerGram: number;
      goldValue: number;
      diamondValue?: number;
      gemstoneValue?: number;
      makingCharges: number;
      makingChargeDiscount?: number;
      gstRate: number;      // 3% standard in India for jewelry
      gstAmount: number;
      finalTotal: number;
    };
  };

  // Specifications
  specifications: {
    metalType: 'Yellow Gold' | 'Rose Gold' | 'White Gold' | 'Platinum';
    purity: '22KT' | '18KT' | '14KT' | '950 Platinum';
    grossWeightGrams: number;
    netWeightGrams: number;
    hallmarkCertified: boolean;
    gender: 'Women' | 'Men' | 'Unisex' | 'Kids';
    occasion: string[];
    dimensions?: {
      heightMm?: number;
      widthMm?: number;
    };
  };

  // Gemstones & Diamonds (if applicable)
  diamonds?: Array<{
    caratWeight: number;
    clarity: 'SI2' | 'VS' | 'VVS';
    color: 'G-H' | 'E-F' | 'I-J';
    stoneCount: number;
    shape: 'Round' | 'Princess' | 'Emerald' | 'Pear';
  }>;

  // Media
  images: Array<{
    id: string;
    url: string;
    altText: string;
    isPrimary: boolean;
    angle: 'front' | 'model' | 'side' | 'macro' | 'back';
  }>;

  // Inventory & Badges
  stockStatus: 'IN_STOCK' | 'OUT_OF_STOCK' | 'MADE_TO_ORDER';
  badges?: Array<'BESTSELLER' | 'NEW ARRIVAL' | 'SPECIAL OFFER'>;
}

// ==========================================
// 3. Shopping Cart Entity
// ==========================================

export interface CartItem {
  id: string;
  productId: string;
  productSku: string;
  title: string;
  slug: string;
  thumbnailUrl: string;
  selectedSize?: string;
  selectedScrewType?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface ShoppingCart {
  id: string;
  items: CartItem[];
  totalItemCount: number;
  subtotal: number;
  discountTotal: number;
  estimatedGst: number;
  shippingFee: number; // 0 for free shipping
  grandTotal: number;
  appliedCouponCode?: string;
}

// ==========================================
// 4. Pincode & Delivery Serviceability
// ==========================================

export interface PincodeCheckResult {
  pincode: string;
  city: string;
  state: string;
  isServiceable: boolean;
  estimatedDeliveryDate: string; // ISO date string or formatted date
  estimatedDays: number;
  cashOnDeliveryAvailable: boolean;
}

// ==========================================
// 5. Store Locator Entity
// ==========================================

export interface TanishqStore {
  id: string;
  storeName: string;
  city: string;
  state: string;
  pincode: string;
  address: string;
  phoneNumber: string;
  openingHours: string;
  latitude: number;
  longitude: number;
  amenities: Array<'Karatmeter' | 'Valet Parking' | 'Custom Jewellery' | 'Rivaah Lounge'>;
}
```

