# Page Content Structure & Schemas — HOME-001 (Homepage)

- **Page ID:** `HOME-001`
- **Audit Target:** Information Architecture, Content Slots, and Schema Typings

---

## 1. Information Architecture & Content Slots

```
HOME-001
├── AnnouncementStrip
│   ├── CampaignNotice (Text + Link)
│   ├── UsStoreLink (Label + External URL)
│   └── StoreLocatorLink (Label + URL)
├── Header
│   ├── BrandLogo (Vector image + Alt text)
│   ├── SearchOmnibar (Placeholder, RecentQueries, Suggestions)
│   └── UserUtilityNav (StoreFinder, WishlistBadge, UserAccount, ShoppingBagBadge)
├── MegaNavbar
│   └── NavCategories[] (Slug, Title, Subcategories[], PriceFacets[], BannerPromo)
├── HeroCarousel
│   └── HeroSlides[] (ImageDesktop, ImageMobile, Title, Subtitle, CtaText, TargetUrl)
├── CategoryAvatars
│   └── CategoryItems[] (Title, IconUrl, TargetRoute)
├── SpotlightSections[]
│   ├── CampaignHeading
│   ├── BannerMedia
│   └── ProductRow (ProductCards[])
├── BestsellersCarousel
│   ├── FilterTabs[] ("All", "Gold", "Diamond", "Platinum")
│   └── Products[] (ProductCardSchema)
├── ValueProposition
│   └── TrustPillars[] (Icon, Title, Description)
└── Footer
    ├── CustomerCareLinks[]
    ├── AboutLinks[]
    ├── ShoppingGuideLinks[]
    ├── AppDownloadBadges (PlayStore, AppStore)
    └── LegalCopyright
```

---

## 2. Component TypeScript Schemas (Observed)

```typescript
export interface HeroSlide {
  id: string;
  title: string;
  subtitle?: string;
  imageDesktop: string;
  imageMobile: string;
  ctaText: string;
  targetUrl: string;
  order: number;
}

export interface CategoryAvatar {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  productCount?: number;
}

export interface ProductCardSummary {
  id: string;
  sku: string;
  title: string;
  slug: string;
  primaryImage: string;
  secondaryImage?: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  metalPurity: '22KT' | '18KT' | '14KT' | 'Platinum';
  metalColor: 'Yellow Gold' | 'Rose Gold' | 'White Gold';
  netWeightGrams: number;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  inStock: boolean;
}

export interface TrustPillar {
  id: string;
  iconName: string;
  headline: string;
  subtext: string;
}
```

