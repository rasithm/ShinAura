# Page Content Structure & Schemas — PDP-001 (Product Detail Page)

- **Page ID:** `PDP-001`
- **Audit Target:** Comprehensive Data Model for Jewelry Product Details

---

## 1. Information Architecture

```
PDP-001 (Golden Petal Drop Earrings)
├── Breadcrumbs[] (Home -> All Jewellery -> Earrings -> Drops -> Title)
├── ProductGallery
│   ├── Thumbnails[] (Url, Alt, AngleType)
│   ├── MainImage (HighResUrl, ZoomUrl)
│   └── VideoOr360View? (VideoUrl)
├── ProductInfo
│   ├── Title ("Golden Petal Gold Drop Earrings")
│   ├── SKU ("51d5b2dajaba00")
│   ├── Pricing
│   │   ├── CurrentPrice (34520)
│   │   ├── OriginalPrice (38000)
│   │   ├── DiscountPercentage (9)
│   │   └── Breakup
│   │       ├── GoldValue (RatePerGram * NetWeight)
│   │       ├── MakingCharges (Flat or Percentage)
│   │       └── GstAmount (3%)
│   ├── Specifications
│   │   ├── MetalType ("Yellow Gold")
│   │   ├── MetalPurity ("22KT")
│   │   ├── GrossWeight (4.200)
│   │   ├── NetWeight (4.200)
│   │   ├── Dimensions (Height, Width)
│   │   └── Certification ("BIS Hallmark 916")
│   ├── VariantOptions
│   │   └── ClaspTypes[] ("South Screw", "Bombay Screw")
│   ├── PincodeServiceability
│   │   └── ServiceableInfo (Pincode, EstimatedDeliveryDays, IsCodAvailable)
│   └── Actions (AddToBag, BuyNow, WishlistToggle)
├── SpecAccordions[]
├── RecommendedLook[] (ProductCardSummary[])
└── CustomerReviews
    ├── OverallRating (4.8)
    ├── TotalReviewsCount (42)
    └── ReviewsList[] (Author, Rating, Date, Comment, VerifiedBuyer)
```

---

## 2. Full-Stack Product Detail TypeScript Interface

```typescript
export interface JewelryProductDetail {
  id: string;
  sku: string;
  title: string;
  slug: string;
  collectionName?: string;
  description: string;
  breadcrumbs: Array<{ label: string; href: string }>;
  gallery: Array<{
    id: string;
    url: string;
    zoomUrl: string;
    altText: string;
    angle: 'front' | 'model' | 'side' | 'macro' | 'back';
  }>;
  pricing: {
    sellingPrice: number;
    mrp: number;
    discountPercent?: number;
    currency: 'INR';
    breakup: {
      goldRatePerGram: number;
      goldValue: number;
      diamondValue?: number;
      gemstoneValue?: number;
      makingCharges: number;
      gstAmount: number;
      total: number;
    };
  };
  attributes: {
    metalType: 'Yellow Gold' | 'Rose Gold' | 'White Gold' | 'Platinum';
    purity: '22KT' | '18KT' | '14KT' | '950 Platinum';
    grossWeightGrams: number;
    netWeightGrams: number;
    heightMm?: number;
    widthMm?: number;
    hallmarkCertified: boolean;
    gender: 'Women' | 'Men' | 'Unisex' | 'Kids';
    occasion: string[];
  };
  diamonds?: Array<{
    clarity: 'SI2' | 'VS' | 'VVS';
    color: 'G-H' | 'E-F' | 'I-J';
    caratWeight: number;
    stoneCount: number;
    shape: 'Round' | 'Princess' | 'Emerald';
  }>;
  variants?: Array<{
    id: string;
    name: string;
    type: 'size' | 'screw_type';
    inStock: boolean;
  }>;
  serviceability: {
    pincodeChecked?: string;
    isDeliverable?: boolean;
    estimatedDeliveryDate?: string;
    codAvailable?: boolean;
  };
}
```

