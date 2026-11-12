# Research Gaps & Manual Validation Checklist

- **Reference URL:** `https://www.tanishq.co.in/`
- **Audit Date:** 2026-11-02
- **Purpose:** Explicit accounting of elements that could not be directly observed via public inspection, required authorized credentials, or were protected by security boundaries.

---

## 1. Gaps Classified by Restriction Type

| Area | Element / Workflow | Restriction Classification | Rationale / Mitigation |
|:---|:---|:---:|:---|
| **Authentication** | Customer Profile & Saved Addresses | **AUTHENTICATION REQUIRED — NOT INSPECTED** | Protected by Tata Neu / Tata Digital OTP phone authentication. The public trigger icon was documented; inner account profile is specified via the proposed user schema. |
| **Checkout & Payments**| Payment Gateway Transaction Handshake | **BLOCKED / RESTRICTED BY SAFETY RULES** | Real payments and purchases are strictly forbidden. Gateway boundaries (Razorpay/Cashfree/PineLabs) are documented in `SECURITY_SPECIFICATION.md`. |
| **Backend Infrastructure**| Tanishq Private Microservices & ERP | **UNKNOWN — PRIVATE BACKEND** | Public website runs on Salesforce Commerce Cloud behind Cloudflare. The independent backend in `PROPOSED_BACKEND_ARCHITECTURE.md` is a clean, modern PostgreSQL + Next.js proposal. |
| **In-Store Systems** | Live Karatmeter / Store Inventory Sync | **INFERRED — NOT VERIFIED** | In-store pickup and physical store inventory counts require internal SAP/ERP integration; modeled as a boolean `inStock` property in the catalog schema. |
| **Real Gold Feed** | Live Daily Bullion Market Ticker | **REQUIRES MANUAL VALIDATION / API KEY** | The reference site updates gold rates daily. In the independent clone, gold rates must either be set via the admin panel or connected to an external gold rate API. |

