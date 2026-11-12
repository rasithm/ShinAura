# Tanishq Website Reverse Engineering & Full-Stack Research

This directory contains the complete, evidence-based research specifications, design system extractions, responsive rules, content schemas, and backend blueprints reverse engineered from the public reference website:

`https://www.tanishq.co.in/`

> [!NOTE]
> This repository contains **RESEARCH AND DOCUMENTATION ONLY**. No website cloning or application implementation has been performed.

---

## 1. Documentation Map

### Global & Frontend Architecture
- [`WEBSITE_INVENTORY.md`](WEBSITE_INVENTORY.md) — 244 discovered public URLs classified by priority and template.
- [`PAGE_TEMPLATE_MATRIX.md`](PAGE_TEMPLATE_MATRIX.md) — Structural breakdown of the 7 primary page archetypes (`T-HOME`, `T-PLP`, `T-PDP`, `T-COLLECTION`, `T-CART`, `T-SEARCH`, `T-CMS`).
- [`GLOBAL_LAYOUT.md`](GLOBAL_LAYOUT.md) — Top announcement strip, brand header, mega navigation, and footer directory.
- [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) — Color tokens, typography (`Nunito Sans`, serif display), elevations, and spacing.
- [`INTERACTION_CATALOG.md`](INTERACTION_CATALOG.md) — 20 interactive state transitions (hover, drawers, filters, zoom, price modal).
- [`RESPONSIVE_SPECIFICATION.md`](RESPONSIVE_SPECIFICATION.md) — Breakpoint adaptations across Desktop (1440px), Tablet (768px), and Mobile (390px).
- [`ASSET_INVENTORY.md`](ASSET_INVENTORY.md) — Fonts, media guidelines, vector icons, and replacement protocols.
- [`CONTENT_SCHEMA.md`](CONTENT_SCHEMA.md) — TypeScript domain interfaces for catalog, jewelry pricing, filters, and carts.
- [`ROUTE_MAP.md`](ROUTE_MAP.md) — Source URL mapping to Next.js 16 App Router destinations.

### Deep Page Specifications & Screenshots
- [`pages/HOME-001/`](pages/HOME-001/) — Homepage specification, behaviors, schemas, and desktop full screenshot.
- [`pages/PLP-001/`](pages/PLP-001/) — Product Listing Page (Earrings catalog) with filter drawer and 60 extracted products.
- [`pages/PDP-001/`](pages/PDP-001/) — Product Detail Page with media zoom, price breakup modal, and delivery pincode checker.

### Full-Stack Backend Blueprint (`backend/`)
- [`backend/PUBLIC_REQUEST_OBSERVATIONS.md`](backend/PUBLIC_REQUEST_OBSERVATIONS.md) — Documented public network requests and Salesforce Commerce Cloud endpoints.
- [`backend/DOMAIN_ANALYSIS.md`](backend/DOMAIN_ANALYSIS.md) — Core jewelry retail business domains and dynamic gold pricing models.
- [`backend/PROPOSED_BACKEND_ARCHITECTURE.md`](backend/PROPOSED_BACKEND_ARCHITECTURE.md) — Modern Next.js + PostgreSQL + Redis architecture proposal.
- [`backend/API_SPECIFICATION.md`](backend/API_SPECIFICATION.md) — Proposed REST API contract.
- [`backend/DATABASE_SCHEMA.md`](backend/DATABASE_SCHEMA.md) — PostgreSQL DDL and ER diagrams.
- [`backend/SECURITY_SPECIFICATION.md`](backend/SECURITY_SPECIFICATION.md) — Server-side price validation, session cookie strategy, and PCI compliance.
- [`backend/ADMIN_PANEL_SPECIFICATION.md`](backend/ADMIN_PANEL_SPECIFICATION.md) — Proposed back-office console for daily bullion rates and catalog management.
- [`backend/FRONTEND_BACKEND_DATA_FLOW.md`](backend/FRONTEND_BACKEND_DATA_FLOW.md) — Sequence diagrams for listing, filtering, PDP, and add to bag.
- [`backend/TESTING_STRATEGY.md`](backend/TESTING_STRATEGY.md) — Unit, integration, and E2E test strategy.

### Audits & Handoff
- [`IMPLEMENTATION_HANDOFF.md`](IMPLEMENTATION_HANDOFF.md) — Master handoff guide for subsequent AI agents or developers.
- [`RESEARCH_GAPS.md`](RESEARCH_GAPS.md) — Explicit record of private backend and auth-restricted boundaries.
- [`audits/FULLSTACK_DOCUMENTATION_AUDIT.md`](audits/FULLSTACK_DOCUMENTATION_AUDIT.md) — Quantitative coverage audit.

