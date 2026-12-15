# Schema.org structured data and canonical URLs

Date: 2026-12-15

## Structured data map

| Route | Schema.org types | Source of marked-up facts |
| --- | --- | --- |
| `/` | `Organization`, `WebSite`, `WebPage` | Floodrop branding, homepage content, support number shown on Help & Support |
| `/services` | `Service`, `WebPage` | Visible Floodrop Parcel service description |
| `/parcel`, `/send-a-parcel`, `/carry-a-parcel`, `/how-it-works` | `WebPage` about the Parcel service | Visible page titles and descriptions |
| `/faqs` | `FAQPage` with `Question` and `acceptedAnswer` | The same `faqGroups` data rendered on the page |
| `/help-support` | `ContactPage` | Visible ticket guidance and support contact |

The Parcel service has one stable `@id` at `/services#parcel-service`. Pages
reference it, and the site and organization have stable IDs at the home URL.
Canonical metadata and sitemap entries use `https://www.floodrop.com` as the
shared origin. The logo is the existing square Floodrop brand asset.

No `Offer`, `AggregateRating`, delivery time, fixed price, future service or
site search markup is added without corresponding current public content.
Organization markup uses only the brand name, logo, site URL and the support
phone number already published on the website.

## References

- Schema.org: [Organization](https://schema.org/Organization), [WebSite](https://schema.org/WebSite), [Service](https://schema.org/Service), [FAQPage](https://schema.org/FAQPage), [ContactPage](https://schema.org/ContactPage).
- [Google Organization structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/organization): place organization data on home or a single organization page, use a crawlable logo.
- [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies): markup must represent visible page content; eligibility is not a guarantee of search appearance.
- Installed Next.js `node_modules/next/dist/docs/app/guides/json-ld.md`: use native JSON-LD script and escape `<` before inserting serialized data.

## Verification

Parse the JSON-LD from rendered HTML, confirm page-specific types, compare all
FAQ questions with visible page data, check canonical URLs and new sitemap
entries, then run TypeScript checks. A public URL can be submitted to the
Schema Markup Validator after deployment.
