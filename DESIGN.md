---
name: "Smoke & Amber"
description: "Warm, understated, and atmospheric design for Shisha Town Bratislava."
colors:
  background: "oklch(0.97 0.005 85)"
  foreground: "oklch(0.18 0.01 60)"
  card: "oklch(0.995 0.003 85)"
  card-foreground: "oklch(0.18 0.01 60)"
  popover: "oklch(0.995 0.003 85)"
  popover-foreground: "oklch(0.18 0.01 60)"
  primary: "oklch(0.22 0.015 60)"
  primary-foreground: "oklch(0.98 0.005 85)"
  secondary: "oklch(0.94 0.008 80)"
  secondary-foreground: "oklch(0.22 0.015 60)"
  muted: "oklch(0.94 0.008 80)"
  muted-foreground: "oklch(0.48 0.015 70)"
  border: "oklch(0.89 0.008 80)"
  input: "oklch(0.89 0.008 80)"
  ring: "oklch(0.6 0.06 70)"
  brand-accent: "oklch(0.5 0.115 65)"
  brand-accent-foreground: "oklch(0.98 0.005 85)"
  brand-ink: "oklch(0.14 0.01 60)"
  dark-background: "oklch(0.16 0.01 60)"
  dark-foreground: "oklch(0.95 0.006 85)"
  dark-card: "oklch(0.205 0.012 65)"
  dark-card-foreground: "oklch(0.95 0.006 85)"
  dark-popover: "oklch(0.205 0.012 65)"
  dark-popover-foreground: "oklch(0.95 0.006 85)"
  dark-primary: "oklch(0.92 0.008 85)"
  dark-primary-foreground: "oklch(0.2 0.012 65)"
  dark-secondary: "oklch(0.27 0.012 65)"
  dark-secondary-foreground: "oklch(0.95 0.006 85)"
  dark-muted: "oklch(0.27 0.012 65)"
  dark-muted-foreground: "oklch(0.66 0.015 75)"
  dark-border: "oklch(0.95 0.01 85 / 12%)"
  dark-input: "oklch(0.95 0.01 85 / 16%)"
  dark-ring: "oklch(0.6 0.05 72)"
  dark-brand-accent: "oklch(0.78 0.13 75)"
  dark-brand-accent-foreground: "oklch(0.2 0.02 65)"
  dark-brand-ink: "oklch(0.13 0.008 60)"
  destructive: "oklch(0.577 0.245 27.325)"
  dark-destructive: "oklch(0.704 0.191 22.216)"
typography:
  display-mobile:
    fontFamily: "\"Inter Variable\", \"Inter\", system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  display:
    fontFamily: "\"Inter Variable\", \"Inter\", system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "\"Inter Variable\", \"Inter\", system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "\"Inter Variable\", \"Inter\", system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 500
    lineHeight: "2.5rem"
    letterSpacing: "-0.025em"
  category-title:
    fontFamily: "\"Inter Variable\", \"Inter\", system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: "1.75rem"
    letterSpacing: "0.025em"
  body:
    fontFamily: "\"Inter Variable\", \"Inter\", system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "\"Inter Variable\", \"Inter\", system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.25rem"
rounded:
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.625rem"
  xl: "0.875rem"
  2xl: "1.125rem"
  3xl: "1.375rem"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.25rem"
  "6": "1.5rem"
  "8": "2rem"
  "10": "2.5rem"
  "12": "3rem"
  "16": "4rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 0.625rem"
    height: "2rem"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 0.625rem"
    height: "2rem"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.secondary-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 0.625rem"
    height: "2rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 0.625rem"
    height: "2rem"
  hero-action:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.background}"
    rounded: "{rounded.xl}"
    padding: "1.75rem 2rem"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "{rounded.xl}"
    padding: "1rem 0"
  service-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "{rounded.2xl}"
    padding: "1.25rem"
  section-pill-active:
    backgroundColor: "{colors.brand-accent}"
    textColor: "{colors.brand-accent-foreground}"
    typography: "{typography.label}"
    padding: "0.375rem 1rem"
  hours-label:
    backgroundColor: "{colors.brand-accent}"
    textColor: "{colors.brand-accent-foreground}"
    rounded: "{rounded.md}"
    padding: "0.25rem 0.75rem"
  section-pill:
    typography: "{typography.label}"
    padding: "0.375rem 1rem"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 0.625rem"
    height: "2rem"
  button-destructive:
    backgroundColor: "color-mix(in oklab, oklch(0.577 0.245 27.325) 10%, transparent)"
    textColor: "{colors.destructive}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 0.625rem"
    height: "2rem"
  menu-list:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "{rounded.2xl}"
    padding: "1.5rem"
  gallery-frame:
    backgroundColor: "{colors.muted}"
    rounded: "{rounded.2xl}"
---

# Design System: Smoke & Amber

## Overview

**Creative North Star: "Smoke & Amber"**

Smoke & Amber gives Shisha Town a warm, understated, atmospheric feel. Real venue and equipment photography sits alongside simple, professional typography and controls.

The interface uses warm neutrals for its largest surfaces, with amber marking selected sections and highlighting practical information like opening hours. Light and dark themes share the same hierarchy, spacing, and shapes.

**Key Characteristics:**

- Warm light surfaces and charcoal dark surfaces with one amber brand accent.
- Inter Variable throughout, with tighter tracking on large headings.
- Quiet borders, shallow shadows, and rounded surfaces around real photographs.

## Colors

Warm Chalk is the light canvas and Deep Charcoal is the dark canvas. Cards and popovers sit a shade above the page. Muted surfaces hold the opening-hours strip and gallery thumbnails. Brand ink anchors the footer in both themes.

Coal Amber is the brand accent. It is deeper in Light and brighter in Dark, with its own paired foreground. In the stylesheet, `brand-accent` is amber and `primary` is the neutral button color. Use the semantic roles in [app/globals.css](app/globals.css) to carry the palette across themes.

**The Amber Accent Rule.** Use amber for active section pills, information labels, icon tiles, and the featured service card. Main action buttons use the neutral foreground and background pair.

## Typography

Inter Variable handles display, navigation, and body text, with Inter, system UI, and sans-serif fallbacks. The hero heading is medium weight (500), with tight tracking and sizes of 36px on mobile and 60px from 768px. Main page titles start at 30px. At 768px, menu titles reach 48px and gallery and homepage section titles reach 36px.

Use normal sentence case for page and gallery headings and uppercase tracking for menu categories and service labels. The regular body scale is 16px with a 24px line height. Supporting descriptions, controls, and menu subheadings use the 14px scale.

**The Tabular Prices Rule.** Align prices on the right and use tabular figures. Let long item names wrap before the price column.

## Layout

Main sections use 24px side gutters, increasing to 64px at 768px. The sticky header reserves 72px on mobile and 88px on desktop. Menu and gallery section strips sit directly below it, and section anchor offsets account for both sticky bars.

The homepage stacks the hero, service cards, and feature tiles on narrow screens. From 768px the hero uses two columns, service cards use three, and feature tiles use four. The gallery runs one column by default, two from 640px, three from 1024px, and four from 1280px, with 20px gaps. The menu stays in a single column with 48px between major category sections.

## Elevation & Depth

**The Tonal Layers Rule.** Separate the page, cards, and inset surfaces with tone and borders. Use shallow shadows on service cards and stronger shadows on floating menus and drawers.

The header and section strip use translucent backgrounds with backdrop blur. The gallery lightbox uses an 80% black scrim, while the mobile drawer uses a lighter 10% scrim with blur where supported.

## Shapes

Use 8px corners for label and icon tiles, 10px for compact controls, and 14px for the shared card and hero buttons. Service cards, menu lists, and gallery frames use 18px corners. The footer uses 22px corners at the top. Section links and social controls are pills or circles.

## Components

- **Buttons.** The compact default is 32px high with medium 14px labels. Use outline for navigation utilities, secondary for the gallery close control, and ghost for the sheet close control. The hero uses larger filled and outline links with 32px horizontal padding. The shared focus treatment combines a ring-colored border with a 3px ring.
- **Navigation.** Desktop combines text links with a menu dropdown and compact language and theme controls. Mobile uses a right-side sheet. Menu and gallery share a horizontal section strip, with outlined links and an amber current-section pill. The strip tracks the visible section as visitors scroll.
- **Cards and menu lists.** Service cards use a border, a subtle shadow that deepens on hover, and 20px padding. The featured service card uses the amber pair. Menu lists use a tonal card surface, 24px padding, and dashed row dividers. Item names and optional sizes sit left, with prices on the right.
- **Opening-hours labels.** Use filled amber labels with an 8px radius, medium 16px type, and 12px horizontal padding. The schedule sits on a muted strip on the homepage and on the ink surface in the footer.
- **Gallery frames and lightbox.** Square, muted frames keep the original image proportions and show an expand icon at the lower right. The lightbox preserves the entire image, with a title and a 44px close button. It closes via Escape, the close button, or the backdrop, and returns focus to the thumbnail.
- **Motion.** Buttons and section links use about 150ms for feedback. Dropdowns use 100ms and the drawer uses 200ms for its slide and fade. The stylesheet shortens motion and disables smooth scrolling when reduced motion is requested.

## Do's and Don'ts

- Do pair each semantic surface with its matching text token and check the pairing in both themes.
- Do keep the supplied Shisha Town logo and use real venue or equipment images.
- Do keep section navigation, buttons, and dialogs visually readable at keyboard focus.
- Don't crop equipment to fill a square. Keep the entire object visible on its muted frame.
- Don't use a second decorative accent when the neutral palette and amber already distinguish the content.
