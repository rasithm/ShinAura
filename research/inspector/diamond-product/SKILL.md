---
name: design-system-radiant-spectrum-diamond-bracelet-tanishq-online-store
description: >
  Apply the Radiant Spectrum Diamond Bracelet | Tanishq Online Store design system when building or updating UI.
  Use when creating components, choosing colors or typography,
  or reviewing designs for e-commerce interfaces.
---

# Radiant Spectrum Diamond Bracelet | Tanishq Online Store — Design System Skill

## When to Use

- Building new UI components for Radiant Spectrum Diamond Bracelet | Tanishq Online Store.
- Reviewing or updating existing component styles.
- Choosing colors, typography, or spacing for e-commerce pages.
- Checking designs against the extracted token set.

## Context

- **Product:** Radiant Spectrum Diamond Bracelet | Tanishq Online Store — https://www.tanishq.co.in/product/radiant-spectrum-diamond-bracelet-50d6s2bbeaa2a.html?lang=en_IN&_gl=1*gaq3ab*_up*MQ..&gclid=CjwKCAjwotzWBhBFEiwA1JhPoPG_Za9tVll8IouPVPZheg3j6PxkPZTy8lOA9gJSq0xVCUeqylK7sBoCOL4QAvD_BwE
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
| color-22 | `#F0F0F0` | Background |
| color-23 | `#F1F1F1` | Background |
| color-24 | `#F5F5F4` | Background |
| color-25 | `#FFFFFF` | Background |
| color-1 | `#292929` | Text Primary |
| color-2 | `#832726` | Text Primary |
| color-3 | `#832729` | Text Primary |
| color-4 | `#495057` | Text Primary |
| color-5 | `#56544E` | Text Primary |
| color-7 | `#636363` | Text Primary |
| color-10 | `#A76767` | Text Secondary |
| color-11 | `#7B7874` | Text Secondary |
| color-13 | `#969288` | Text Secondary |
| color-15 | `#A19F9C` | Text Secondary |
| color-6 | `#85591C` | Accent |

_Showing 20 of 25 detected colors. Full palette available in the extension._

### Typography

**Font stack:** Fraunces, IBM Plex Sans, nunito_sansregular, Albert Sans, sans-serif, Font Awesome 6 Free

| Level | Size | Usage |
|-------|------|-------|
| text-xs | 10px | Captions, metadata |
| text-sm | 12px | Labels, secondary text |
| text-base | 14px | Body text (default) |
| text-lg | 16px | Subheadings, emphasis |
| text-xl | 18px | Section headings |
| text-2xl | 20px | Section headings |

**Weight scale:** 400 · 500 · 600 · 700 · 900
**Line heights:** 30px · 16px · 17px · 24px · 28px · 17.92px · 11px · 20px · 25px · 18.4px · 10px · 18px · 12px · 0px · 15px

### Spacing

**Base unit:** 4px

`space-1: 1px` · `space-2: 2px` · `space-3: 3px` · `space-4: 4px` · `space-5: 5px` · `space-6: 6px` · `space-7: 8px` · `space-8: 10px` · `space-9: 11px` · `space-10: 12px` · `space-11: 14px` · `space-12: 15px` · `space-13: 16px` · `space-14: 18px` · `space-15: 24px` · `space-16: 30px` · `space-17: 32px` · `space-18: 35px` · `space-19: 48px` · `space-20: 312px` · `space-21: 325px` · `space-22: 328px` · `space-23: 390px`

### Shapes

**Border radius:** `radius-sm: 3px` · `radius-md: 8px` · `radius-lg: 10px` · `radius-xl: 12px` · `radius-full: 20px` · `radius-6: 25px` · `radius-7: 30px` · `radius-full: 50%` · `radius-9: 70px`

### Elevation

- **shadow-sm:** `rgba(0, 0, 0, 0.2) 0px 4px 8px 0px, rgba(0, 0, 0, 0.19) 0px 6px 20px 0px`

### Motion

- **duration-fast:** `all`
- **duration-fast:** `none`
- **duration-fast:** `color 0.15s ease-in-out, background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out, -webkit-box-shadow 0.15s ease-in-out`
- **duration-fast:** `border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out, -webkit-box-shadow 0.15s ease-in-out`
- **duration-base:** `0.3s`
- **duration-base:** `top 0.3s ease-in`

## Component Inventory

- **Buttons:** 109 detected
- **Links:** 646 detected
- **Inputs:** 999 detected
- **Navigation:** 4 elements
- **Lists:** 107 detected
- **Forms:** 16 detected
- **Images:** 572 detected

## Constraints

### Always

- Use tokens from the tables above — do not introduce new values.
- Include hover, focus-visible, and disabled states for interactive elements.
- Follow the 4px spacing grid.
- Meet WCAG 2.2 AA contrast minimums.

### Never

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (3px, 8px, 10px, 12px, 20px, 25px, 30px, 50%, 70px).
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
