This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Production build on Hetzner

The site runs behind the nginx-proxy + acme-companion stack. That stack must
be running and own the external `proxy` network. Deploy from the project
directory on the server.

```sh
./x-deploy.sh
```

It pulls the checked-out branch, rebuilds the image from scratch and recreates the container.
Old images stay behind; reclaim space with `docker image prune`.

`compose.yaml` serves `www.shishatown.sk` and `shishatown.sk` on port 3000 and
requests their certificate. `next.config.ts` permanently redirects
`shishatown.sk` to `https://www.shishatown.sk`. The certificate email comes
from the companion's `DEFAULT_EMAIL`.

The Dockerfile sets `NEXT_PUBLIC_SITE_URL` to `https://www.shishatown.sk` at build
time. This enables indexing and adds the sitemap to `robots.txt`. For a staging
image, pass its URL with `--build-arg NEXT_PUBLIC_SITE_URL=...` to block indexing.

## API client

Run `bun run api:generate` after updating `openapi.json`. Orval generates fetch
functions in `src/client/client.ts` and types in `src/client/client.schemas.ts`.
The API URL comes from the spec's `servers` field.

```ts
import { menuIndex } from "@client/client";
import type { MenuCategoryResource } from "@client/client.schemas";

const response = await menuIndex(undefined, {
  headers: { "Accept-Language": "en" },
});
if (response.status !== 200) throw new Error("Failed to load menu");
const categories: MenuCategoryResource[] = response.data.data;
```

Functions return `{ data, status, headers }`. Check `status` for HTTP errors.
Request options accept native fetch settings. For authenticated endpoints, set
the `Authorization` header to `Bearer <token>`.
Run `bun test scripts/api-client.test.ts` to check the client without API calls.

## Menu updates

Edit menu categories, items, prices, and translations in the ShishaTown admin.
The website fetches the localized menu on the server and sends the selected
locale in the `Accept-Language` request header.
Menu, gallery, opening hours, and social links use a 300-second Next.js
revalidation interval, matching the
API's `Cache-Control: public, max-age=300`. Request headers keep each locale's
cached response separate. Next.js can serve stale data while revalidating and
does not automatically send conditional ETag requests.
Prices use the API's decimal text and a fixed `€` sign.
Opening hours on the homepage, footer, and structured data come from the API.
Days use ISO numbering (1 = Monday, 7 = Sunday); missing days are unknown,
and only `is_closed: true` marks a closed day.
Social profiles in the footer and structured data use the API's active links
in admin order, without fallback profile URLs.
The standalone `/gallery` page shows standard shishas first, exclusive shishas
second, and heat management systems after them. Photos use optimized Next.js
images and open in a larger view on click.

## Docker caching

Optimized images are kept in the `images` named volume, so they survive
container replacements.

If a CDN sits in front of Next.js, forward `Accept` for `/_next/image` and
include it and the full image query string in the cache key. The URL determines
the page language. Slovak uses unprefixed URLs, and English, German, Russian,
and Ukrainian use `/en`, `/de`, `/ru`, and `/uk` respectively.
