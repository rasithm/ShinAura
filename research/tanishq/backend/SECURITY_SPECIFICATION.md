# Security & Data Protection Specification — Independent Implementation Blueprint

> [!IMPORTANT]
> This specification outlines industry-standard security practices for an independent jewelry e-commerce application.

---

## 1. Authentication & Session Strategy
- **Session Tokens:** Use `HttpOnly`, `SameSite=Lax`, `Secure` cookies with signed JWT tokens.
- **OTP Login:** Protect phone OTP endpoints with strict rate limiting (max 3 requests per 5 minutes per IP/Phone) to prevent SMS toll fraud.
- **Guest-to-User Cart Migration:** When a guest logs in, their temporary `guest_session_token` cart items are merged atomically in a database transaction, and the guest cookie is cleared.

---

## 2. Server-Side Price & Order Integrity
- **Zero Client Trust:** The client never dictates product prices, tax amounts, or gold rates.
- **Price Calculation Pipeline:**
  1. Frontend submits SKU and quantity.
  2. Server queries authoritative bullion table (`daily_gold_rates`) and product specifications (`net_weight_grams`, `making_charge`).
  3. Server calculates total metal value + making charges + 3% GST.
  4. Server signs and stores the verified transaction total.

---

## 3. PII & Payment Isolation
- **PCI-DSS Compliance:** The application must never store or process raw credit/debit card numbers or CVVs. All transactions must route through an RBI-compliant payment gateway (e.g., Razorpay, Cashfree, or Pine Labs) using hosted modal SDKs or redirect flows.
- **Redaction Policy:** Customer phone numbers and email addresses must be masked in application logs (`+91 98*****123`).

