# Proposed Backend Architecture — Independent Implementation Blueprint

> [!IMPORTANT]
> **PROPOSAL ONLY:** This document specifies a proposed modern full-stack backend architecture for an independent e-commerce implementation. It does **not** represent Tanishq's private internal systems, proprietary code, or confidential infrastructure.

---

## 1. System Architecture Diagram

```mermaid
graph TD
    Client[Next.js 16 Web Client / SSR] -->|REST / Server Actions| Gateway[Next.js API Routes / Fastify API Server]
    Gateway --> Auth[Auth.js / JWT Session Handler]
    Gateway --> CatalogSvc[Catalog & Search Service]
    Gateway --> CartSvc[Cart & Checkout Service]
    Gateway --> PriceEngine[Dynamic Jewelry Pricing Engine]
    Gateway --> GeoSvc[Pincode & Store Geo Service]

    CatalogSvc --> DB[(PostgreSQL / Neon DB)]
    CartSvc --> Redis[(Redis Cache & Session Store)]
    PriceEngine --> DailyGoldRates[(Daily Gold / Bullion Rate Table)]
    GeoSvc --> DB

    Gateway --> MediaStorage[Cloudflare R2 / AWS S3 Media Bucket]
```

---

## 2. Recommended Technology Stack (Independent Clone)

- **Framework:** Next.js 16 App Router (React 19, TypeScript strict mode)
- **API Paradigm:** Next.js Route Handlers (`/api/...`) and Server Actions
- **Database:** PostgreSQL (with Prisma ORM or Drizzle ORM)
- **Caching & Rate Limiting:** Redis (Upstash or Redis local) for cart session persistence and rate limiting
- **Search & Filtering:** PostgreSQL Full-Text Search + Gin Index (or Meilisearch for high-scale facet queries)
- **Authentication:** Auth.js (NextAuth v5) with Phone OTP and Email Magic Link providers
- **Media Hosting:** Cloudflare R2 / AWS S3 with WebP/AVIF transformation
- **Hosting / Deployment:** Vercel (Frontend & Edge Functions) + Managed PostgreSQL

---

## 3. Core Subsystems

### A. Dynamic Jewelry Pricing Engine
- Jewelry prices change daily based on active gold bullion rates (24KT, 22KT, 18KT, 14KT per gram).
- The pricing engine dynamically computes product price:
  $$\text{Metal Value} = \text{Net Weight} \times \text{Current Karat Rate}$$
  $$\text{Subtotal} = \text{Metal Value} + \text{Diamond Value} + \text{Making Charges}$$
  $$\text{Final Total} = \text{Subtotal} \times 1.03 \quad (3\%\text{ GST})$$
- Ensures that carts, orders, and PDPs reflect verified server-calculated totals.

### B. Cart & Guest Checkout Pipeline
- Guest carts are assigned a cryptographically signed cookie (`cart_token`).
- Carts auto-merge into the customer account table when the user logs in.
- Items are locked with server-side price snapshots when advancing to checkout.

### C. Pincode & Delivery Serviceability
- Dedicated lookup table storing Indian 6-digit pincodes mapped to courier zones.
- Instant validation endpoint (`POST /api/delivery/check`) returning expected delivery dates.

