# Page Behaviors & Interactions — PDP-001 (Product Detail Page)

- **Page ID:** `PDP-001`
- **Audit Target:** Media gallery zoom, variant selection, price breakup dialog, pincode verification

---

## 1. PDP Interaction Matrix

| Interaction | Trigger | Initial State | Visible UI Reaction | Technical / State Outcome | Confidence |
|:---|:---|:---|:---|:---|:---:|
| **Thumbnail Switch** | Click or hover thumbnail | Thumbnail 1 active | Main hero image smoothly changes to selected angle; thumbnail gets active gold border | State: `activeImageIndex: n` | **OBSERVED** |
| **Image Zoom** | Mouse hover over main image | Standard 1x view | Magnifier lens / high-res zoomed layer tracks mouse cursor coordinates | CSS background-position or canvas transform | **OBSERVED** |
| **Price Breakup Modal**| Click "View Price Breakup" link | Link visible | Modal pops up with itemized table: Gold Rate × Net Weight, Making Charges, 3% GST, Final Price | Modal state `isBreakupOpen: true` | **OBSERVED** |
| **Pincode Verification**| Enter 6-digit PIN and click "Check" | Placeholder "Enter Pincode" | Loading spinner -> "Expected Delivery by [Date] \| Cash on Delivery Available" in green text | POST request to delivery serviceability endpoint | **OBSERVED** |
| **Add to Bag CTA** | Click "Add to Bag" | Button text "Add to Bag" | Button briefly changes to "Adding..." -> Cart drawer slides in from right showing newly added item; bag counter increments | State: Cart updated, drawer opened | **OBSERVED** |
| **Buy Now CTA** | Click "Buy Now" | Button text "Buy Now" | Redirects user directly to checkout initiation flow (`/checkout`) | Router navigation | **OBSERVED** |
| **Accordion Expansion**| Click on "Product Specifications" | Collapsed (`height: 0; overflow: hidden;`) | Smoothly expands to reveal full metadata table | Accordion toggle | **OBSERVED** |
| **Mobile Sticky CTA** | Scroll down on mobile (past purchase section) | Sticky bar hidden | Sticky bottom bar slides up with Product Title, Price, and "Add to Bag" button | Fixed positioning on mobile viewport | **OBSERVED** |

