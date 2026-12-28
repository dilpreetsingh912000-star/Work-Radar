---
name: "Work Radar — Swiss Executive"
description: "Calm, executive-grade light-mode design system with crisp white cards, hairline borders, and restrained semantic highlights for urgent and blocked work."
---

## Overview

Work Radar — Swiss Executive is a calm, high-clarity operational design system built for engineering and product managers. Inspired by Swiss typographic precision and modern executive SaaS tools, it pairs a soft studio-gray canvas with crisp white cards, generous whitespace, and large tap targets. Color is reserved strictly for meaning—warm ochre for urgent or required actions, iris-indigo for blocked teammates, and sage green for completed work—so a manager can scan the morning brief in seconds without visual fatigue.

## Colors

The palette uses a neutral studio-gray ground (`surface`) and pure white elevated cards (`surface-card`), anchored by deep charcoal ink (`primary`) for primary actions. Semantic colors are used exclusively to surface urgency, blockers, and completion states.

- **Canvas & Surfaces (`surface`, `surface-card`, `surface-subtle`):** Studio-gray background (`#F6F6F8`), crisp white cards (`#FFFFFF`), and soft neutral pills/inputs (`#EFEFF4`).
- **Ink & Borders (`on-surface`, `on-surface-variant`, `outline`):** Deep charcoal (`#141418`) for primary text, muted slate (`#5A5A66`) for metadata, and 1px hairline borders (`#E6E6EE`).
- **Primary (`primary`):** Deep charcoal (`#141418`) for primary monochrome buttons, active tabs, and brand marks.
- **Urgent & Required (`urgent`, `urgent-container`, `urgent-border`):** Warm ochre (`#9A3412`) with soft amber-cream containers (`#FEF3C7`) and borders (`#FDE68A`) to highlight items due today, holding up others, or requiring immediate sign-off.
- **Blocked & Waiting (`secondary`, `secondary-container`, `blocked-border`):** Iris-indigo (`#4838C7`) with soft lavender containers (`#F0EEFC`) and borders (`#D6D0F8`) to highlight blocked teammates and unblock/reminder actions.
- **Completed & On Track (`success`, `success-container`):** Sage green (`#166534`) with mint-tinted containers (`#DCFCE7`) for resolved items, merged PRs, and on-track milestones.

```yaml
colors:
  primary: "#141418"
  on-primary: "#FFFFFF"
  secondary: "#4838C7"
  on-secondary: "#FFFFFF"
  secondary-container: "#F0EEFC"
  on-secondary-container: "#2500A2"
  urgent: "#9A3412"
  on-urgent: "#FFFFFF"
  urgent-container: "#FEF3C7"
  on-urgent-container: "#5F1600"
  urgent-border: "#FDE68A"
  blocked-border: "#D6D0F8"
  success: "#166534"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#003918"
  surface: "#F6F6F8"
  surface-card: "#FFFFFF"
  surface-subtle: "#EFEFF4"
  on-surface: "#141418"
  on-surface-variant: "#5A5A66"
  outline: "#E6E6EE"
```

## Typography

**Public Sans** anchors page titles and section headings with crisp grotesque geometry, **Plus Jakarta Sans** handles all UI copy, list rows, and buttons for high legibility at small sizes, and **Geist Mono** formats counts, timestamps, and ticket IDs with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Public Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Public Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Public Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Public Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a centered fluid-max-width grid (`max-w-[1160px]`) with 24px page margins and 24px column gutters (`lg:grid-cols-12` for asymmetric 7/5 splits where urgent items sit on the left). Mobile viewports collapse cleanly to a single column with 16px–20px padding. Every interactive button, row, and input maintains a minimum 44px–48px touch target height.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 20px
  card-pad: 20px
  section: 24px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal surface contrast (`surface` `#F6F6F8` behind `surface-card` `#FFFFFF`) paired with crisp `1px` hairline borders (`outline` `#E6E6EE`, `urgent-border`, or `blocked-border`). Drop shadows are omitted on cards and rows; only floating popovers or dropdowns use a subtle ambient shadow.

## Shapes

Cards use generous `16px` (`rounded-lg`) or `24px` (`rounded-xl`) corners, list rows and inputs use `12px` (`rounded-md`), and all primary/secondary action buttons and status badges use full pill radii (`rounded-full`) for approachable, tactile tap targets.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Button presses and row taps respond within 120ms, while dropdowns and drawers enter smoothly in 200ms with an ease-out curve. Nothing loops or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, calm, and factual—written for busy managers scanning between meetings.
- **Capitalisation:** Sentence case for headings, list items, and buttons; uppercase only for compact section eyebrows (`URGENT RIGHT NOW`, `BLOCKED`, `SINCE YESTERDAY`).
- **Labels:** Action buttons name the outcome (`Approve pull request`, `Send reminder`, `Connect your tools`, `Try again`).
- **Empty & Error States:** Clear one-line guidance with a single next action (`Connect your tools.` on first visit; `No internet, try again` on network failure).

## Components

Build buttons, cards, inputs and lists from the rules above, using the screen pictures in this folder as the visual guide.
