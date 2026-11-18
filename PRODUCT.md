# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Inferred from the existing website, not yet confirmed: people considering a visit
to Shisha Town in Bratislava, and returning guests checking the menu, equipment,
opening hours, location, and contact details.

## Product Purpose

The public, multilingual website for Shisha Town Bratislava. It presents the venue,
menu, shishas, heat management systems, opening hours, and social profiles.
The current reservation action initiates a phone call; there is no online booking
flow in the website.

## Operating Context

- The homepage introduces the venue and provides opening hours, contact details,
  a map, and phone reservation links.
- `/menu` displays the API's category tree. Category links use slugs derived from
  the localized names. Old Slovak and numeric fragments still work, and old
  category paths redirect to the corresponding section in the URL's language.
- `/gallery` is a standalone page. Standard shishas come first, exclusive shishas
  second, and heat management systems follow. Equipment uses a grid, and clicking
  a photo opens an enlarged view that closes from the backdrop or close control.
- Administrators maintain menu content, opening hours, gallery equipment, and
  active social profiles through the separate Shisha Town admin service.

## Capabilities and Constraints

- The API is the source for menu names and prices, equipment, opening hours, and
  social profiles. Do not restore the removed CSV generation workflow or maintain
  duplicate menu translations in the website.
- Generate the fetch client and separate schema types from `openapi.json` with
  Orval. Output lives in `src/client/` and consumers use `@client/*` imports.
- Fetch content on the server. Send the selected locale in `Accept-Language`.
  Supported website locales are `sk`, `en`, `de`, `ru`, and `uk`; Slovak is the
  default. Ukrainian uses `uk`, not `ua`.
- Public content currently uses a 300-second Next.js revalidation interval aligned
  with the API's cache policy. Changes can appear after background revalidation.
- Display menu prices using the API's decimal text followed by the fixed `€` sign.
- Opening-hour days follow ISO numbering: `1` is Monday and `7` is Sunday. Missing
  days are unknown; only `is_closed: true` means closed. Preserve overnight closing
  times. The homepage, footer, and structured data use the same API schedule.
- Use the API's active social profiles in admin order in the footer and structured
  data. Do not fall back to hardcoded profile URLs.
- Use optimized Next.js images and real supplied photographs. Missing API images
  must not be replaced with invented product photographs.
- Footer address, phone, and email are currently static and duplicated in locale
  files. The current API specification has no contact-details endpoint; their
  future source remains undecided.

## Brand Commitments

The existing product name is Shisha Town Bratislava. Preserve the supplied logo,
venue photograph, and actual equipment names unless a change is requested.
Existing promotional copy is not evidence for independent quality or ranking
claims; do not invent endorsements, testimonials, awards, or customer statistics.

## Evidence on Hand

- `openapi.json`: API operations, resource fields, locale support, and ordering.
- `src/assets/logo.png` and `src/assets/main_background.jpg`: existing brand and
  venue assets; public copies also exist under `public/assets/`.
- `messages/{sk,en,de,ru,uk}.json`: current localized website copy.
- `src/lib/`: server content loaders and opening-hours grouping.
- `scripts/`: checks for the generated client, localized API requests, menu
  rendering, opening-hour semantics, and social-link validation.

## Product Principles

- Keep business content in its owning source and avoid duplicate factual values.
- Preserve the selected language throughout navigation and API requests.
- Let actual API content determine available menu items, equipment, schedules,
  and social profiles.
- Keep browsing and photo viewing usable with keyboard controls and on mobile.

## Open Decisions

- The inferred primary audience and the relative importance of new versus
  returning guests have not been confirmed.
- Footer contact details need an agreed source: shared site configuration or a
  future API endpoint.
- Distinctive positioning, measurable business success criteria, and a specific
  accessibility standard have not been supplied.
