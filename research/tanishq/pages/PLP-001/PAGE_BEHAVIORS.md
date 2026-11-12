# Page Behaviors & Interactions — PLP-001 (Product Listing Page)

- **Page ID:** `PLP-001`
- **Audit Target:** Filter, Sorting, Pagination, and Facet Selection Behaviors

---

## 1. Filter & Sort Interaction Matrix

| Action | User Trigger | Visible UI Reaction | URL / State Mutation | Confidence |
|:---|:---|:---|:---|:---:|
| **Select Facet Checkbox** | Click on "22KT" under Metal filter | Checkbox checks; count badge updates; product grid enters skeleton loading; results re-render | Query appended: `&prefn1=metal&prefv1=22KT` | **OBSERVED** |
| **Apply Price Range** | Drag price slider / click `<25K` pill | Active chip created above grid; items outside range filtered out | Query: `&pmin=0&pmax=25000` | **OBSERVED** |
| **Remove Filter Chip** | Click "x" on active pill | Pill disappears; matching filter unchecked; grid refreshes | Query parameter removed from URL | **OBSERVED** |
| **Clear All Filters** | Click "Clear All" link | All checkboxes uncheck, slider resets, grid resets to default order | Query parameters stripped back to base `/shop/earring` | **OBSERVED** |
| **Change Sort Order** | Select "Price: Low to High" | Dropdown closes; product grid re-sorts ascending | Query: `&srule=price-low-to-high` | **OBSERVED** |
| **Card Hover Effect** | Mouse enters product card | Main studio image smoothly transitions to alternate lifestyle / model shot; Wishlist button scales up | None (CSS transition) | **OBSERVED** |
| **Load More Action** | Click "View More Products" button | Spinner inside button; next batch of 24 items appended to grid bottom; URL page parameter updates | Infinite scroll / pagination state updated | **OBSERVED** |
| **Mobile Filter Drawer**| Tap "Filters & Sort" floating bar on mobile | Slide-up bottom sheet covers 90% of screen with accordion sections | Drawer state `isOpen: true` | **OBSERVED** |

