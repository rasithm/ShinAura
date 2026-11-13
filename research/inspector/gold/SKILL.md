---
name: design-system-buy-gold-jewellery-online-rings-earrings-coins-more
description: >
  Apply the Buy Gold Jewellery Online – Rings, Earrings, Coins & More design system when building or updating UI.
  Use when creating components, choosing colors or typography,
  or reviewing designs for e-commerce interfaces.
---

# Buy Gold Jewellery Online – Rings, Earrings, Coins & More — Design System Skill

## When to Use

- Building new UI components for Buy Gold Jewellery Online – Rings, Earrings, Coins & More.
- Reviewing or updating existing component styles.
- Choosing colors, typography, or spacing for e-commerce pages.
- Checking designs against the extracted token set.

## Context

- **Product:** Buy Gold Jewellery Online – Rings, Earrings, Coins & More — https://www.tanishq.co.in/shop/gold?lang=en_IN&_gl=1*m1btep*_up*MQ..&gclid=CjwKCAjwotzWBhBFEiwA1JhPoPG_Za9tVll8IouPVPZheg3j6PxkPZTy8lOA9gJSq0xVCUeqylK7sBoCOL4QAvD_BwE
- **Surface:** e-commerce
- **Audience:** Consumers and shoppers
- **Character:** Product-focused shopping experience with a rich, diverse color palette and 5 typefaces.

## Tokens

### Colors

| Token | Value | Role |
|-------|-------|------|
| --primary | `#00A1E0` | Text Primary |
| --secondary | `#6C757D` | Text Secondary |
| --color-blue | `#0070D2` | Accent |
| --color-green | `#1FA042` | Accent |
| --color-light-blue | `#7ED0EE` | Text Light |
| color-20 | `#FFF2E0` | Background |
| color-21 | `#FFFFFF` | Background |
| color-1 | `#070202` | Text Primary |
| color-2 | `#832729` | Text Primary |
| color-3 | `#8C2B2F` | Text Primary |
| color-4 | `#495057` | Text Primary |
| color-5 | `#56544E` | Text Primary |
| color-6 | `#555555` | Text Primary |
| color-12 | `#999999` | Text Secondary |
| color-7 | `#85591C` | Accent |
| color-14 | `#D1C7BD` | Border |
| color-16 | `#CFCEC8` | Border |
| color-17 | `#E0E0E0` | Border |
| color-18 | `#EBE6DF` | Border |
| color-19 | `#ECECEC` | Border |

_Showing 20 of 21 detected colors. Full palette available in the extension._

### Typography

**Font stack:** IBM Plex Sans, Fraunces, nunito_sansregular, Albert Sans, sans-serif

| Level | Size | Usage |
|-------|------|-------|
| text-xs | 8px | Captions, metadata |
| text-sm | 11px | Labels, secondary text |
| text-base | 12px | Body text (default) |
| text-lg | 14px | Subheadings, emphasis |
| text-xl | 16px | Section headings |
| text-2xl | 20px | Section headings |
| text-3xl | 28px | Section headings |

**Weight scale:** 400 · 500 · 600 · 700
**Line heights:** 18px · 24px · 16px · 17px · 28px · 25px · 20px · 0px · 25.5px · 15.75px · 22px · 18.4px · 21px

### Spacing

**Base unit:** 4px

`space-1: 2px` · `space-2: 3px` · `space-3: 4px` · `space-4: 5px` · `space-5: 6px` · `space-6: 7px` · `space-7: 8px` · `space-8: 10px` · `space-9: 11px` · `space-10: 12px` · `space-11: 14px` · `space-12: 15px` · `space-13: 16px` · `space-14: 18px` · `space-15: 20px` · `space-16: 24px` · `space-17: 30px` · `space-18: 32px`

### Shapes

**Border radius:** `radius-sm: 3px` · `radius-md: 4px` · `radius-lg: 8px` · `radius-xl: 12px` · `radius-full: 30px` · `radius-6: 30px 30px 0px 0px` · `radius-full: 50%` · `radius-8: 70px`

### Elevation

- **shadow-sm:** `rgba(0, 0, 0, 0.04) 0px -12px 20px 0px`
- **shadow-md:** `rgba(0, 0, 0, 0.08) -4px 0px 24px 0px`

### Motion

- **duration-fast:** `all`
- **duration-fast:** `transform`
- **duration-fast:** `none`
- **duration-fast:** `border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out, -webkit-box-shadow 0.15s ease-in-out`
- **duration-base:** `0.2s`
- **duration-base:** `0.3s`
- **duration-base:** `top 0.3s ease-in`
- **duration-slow:** `transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)`
- **duration-slow:** `0.5s`
- **duration-slow:** `0.8s`
- **duration-slow:** `1s`

## Component Inventory

- **Buttons:** 369 detected
- **Links:** 759 detected
- **Inputs:** 36 detected
- **Navigation:** 3 elements
- **Lists:** 134 detected
- **Forms:** 6 detected
- **Images:** 822 detected

## Constraints

### Always

- Use tokens from the tables above — do not introduce new values.
- Include hover, focus-visible, and disabled states for interactive elements.
- Follow the 4px spacing grid.
- Meet WCAG 2.2 AA contrast minimums.

### Never

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (3px, 4px, 8px, 12px, 30px, 30px 30px 0px 0px, 50%, 70px).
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
