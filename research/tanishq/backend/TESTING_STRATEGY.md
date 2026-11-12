# Backend & Full-Stack Testing Strategy

- **Scope:** Quality assurance, automated test boundaries, and validation criteria for the independent clone.

---

## 1. Test Levels & Coverage Targets

| Test Level | Scope | Recommended Tool | Target Criteria |
|:---|:---|:---|:---|
| **Unit Tests** | Dynamic price calculation formula, making charges, GST tax math | Vitest / Jest | 100% test coverage on bullion arithmetic |
| **API Integration** | `/api/products`, `/api/cart`, `/api/delivery/check` | Supertest / Node test runner | Correct HTTP status codes, validation error handling |
| **Database Tests** | Foreign key cascades, unique SKU constraints, cart transactions | Testcontainers PostgreSQL | Concurrent cart modifications handled safely |
| **E2E Browser Tests** | Home -> PLP -> Filter by Price -> PDP -> Add to Bag -> View Cart | Playwright Test | Core shopping user flow completes without UI regression |

---

## 2. Dynamic Price Verification Test Example

```typescript
import { describe, it, expect } from 'vitest';
import { calculateJewelryPrice } from '@/lib/pricing/engine';

describe('Jewelry Dynamic Pricing Engine', () => {
  it('correctly calculates 22KT gold product with 3% GST', () => {
    const input = {
      netWeightGrams: 4.200,
      karat: '22KT',
      rate22ktPerGram: 7200,
      makingChargePercent: 12,
    };

    const result = calculateJewelryPrice(input);

    const expectedMetalValue = 4.200 * 7200; // 30,240
    const expectedMaking = 30240 * 0.12;      // 3,628.80
    const subtotal = 30240 + 3628.80;        // 33,868.80
    const expectedGst = subtotal * 0.03;      // 1,016.064
    const expectedTotal = subtotal + expectedGst; // 34,884.86

    expect(result.metalValue).toBeCloseTo(30240, 2);
    expect(result.makingCharges).toBeCloseTo(3628.80, 2);
    expect(result.gstAmount).toBeCloseTo(1016.06, 2);
    expect(result.finalTotal).toBeCloseTo(34884.86, 2);
  });
});
```

