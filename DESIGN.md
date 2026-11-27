---
name: "Smoke & Amber"
description: "Warm, understated, and atmospheric design for Shisha Town Bratislava."
colors:
  background: "oklch(0.975 0.01 82)"
  foreground: "oklch(0.18 0.01 60)"
  card: "oklch(0.995 0.003 85)"
  card-foreground: "oklch(0.18 0.01 60)"
  popover: "oklch(0.995 0.003 85)"
  popover-foreground: "oklch(0.18 0.01 60)"
  primary: "oklch(0.22 0.015 60)"
  primary-foreground: "oklch(0.98 0.005 85)"
  secondary: "oklch(0.94 0.008 80)"
  secondary-foreground: "oklch(0.22 0.015 60)"
  muted: "oklch(0.94 0.016 80)"
  muted-foreground: "oklch(0.46 0.025 70)"
  border: "oklch(0.87 0.018 80)"
  input: "oklch(0.89 0.008 80)"
  ring: "oklch(0.6 0.06 70)"
  brand-accent: "oklch(0.47 0.105 59)"
  brand-accent-foreground: "oklch(0.98 0.005 85)"
  dark-background: "oklch(0.18 0.012 62)"
  dark-foreground: "oklch(0.95 0.006 85)"
  dark-card: "oklch(0.225 0.015 65)"
  dark-card-foreground: "oklch(0.95 0.006 85)"
  dark-popover: "oklch(0.225 0.015 65)"
  dark-popover-foreground: "oklch(0.95 0.006 85)"
  dark-primary: "oklch(0.92 0.008 85)"
  dark-primary-foreground: "oklch(0.2 0.012 65)"
  dark-secondary: "oklch(0.27 0.012 65)"
  dark-secondary-foreground: "oklch(0.95 0.006 85)"
  dark-muted: "oklch(0.25 0.018 67)"
  dark-muted-foreground: "oklch(0.73 0.022 77)"
  dark-border: "oklch(0.95 0.01 85 / 12%)"
  dark-input: "oklch(0.95 0.01 85 / 16%)"
  dark-ring: "oklch(0.6 0.05 72)"
  dark-brand-accent: "oklch(0.8 0.115 75)"
  dark-brand-accent-foreground: "oklch(0.2 0.02 65)"
  destructive: "oklch(0.577 0.245 27.325)"
  dark-destructive: "oklch(0.704 0.191 22.216)"
typography:
  page-title:
    fontFamily: "\"Inter Variable\", \"Inter\", system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 4.5vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  section-title:
    fontFamily: "\"Inter Variable\", \"Inter\", system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.4vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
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
  site-gutter: "clamp(1.25rem, 4.5vw, 4rem)"
  page-inset: "clamp(2rem, 4vw, 3rem)"
  section-gap: "clamp(2.5rem, 5vw, 4rem)"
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
    backgroundColor: "{colors.brand-accent}"
    textColor: "{colors.brand-accent-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0.625rem 1rem"
    height: "2.75rem"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "{rounded.xl}"
    padding: "1.25rem"
  catalog-nav-active:
    backgroundColor: "{colors.background}"
    textColor: "{colors.brand-accent}"
    typography: "{typography.label}"
    padding: "0.375rem 0.5rem"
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
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.body}"
  gallery-frame:
    backgroundColor: "{colors.muted}"
    rounded: "{rounded.xl}"
---

# Design System — Smoke & Amber

## Overview

Smoke & Amber gives Shisha Town a warm, understated, atmospheric feel. Equipment photography, a warm canvas, and compact type give each page the same character. Light and dark themes share the same spacing, shapes, and hierarchy.

## Colours and surfaces

Warm Chalk is the light canvas and Deep Charcoal is the dark canvas. The `card` role highlights the dated daily flavour lineup. `popover` defines floating menus, and `muted` frames photographs. Pair each role with its corresponding foreground colour.

Use amber for the main reservation action, current navigation links, and links that help visitors find flavours or equipment. Use the same canvas for the header, page, and footer. Give the daily flavours and popovers a slight tonal lift. Reserve shadows for floating menus and drawers.

## Typography

Inter Variable is used throughout. The shared `page-title` utility scales from 34 to 56px and `section-title` scales from 22 to 30px. Both use weight 600 and tight tracking. Body copy uses 16px with a 24px line height. Controls and supporting copy typically use 14px.

Align prices on the right and use tabular figures. Let long item names wrap before the price column.

## Layout

The [shared CSS](app/globals.css) defines a container up to 84rem wide, fluid side gutters from 20 to 64px, a 32 to 48px top inset, and 40 to 64px between main sections. Use these same anchors for the shell and page content.

- **Home.** Pair the reservation and venue copy with a portrait equipment photo. Put the dated daily lineup immediately below it on a neutral surface, then follow with shisha options and useful visit information.
- **Menu and gallery.** Share a sticky sidebar from 64rem and an inline category chooser on narrower screens. Category headings use the shared section scale. The menu uses a 42rem maximum column with open rows. The gallery fits up to four photos per row based on the width available to the gallery itself.
- **Contact.** Repeat the same footer on each page. Group location, contact links, opening hours, and socials. Give the mobile address, phone, and email links 44px targets.

## Components and behaviour

- **Navigation.** Keep the supplied logo consistent. Use amber and an underline for the current page or category. The sticky header is 72px on mobile and 88px at 48rem. Category anchors account for the header and, on narrow screens, the 44px chooser.
- **Actions.** Use the neutral compact button for utilities and the amber pair for reservations. Underline in-content links. Use the ring token for keyboard focus.
- **Photos.** Use the 14px `photo-frame` radius and preserve equipment proportions. The gallery lightbox closes via Escape, the close button, or the backdrop and returns focus to the thumbnail.
- **Fallbacks.** Display catalog messages at the same page inset as loaded content. A failed request gives visitors a link to the contact footer.
- **Motion.** Use short control feedback and native anchor scrolling. Honour reduced motion by removing smooth scrolling and shortening animation.
