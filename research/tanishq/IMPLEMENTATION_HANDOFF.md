# Full-Stack Implementation Handoff Guide

> [!IMPORTANT]
> **READ THIS BEFORE IMPLEMENTATION:**
> 1. This document is the primary architectural handoff for any AI coding agent or engineer tasked with implementing the website.
> 2. **DO NOT INVENT MISSING DESIGN DETAILS:** Follow the specifications, tokens, and schemas documented in `docs/research/tanishq/`.
> 3. **DO NOT USE PROPRIETARY ASSETS:** Use authorized, royalty-free, or original brand assets for the clone.
> 4. **PROCEED TO CODING ONLY WITH EXPLICIT USER APPROVAL.**

---

## 1. Documentation Map & Index

| Area | Documentation File | Description |
|:---|:---|:---|
| **Inventory & Matrix** | [`WEBSITE_INVENTORY.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/WEBSITE_INVENTORY.md) | Full catalogue of 244 public URLs discovered and classified by priority |
| **Templates** | [`PAGE_TEMPLATE_MATRIX.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/PAGE_TEMPLATE_MATRIX.md) | Structural blueprint for each distinct layout archetype (`T-HOME`, `T-PLP`, `T-PDP`, etc.) |
| **Global Layout** | [`GLOBAL_LAYOUT.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/GLOBAL_LAYOUT.md) | Header, sticky transition, mega navigation menus, and 4-column footer |
| **Design System** | [`DESIGN_SYSTEM.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/DESIGN_SYSTEM.md) | Typography (`Nunito Sans`, Serif display), color tokens (brand maroon, gold accent), spacing |
| **Interactions** | [`INTERACTION_CATALOG.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/INTERACTION_CATALOG.md) | 20 detailed interactive event states (hover, drawer, price modal, zoom, filter) |
| **Responsive** | [`RESPONSIVE_SPECIFICATION.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/RESPONSIVE_SPECIFICATION.md) | Adaptation rules for 5 standard screen viewports (desktop, laptop, tablet, mobile) |
| **Assets** | [`ASSET_INVENTORY.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/ASSET_INVENTORY.md) | Fonts, SVG icons, imagery guidance, and replacement protocols |
| **Schemas** | [`CONTENT_SCHEMA.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/CONTENT_SCHEMA.md) | TypeScript interfaces for catalog items, jewelry pricing, filters, and carts |
| **Routes** | [`ROUTE_MAP.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/ROUTE_MAP.md) | Mapping of reference URLs to Next.js 16 App Router file destinations |
| **Backend Arch** | [`backend/PROPOSED_BACKEND_ARCHITECTURE.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/backend/PROPOSED_BACKEND_ARCHITECTURE.md) | Modern Next.js + PostgreSQL + Redis architecture proposal |
| **API Contract** | [`backend/API_SPECIFICATION.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/backend/API_SPECIFICATION.md) | Complete REST API routes, payloads, and parameter definitions |
| **DB Schema** | [`backend/DATABASE_SCHEMA.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/backend/DATABASE_SCHEMA.md) | PostgreSQL relational schema DDL with ER diagrams |
| **Security** | [`backend/SECURITY_SPECIFICATION.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/backend/SECURITY_SPECIFICATION.md) | Server-side price validation, session cookie strategy, PCI compliance boundaries |
| **Data Flow** | [`backend/FRONTEND_BACKEND_DATA_FLOW.md`](file:///c:/Users/nazeer/Desktop/websitecloner/tanishq-fullstack-research/docs/research/tanishq/backend/FRONTEND_BACKEND_DATA_FLOW.md) | Mermaid sequence diagrams for listing, filtering, PDP, and add to bag |

---

## 2. Recommended Phased Implementation Order

1. **Phase 1: Foundation & Design Tokens**
   - Configure Tailwind v4 tokens (`--color-brand-primary: #6b1d2f;`, `--color-gold-accent: #d4a359;`).
   - Load `Nunito Sans` and display serif fonts via `next/font/google`.
   - Setup shadcn/ui primitives (Button, Dialog, Accordion, Slider, Sheet).
2. **Phase 2: Global Shell Components**
   - Top announcement strip, master header with search omnibar, mega navigation dropdown, and global footer.
3. **Phase 3: Core Database & Mock Engine**
   - Seed database or mock data layer using schemas from `CONTENT_SCHEMA.md`.
   - Implement dynamic price calculation logic.
4. **Phase 4: Page Template Implementation (One-by-One)**
   - Step 4.1: Homepage (`src/app/page.tsx`) matching `HOME-001`.
   - Step 4.2: PLP Catalog (`src/app/shop/[category]/page.tsx`) matching `PLP-001`.
   - Step 4.3: PDP Specs (`src/app/product/[slug]/page.tsx`) matching `PDP-001`.
   - Step 4.4: Cart Drawer & Page (`src/app/cart/page.tsx`).
5. **Phase 5: Responsive Verification & Visual Polish**
   - Verify mobile drawer navigation, sticky CTA bar, and filter bottom sheet against screenshot evidence.
   - Run `npm run check` (Lint + Typecheck + Production Build).

