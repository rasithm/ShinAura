# Page Content Structure & Schemas — PLP-001 (Product Listing Page)

- **Page ID:** `PLP-001`
- **Audit Target:** Data Models, Filter Schema, and Listing Grid Contract

---

## 1. Information Architecture

```
PLP-001 (Earrings Catalog)
├── CategoryHeader
│   ├── Breadcrumbs[] (Label, Href)
│   ├── Title ("Earrings")
│   ├── TotalCount (1420)
│   └── Description (Rich Text)
├── FilterSidebar
│   ├── FacetGroup: Price (RangeSlider, Presets[])
│   ├── FacetGroup: Metal (22KT, 18KT, 14KT, Rose Gold, Platinum)
│   ├── FacetGroup: Diamond & Gemstones (Diamond, Pearl, Ruby, None)
│   ├── FacetGroup: Occasion (Daily, Work, Festive, Wedding)
│   └── FacetGroup: Earring Type (Studs, Drops, Hoops, Jhumkas)
├── ActiveFiltersBar
│   ├── AppliedChips[] (FacetKey, Value, RemoveHandler)
│   └── ClearAllButton
├── Toolbar
│   ├── ResultsSummary ("Showing 1-24 of 1,420")
│   └── SortDropdown (Options: Popularity, PriceAsc, PriceDesc, Newest)
├── ProductGrid
│   └── ProductCard[] (60 observed items per render)
├── PaginationControl
│   ├── LoadedCountProgress
│   └── LoadMoreButton
└── SeoContentBlock
    └── RichArticle (Heading, FAQItems[])
```

---

## 2. TypeScript Interfaces (PLP Catalog)

```typescript
export interface FilterFacetOption {
  value: string;
  label: string;
  count: number;
  selected: boolean;
}

export interface FilterFacetGroup {
  id: string;
  name: string;
  type: 'checkbox' | 'range' | 'radio';
  options: FilterFacetOption[];
  minPrice?: number;
  maxPrice?: number;
}

export interface PlpResponsePayload {
  category: {
    id: string;
    slug: string;
    name: string;
    breadcrumbs: Array<{ label: string; url: string }>;
    totalProducts: number;
    description?: string;
  };
  appliedFilters: Record<string, string[]>;
  availableFilters: FilterFacetGroup[];
  sortOptions: Array<{ id: string; label: string; selected: boolean }>;
  products: Array<{
    id: string;
    sku: string;
    title: string;
    slug: string;
    pdpUrl: string;
    images: {
      primary: string;
      alternate?: string;
    };
    price: {
      sellingPrice: number;
      mrp?: number;
      discountPercent?: number;
      currency: 'INR';
    };
    specs: {
      purity: string;
      metalType: string;
      grossWeightGrams?: number;
    };
    badges?: string[];
  }>;
  pagination: {
    currentPage: number;
    pageSize: number;
    hasMore: boolean;
  };
}
```

