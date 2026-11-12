---
name: design-system-tanishq-shop-the-best-gold-and-diamond-jewellery-designs-from-india-s-favorite-online-jewellery-store
description: >
  Apply the Tanishq – Shop the best gold and diamond jewellery designs from India’s favorite online jewellery store design system when building or updating UI.
  Use when creating components, choosing colors or typography,
  or reviewing designs for e-commerce interfaces.
---

# Tanishq – Shop the best gold and diamond jewellery designs from India’s favorite online jewellery store — Design System Skill

## When to Use

- Building new UI components for Tanishq – Shop the best gold and diamond jewellery designs from India’s favorite online jewellery store.
- Reviewing or updating existing component styles.
- Choosing colors, typography, or spacing for e-commerce pages.
- Checking designs against the extracted token set.

## Context

- **Product:** Tanishq – Shop the best gold and diamond jewellery designs from India’s favorite online jewellery store — https://www.tanishq.co.in/?_gl=1*e6h0fx*_up*MQ..*_gs*MQ..&gclid=CjwKCAjwotzWBhBFEiwA1JhPoPG_Za9tVll8IouPVPZheg3j6PxkPZTy8lOA9gJSq0xVCUeqylK7sBoCOL4QAvD_BwE
- **Surface:** e-commerce
- **Audience:** Consumers and shoppers
- **Character:** Product-focused shopping experience with a rich, diverse color palette and 6 typefaces.

## Tokens

### Colors

| Token | Value | Role |
|-------|-------|------|
| --primary | `#00A1E0` | Text Primary |
| --secondary | `#6C757D` | Text Secondary |
| --color-blue | `#0070D2` | Accent |
| --color-green | `#1FA042` | Accent |
| --color-light-blue | `#7ED0EE` | Text Light |
| --color-grey1 | `#F9F9F9` | Text Light |
| color-18 | `#F1F1F1` | Background |
| color-20 | `#FFFFFF` | Background |
| color-1 | `#300708` | Text Primary |
| color-2 | `#832729` | Text Primary |
| color-3 | `#8C2B2F` | Text Primary |
| color-4 | `#495057` | Text Primary |
| color-5 | `#56544E` | Text Primary |
| color-6 | `#555555` | Text Primary |
| color-9 | `#007AFF` | Accent |
| color-13 | `#D1C7BD` | Border |
| color-15 | `#CFCEC8` | Border |
| color-16 | `#EBE6DF` | Border |
| color-17 | `#F2E7E9` | Border |
| color-14 | `#CDCDCD` | Text Light |

### Typography

**Font stack:** Fraunces, IBM Plex Sans, nunito_sansregular, Albert Sans, sans-serif, Jost

| Level | Size | Usage |
|-------|------|-------|
| text-xs | 10px | Captions, metadata |
| text-sm | 12px | Labels, secondary text |
| text-base | 14px | Body text (default) |
| text-lg | 16px | Subheadings, emphasis |
| text-xl | 20px | Section headings |

**Weight scale:** 400 · 600 · 700
**Line heights:** 24px · 16px · 17px · 15.75px · 30px · 20px · 25px · 18.4px

### Spacing

**Base unit:** 4px

`space-1: 2px` · `space-2: 3px` · `space-3: 4px` · `space-4: 5px` · `space-5: 6px` · `space-6: 8px` · `space-7: 9px` · `space-8: 10px` · `space-9: 11px` · `space-10: 12px` · `space-11: 14px` · `space-12: 15px` · `space-13: 18px` · `space-14: 20px` · `space-15: 24px` · `space-16: 25px` · `space-17: 32px` · `space-18: 45px`

### Shapes

**Border radius:** `radius-sm: 3px` · `radius-md: 10px` · `radius-lg: 12px` · `radius-xl: 25px` · `radius-full: 50%` · `radius-6: 70px` · `radius-full: 9999px`

### Elevation

- **shadow-sm:** `oklab(0.24 0.0951057 0.0309017 / 0.35) 0px 0px 0px 1px`
- **shadow-md:** `rgba(0, 0, 0, 0.2) 0px 4px 8px 0px, rgba(0, 0, 0, 0.19) 0px 6px 20px 0px`
- **shadow-lg:** `rgba(0, 0, 0, 0.08) -4px 0px 24px 0px`
- **shadow-xl:** `oklab(0.24 0.0951057 0.0309017 / 0.55) 0px 0px 34px 0px inset`

### Motion

- **duration-fast:** `all`
- **duration-fast:** `transform`
- **duration-fast:** `none`
- **duration-fast:** `border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out, -webkit-box-shadow 0.15s ease-in-out`
- **duration-base:** `0.2s`
- **duration-base:** `opacity 0.3s`
- **duration-base:** `0.3s`
- **duration-base:** `top 0.3s ease-in`
- **duration-slow:** `transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)`

## Component Inventory

- **Buttons:** 100 detected
- **Links:** 668 detected
- **Inputs:** 21 detected
- **Navigation:** 3 elements
- **Lists:** 104 detected
- **Forms:** 6 detected
- **Images:** 566 detected

## Constraints

### Always

- Use tokens from the tables above — do not introduce new values.
- Include hover, focus-visible, and disabled states for interactive elements.
- Follow the 4px spacing grid.
- Meet WCAG 2.2 AA contrast minimums.

### Never

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (3px, 10px, 12px, 25px, 50%, 70px, 9999px).
- Do not stack more than one primary CTA per viewport.
- Do not use red for non-error UI — reserve it for destructive actions and warnings.
- Do not ship components without defining hover, focus-visible, and disabled states.

## Tone

Persuasive, benefit-driven, trustworthy. Active voice, urgency without pressure.

## Authoring Workflow

When creating or documenting a component for this system:

1. State intent — one sentence on purpose.
2. Map tokens — list every token the component uses.
3. Define anatomy — named parts with token assignments.
4. Specify states — default, hover, focus-visible, active, disabled, loading, error, empty.
5. Describe interactions — keyboard, pointer, touch, edge cases.
6. Add a11y criteria — testable pass/fail checks.
7. List anti-patterns — concrete misuse examples.
8. Close with the Definition of Done checklist.

## Output Structure

Component guidelines must contain, in order:

1. Overview (purpose, when to use, when not to use)
2. Tokens and foundations
3. Anatomy, variants, responsive behavior
4. States and interactions
5. Accessibility (ARIA, contrast, focus, screen reader)
6. Content guidelines (copy rules, tone)
7. Anti-patterns with reasoning

## Component Requirements

- Reference only tokens from the tables above.
- Define all states: default, hover, focus-visible, active, disabled, loading, error.
- Handle edge cases: empty, overflow, truncation, max content.
- Include keyboard navigation behavior.
- Document ARIA roles and labels.

## Definition of Done

- Default state renders (smoke test).
- All states visually verified.
- Zero hardcoded visual values — tokens only.
- Keyboard navigation works without pointer.
- No critical a11y violations.
- Tested at min and max breakpoint.
- At least one anti-pattern documented.
- Purpose, usage, and limitations documented.
