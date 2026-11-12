# Interaction Catalog — Tanishq Reference Site

- **Reference URL:** `https://www.tanishq.co.in/`
- **Scope:** Complete directory of interactive components, state changes, transitions, and user events across the website.

---

## 1. Master Interaction Directory

| ID | Component | Trigger | Initial State | Result State | Animation / Transition | URL Change | Evidence | Confidence |
|:---|:---|:---|:---|:---|:---|:---:|:---:|:---:|
| **INT-001** | Header Search Box | Click / Focus | Closed input with placeholder | Expands overlay; displays popular & recent keyword pills | CSS width/box-shadow transition | None | Homepage DOM | **OBSERVED** |
| **INT-002** | Search Autocomplete | Keystroke (>=2 chars) | Recent search pills | Live suggestion list of categories + 3 product preview cards | Debounced fetch (300ms); fade in | None | Homepage / Search | **OBSERVED** |
| **INT-003** | Mega Menu Trigger | Mouse hover (`mouseenter`) | Hidden (`display: none` / `opacity: 0`) | Slides down; shows multi-column subcategories & featured campaign banner | `opacity 200ms ease-out`, `translateY(4px)` | None | Global Header | **OBSERVED** |
| **INT-004** | Hero Slider Prev/Next | Arrow button click | Slide N active | Slide N+1 or N-1 translates into view; bullet updates | CSS `transform: translate3d(...)` 400ms | None | Homepage Hero | **OBSERVED** |
| **INT-005** | Category Avatar Hover | Pointer hover | Circle scale 1.0 | Circle scales 1.05; gold border intensifies; text turns maroon | CSS `transform 250ms cubic-bezier(...)` | None | Homepage Circles | **OBSERVED** |
| **INT-006** | Product Card Alternate Image | Pointer hover on desktop | Primary studio shot | Cross-fades to alternate model/angled shot | CSS `opacity 300ms ease` | None | PLP / Bestsellers | **OBSERVED** |
| **INT-007** | Wishlist Heart Toggle | Click heart button | Outlined heart (`stroke: #231f20; fill: none;`) | Filled heart (`fill: #e53935; stroke: #e53935;`); badge +1 | Spring bounce animation (`scale(1.2)` -> `scale(1.0)`) | None | Product Cards & PDP | **OBSERVED** |
| **INT-008** | Sticky Header Transition | Window scroll past ~120px | Header at top of page | `position: sticky; top: 0;` with reduced padding and drop shadow | Slide-down sticky bar | None | Window scroll event | **OBSERVED** |
| **INT-009** | PLP Filter Checkbox | Click checkbox facet | Unchecked | Checked; product grid shows loading skeleton; filtered products load | Grid fade transition | `&prefn1=...&prefv1=...` | PLP Catalog | **OBSERVED** |
| **INT-010** | PLP Price Range Slider | Drag dual thumb handle | Default min/max price | Price label updates live; grid updates on thumb release | Real-time range fill | `&pmin=...&pmax=...` | PLP Catalog | **OBSERVED** |
| **INT-011** | PLP Sort By Dropdown | Select sort option | Selected: "Popularity" | Selected: "Price Low to High"; product grid updates | Dropdown menu collapse | `&srule=price-low-to-high` | PLP Catalog | **OBSERVED** |
| **INT-012** | PLP Filter Clear All | Click "Clear All" | Multiple chips active | Chips removed; all checkboxes reset; grid reloads default order | Chip scale out / fade | Resets to clean `/shop/...` | PLP Catalog | **OBSERVED** |
| **INT-013** | PDP Gallery Thumbnail Click | Click gallery thumbnail | Thumbnail 1 selected | Main viewer displays corresponding high-res image | Smooth cross-fade (200ms) | None | PDP Gallery | **OBSERVED** |
| **INT-014** | PDP Image Zoom | Hover over main image | Standard full view | Zoomed lens area appears showing fine craftsmanship details | Real-time coordinate tracking | None | PDP Viewer | **OBSERVED** |
| **INT-015** | PDP Price Breakup Modal | Click "View Price Breakup" | Modal closed | Dialog opens with itemized gold weight, making charges, and GST | Modal overlay fade + pop | None | PDP Pricing | **OBSERVED** |
| **INT-016** | PDP Pincode Availability | Enter PIN + click Check | Empty/default state | Spinner -> Success message with estimated delivery date | Inline message slide down | None | PDP Serviceability | **OBSERVED** |
| **INT-017** | Add to Bag Action | Click "Add to Bag" | Button active | Button shows "Adding..." -> Cart drawer slides in from right | Drawer translation from right | None (or local cart update)| PDP / Quick View | **OBSERVED** |
| **INT-018** | Mobile Navigation Drawer | Tap hamburger button | Hidden offscreen left | Drawer slides in from left covering 85% viewport width | `translateX(0)` 300ms ease | None | Mobile Header | **OBSERVED** |
| **INT-019** | Mobile Filter Bottom Sheet | Tap "Filters & Sort" | Hidden offscreen bottom | Sheet slides up covering 90% screen height | `translateY(0)` 350ms cubic-bezier | None | Mobile PLP | **OBSERVED** |
| **INT-020** | Back to Top Button | Click floating chevron | Button visible | Smooth scrolling to window top coordinate 0 | Smooth scroll transition | None | Global Floating UI | **OBSERVED** |

