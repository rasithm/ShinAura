# Admin Panel Specification — Independent Implementation Blueprint

> [!NOTE]
> The reference website's internal administrative portal is private and was **NOT** inspected. This document provides a proposed back-office specification for managing the independent e-commerce clone.

---

## 1. Core Admin Modules

### Module 1: Daily Gold & Bullion Rate Manager
- **Interface:** Simple dashboard widget to set today's 24KT, 22KT, 18KT, and 14KT rates per gram (INR).
- **Automation:** Option to connect to automated MCX / Bullion market API feeds.
- **Impact:** Automatically updates live pricing across all active catalog products.

### Module 2: Catalog & Product Management (CRUD)
- Create and edit jewelry products with specific attributes:
  - SKU, Title, Category, Gender, Occasion tags.
  - Metal purity (22KT/18KT), Gross weight, Net weight.
  - Making charge rules (flat INR amount or % of gold value).
  - Diamond carat, clarity (VS/VVS), and stone count table.
  - Multi-angle image uploader (Dropzone to Cloudflare R2 / S3).

### Module 3: Category & Mega Menu Organizer
- Re-order categories, assign banner promotions, and configure price facet brackets.

### Module 4: Order & Serviceability Console
- Order state lifecycle (`PLACED` -> `VERIFIED` -> `IN_TRANSIT` -> `DELIVERED`).
- Pincode serviceability CSV bulk uploader to update courier delivery zones.

