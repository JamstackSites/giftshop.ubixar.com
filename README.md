# Magpie & Twine Gifts (`next-giftshop-gather`)

A self-contained static Next.js website for **Magpie & Twine Gifts**, an independent gift and homewares shop in York, featuring a block-printed shop window hero, a printer's type-case cabinet, filterable Collections, a postage-stamp Makers album, an interactive Wrapping Counter, live Europe/London opening hours and a hosted Jamstacks contact form.

## Local development

Requires Node 24+ and npm.

```sh
npm ci
npm run dev
```

Run tests, typecheck and static export:

```sh
npm run check
```

Preview the exported static site locally:

```sh
npm start
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Shop-window hero, New on the shelves, Type-case cabinet, Wrapping teaser, Featured makers, Gift help, Visit & hours, Closing CTA, plus `GiftShop` JSON-LD |
| `/collections/` | Filterable pegboard tickets grouped by cabinet drawer (who it's for + price bands) |
| `/makers/` | Perforated postage-stamp album of seven Yorkshire makers and illustrated North Yorkshire distance map |
| `/wrapping/` | Interactive wrapping counter (CSS `:has()` paper & ribbon preview + copyable summary), price board, hampers and set-aside explainer |
| `/contact/` | Hosted Jamstacks enquiry form (when configured) or visible email fallback, phone, location, live door sign and message prompts |
| `/404.html` | Block-print empty gift box with peering magpie and links back to the shop |

## Make it yours (file ownership)

| File | Owns |
| --- | --- |
| `content/business.ts` | Homepage headline and introduction, email, phone, posting area, address, weekly schedule, dated closures and Contact enquiry prompts |
| `content/collections.ts` | Six cabinet drawers (`id`, `name`, `blurb`, `motif`) |
| `content/makers.ts` | Seven local workshops (`id`, `name`, `craft`, `town`, `milesFromShop`, `since`, `story`, `featured`) |
| `content/products.ts` | Shelf items (`id`, `name`, `collectionId`, `makerId`, `price`, `status`, `giftFor`, `description`, `isNew`, `containsFood`) |
| `content/wrapping.ts` | Papers (`available`, `seasonal`, `price`), ribbons, extras and total helper |
| `content/validate.ts` | Catalog validation rules (IDs, references, prices, statuses, non-empty collections) |
| `app/**/page.tsx` | Page-specific headings, prose, labels and calls to action |
| `site.config.json` | Public name, description, hostname, `timeZone` (`Europe/London`) and Jamstacks `siteId`/`cdnUrl` |
| `app/tailwind.input.css` | Light & dark colour tokens, typography mappings, textures, `:has()` wrapping counter styles, motion and print rules |
| `components/artwork/*` | Bespoke block-print inline SVG illustrations |
| `lib/hours.ts` | Same-day opening hours + dated closure status calculator |
| `lib/structured-data.ts` | `GiftShop` schema.org JSON-LD derived from `content/business.ts` |
| `app/sitemap.ts` | Public static routes |
| `app/opengraph-image.tsx` | Build-time share card rendered with the public shop name |

Website setup uses the public name, search description and time zone from `site.config.json` and the literals in `content/business.ts`. The weekly schedule uses day codes and 24-hour times such as `Mo-Fr 10:00–17:00; Sa 09:30–14:00`. Leave the phone, address or schedule empty to omit it from the site. When the shop moves, check the sample maker towns and update the maker distances and map before showing them again.

### Frequent owner edits

- **Mark an item back in stock and feature it on Home**: in `content/products.ts`, change a product's `status` (e.g. `copper-trowel` from `'sold-out'` to `'in-stock'`) and set `isNew: true`, then run `npm run check`.
- **Toggle a seasonal wrapping paper**: in `content/wrapping.ts`, flip `available: true` or `false` and update its `note`.
- **Add a new product**: append an entry to `products` in `content/products.ts` with a unique kebab-case `id`, valid `collectionId`, optional `makerId`, GBP price (`1`–`500`, up to two decimals), `status` and `giftFor` tags. `npm test` validates all references and fails with the offending item's ID if anything is mistyped.

## Typography & licences

All fonts are self-hosted via npm under the SIL Open Font License (OFL 1.1):

- **Caprasimo** (`@fontsource/caprasimo`) — display headings, wordmark and oversized numerals
- **Wix Madefor Text** (`@fontsource-variable/wix-madefor-text`) — body copy, prices and UI labels
- **Covered By Your Grace** (`@fontsource/covered-by-your-grace`) — shop tickets, gift-tag notes and door-sign times

## Public configuration & Contact

`site.config.json` keeps the Jamstacks provisioner's shape (`name`, `description`, `domain`, `timeZone`, `jamstacks.siteId`, `jamstacks.cdnUrl`, optional `provisioningId`). When `JAMSTACKS_SITE` or `jamstacks.siteId` is set, `/contact/` renders `<jamstacks-support-form>` and loads one `{cdn}/sites/{siteId}/embed.js` bootstrap. Without a site ID, no embed script is loaded and the visible email fallback is shown. Navigation to and from `/contact/` always uses full-document loads via `SiteLink`.

## Project-path preview & gallery captures

```sh
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

Gallery metadata lives in `jamstacks/` (removable for customer sites). After a fresh normal build:

```sh
node --test jamstacks/config.test.mjs
```
