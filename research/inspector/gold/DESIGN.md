# Buy Gold Jewellery Online – Rings, Earrings, Coins & More

## Overview

**Product:** Buy Gold Jewellery Online – Rings, Earrings, Coins & More
**URL:** https://www.tanishq.co.in/shop/gold?lang=en_IN&_gl=1*m1btep*_up*MQ..&gclid=CjwKCAjwotzWBhBFEiwA1JhPoPG_Za9tVll8IouPVPZheg3j6PxkPZTy8lOA9gJSq0xVCUeqylK7sBoCOL4QAvD_BwE
**Surface type:** e-commerce
**Audience:** Consumers and shoppers
**Brand character:** Product-focused shopping experience with a rich, diverse color palette and 5 typefaces.

### Design Principles

- Trust signals first — credibility reduces friction more than clever copy.
- Clear path to action — one primary CTA per view, never stacked.
- Speed over polish — perceived performance is part of the design system.

## Colors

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

## Typography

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

## Spacing

**Base unit:** 4px

`space-1: 2px` · `space-2: 3px` · `space-3: 4px` · `space-4: 5px` · `space-5: 6px` · `space-6: 7px` · `space-7: 8px` · `space-8: 10px` · `space-9: 11px` · `space-10: 12px` · `space-11: 14px` · `space-12: 15px` · `space-13: 16px` · `space-14: 18px` · `space-15: 20px` · `space-16: 24px` · `space-17: 30px` · `space-18: 32px`

## Shapes

**Border radius:** `radius-sm: 3px` · `radius-md: 4px` · `radius-lg: 8px` · `radius-xl: 12px` · `radius-full: 30px` · `radius-6: 30px 30px 0px 0px` · `radius-full: 50%` · `radius-8: 70px`

## Elevation

- **shadow-sm:** `rgba(0, 0, 0, 0.04) 0px -12px 20px 0px`
- **shadow-md:** `rgba(0, 0, 0, 0.08) -4px 0px 24px 0px`

## Motion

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

## Components

- **Buttons:** 369 detected
- **Links:** 759 detected
- **Inputs:** 36 detected
- **Navigation:** 3 elements
- **Lists:** 134 detected
- **Forms:** 6 detected
- **Images:** 822 detected

## Do's and Don'ts

### Do

- Reference tokens by name, not raw values — agents and developers should use `color.text.primary`, not `#171717`.
- Define all interactive states: default, hover, focus-visible, active, disabled.
- Use the spacing scale for all padding, margin, and gap values.
- Write content in sentence case. Reserve ALL CAPS for acronyms only.
- Test every component at the smallest and largest breakpoint before shipping.

### Don't

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (3px, 4px, 8px, 12px, 30px, 30px 30px 0px 0px, 50%, 70px).
- Do not stack more than one primary CTA per viewport.
- Do not use red for non-error UI — reserve it for destructive actions and warnings.
- Do not ship components without defining hover, focus-visible, and disabled states.

## Writing Tone

Persuasive, benefit-driven, trustworthy. Active voice, urgency without pressure.

## Authoring Workflow

When creating or updating a component guideline for this system, follow this sequence:

1. **State the intent** — one sentence on what the component does and why it exists.
2. **Map tokens** — list every color, spacing, typography, and radius token the component uses. No raw values.
3. **Define anatomy** — break the component into named parts (container, label, icon, etc.) with their token assignments.
4. **Specify states** — document every state: default, hover, focus-visible, active, disabled, loading, error, empty.
5. **Describe interactions** — keyboard, pointer, and touch behavior, including edge cases (long content, overflow, truncation).
6. **Add accessibility criteria** — write testable pass/fail checks (e.g. "focus ring must be visible at 3:1 contrast").
7. **List anti-patterns** — concrete examples of misuse with a brief explanation of why each is wrong.
8. **Close with a QA checklist** — a mechanical list of verifiable items (see Definition of Done below).

## Required Output Structure

Every component guideline produced from this system must contain these sections, in order:

1. Overview — purpose, when to use, when not to use.
2. Tokens and foundations — all referenced tokens from the tables above.
3. Anatomy and variants — named parts, variant matrix, responsive behavior.
4. States and interactions — full state table, keyboard/pointer/touch behavior.
5. Accessibility — ARIA attributes, contrast requirements, focus management, screen reader behavior.
6. Content guidelines — copy length, tone, capitalisation, placeholder text rules.
7. Anti-patterns — explicit examples of what not to build, with reasoning.

## Component Requirements

Every component built against this system must:

- Reference only tokens defined in the tables above — no hardcoded hex, px, or font values.
- Define all interactive states: default, hover, focus-visible, active, disabled, loading, error.
- Specify responsive behavior at the smallest and largest supported breakpoint.
- Handle edge cases: empty state, overflow / truncation, maximum content length.
- Include keyboard navigation (Tab, Enter, Escape, Arrow keys where applicable).
- Document ARIA roles, labels, and live-region behavior where relevant.
- Include known page component density: - **Buttons:** 369 detected
- **Links:** 759 detected
- **Inputs:** 36 detected
- **Navigation:** 3 elements
- **Lists:** 134 detected
- **Forms:** 6 detected
- **Images:** 822 detected

## Definition of Done

A component is not complete until every item below is checked:

- Renders correctly in its default state (smoke test).
- All states documented and visually verified (hover, focus, disabled, loading, error, empty).
- All visual values use design tokens — zero hardcoded values.
- Keyboard navigation works without a pointer.
- No critical accessibility violations (contrast, ARIA, focus order).
- Tested at smallest and largest breakpoint.
- Anti-patterns section lists at least one concrete misuse example.
- Documentation covers purpose, usage, props/API, and limitations.
