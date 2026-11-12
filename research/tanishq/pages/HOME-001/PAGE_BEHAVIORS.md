# Page Behaviors & Interactions — HOME-001 (Homepage)

- **Page ID:** `HOME-001`
- **Audit Type:** Interactive Behavior, Trigger, and State Transitions

---

## 1. Observed Component Behaviors

| Component | Trigger | Initial State | Result State / Animation | Confidence |
|:---|:---|:---|:---|:---:|
| **Hero Carousel** | Auto-timer (approx. 5000ms) or Arrow Click | Active slide visible | Horizontal slide translation with ease-in-out transition; active bullet updates | **OBSERVED** |
| **Mega Menu Dropdown** | Pointer hover (`mouseenter`) on nav item | Hidden (`opacity: 0; pointer-events: none;`) | Slides down / fades in (`opacity: 1; pointer-events: auto;`); displays 4-5 category columns + promotional card | **OBSERVED** |
| **Search Bar** | Click / Focus on input | Static input with placeholder | Expands overlay; displays popular searches ("Gold Chain", "Diamond Ring", "Mangalsutra") and recent searches | **OBSERVED** |
| **Category Circle** | Pointer hover | Scale 1.0 | Image scale 1.05; gold border glows / deepens color | **OBSERVED** |
| **Product Card** | Pointer hover | Default image visible, "Explore" hidden | Alternate image swaps (front view to model view); Wishlist heart expands; "Quick View" or "Add to Cart" reveals | **OBSERVED** |
| **Wishlist Heart Toggle** | Click on heart icon | Outlined SVG icon (`fill: none; stroke: currentColor;`) | Fills with accent red (`fill: #e53935;`); increments header wishlist counter by 1 | **OBSERVED** |
| **Sticky Header** | Window scroll past ~120px | Normal document flow | `position: sticky; top: 0;` with compact padding and subtle drop shadow | **OBSERVED** |
| **Back to Top Button** | Window scroll past ~600px | Hidden (`opacity: 0`) | Fades in (`opacity: 1`); clicking triggers `window.scrollTo({ top: 0, behavior: 'smooth' })` | **OBSERVED** |

---

## 2. Dynamic State Matrix

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> SearchFocused: User clicks search input
    SearchFocused --> AutocompleteActive: User types >= 2 characters
    AutocompleteActive --> SearchResults: User presses Enter or clicks result
    SearchFocused --> Idle: User clicks outside or presses Escape

    Idle --> NavHovered: Mouse enters category link
    NavHovered --> Idle: Mouse leaves mega menu panel

    Idle --> ProductHovered: Mouse hovers product card
    ProductHovered --> QuickViewModal: User clicks 'Quick View'
    QuickViewModal --> Idle: User closes modal
```

